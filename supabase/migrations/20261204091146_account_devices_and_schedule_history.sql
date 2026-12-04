create function bgau_private.live_session()
returns boolean language sql stable security definer set search_path='' as $$
  select exists(select from auth.sessions s where s.user_id=auth.uid()
    and s.id::text=auth.jwt()->>'session_id' and (s.not_after is null or s.not_after>now()));
$$;
create function public.bgau_session_is_active()
returns boolean language sql stable security invoker set search_path='' as $$
  select bgau_private.live_session();
$$;
create function public.bgau_account_sessions()
returns table(id uuid, device text, opened_at timestamptz, last_refresh timestamptz, current_device boolean)
language sql stable security definer set search_path='' as $$
  select s.id,left(s.user_agent,500),s.created_at,s.refreshed_at at time zone 'UTC',s.id::text=auth.jwt()->>'session_id'
  from auth.sessions s where s.user_id=auth.uid() and bgau_private.live_session()
    and (s.not_after is null or s.not_after>now())
  order by 5 desc,coalesce(s.updated_at,s.created_at) desc;
$$;
create function public.bgau_end_other_session(target uuid)
returns boolean language plpgsql security definer set search_path='' as $$
begin
  if not bgau_private.live_session() then return false; end if;
  delete from auth.sessions s where s.user_id=auth.uid() and s.id=target
    and s.id::text<>auth.jwt()->>'session_id';
  return found;
end;
$$;

create table bgau_private.schedule_history (
  id bigint generated always as identity primary key,
  group_key text not null,
  source_key text not null,
  week smallint not null,
  actor_id uuid,
  changed_at timestamptz not null default clock_timestamp(),
  before_edit jsonb,
  after_edit jsonb,
  restored_from bigint
);
alter table bgau_private.schedule_history enable row level security;
revoke all on bgau_private.schedule_history from public,anon,authenticated;
create index on bgau_private.schedule_history(group_key,source_key,week,id desc);

create function bgau_private.log_schedule_edit()
returns trigger language plpgsql security definer set search_path='' as $$
declare prior jsonb; next jsonb; lesson jsonb;
begin
  if auth.uid() is not null and not bgau_private.live_session()
    then raise exception 'Session ended' using errcode='42501'; end if;
  if tg_op<>'INSERT' then prior=to_jsonb(old); end if;
  if tg_op<>'DELETE' then next=to_jsonb(new); end if;
  if tg_op='UPDATE' and (old.group_key,old.source_key,old.week)<>(new.group_key,new.source_key,new.week)
    then raise exception 'Lesson identity is immutable'; end if;
  if prior is distinct from next then
    lesson=coalesce(next,prior);
    insert into bgau_private.schedule_history(group_key,source_key,week,actor_id,before_edit,after_edit,restored_from)
    values(lesson->>'group_key',lesson->>'source_key',(lesson->>'week')::smallint,
      auth.uid(),prior,next,nullif(current_setting('bgau.restored_from',true),'')::bigint);
  end if;
  return null;
end;
$$;
create trigger bgau_schedule_history after insert or update or delete on public.bgau_schedule_edits
for each row execute function bgau_private.log_schedule_edit();

create function public.bgau_schedule_history(before_id bigint default null)
returns table(id bigint,group_label text,week smallint,editor text,changed_at timestamptz,
  before_lesson jsonb,after_lesson jsonb,restored_from bigint,can_restore boolean)
language sql stable security definer set search_path='' as $$
  select h.id,coalesce(g.label,h.group_key),h.week,
    coalesce(nullif(concat_ws(' ',p.last_name,p.first_name),''),u.email::text),
    h.changed_at,
    coalesce(h.before_edit,to_jsonb(b)) || jsonb_build_object('subject',src.payload->'subjects'->>(
      (coalesce(h.before_edit,to_jsonb(b))->>'subject_id')::integer)),
    coalesce(h.after_edit,to_jsonb(b)) || jsonb_build_object('subject',src.payload->'subjects'->>(
      (coalesce(h.after_edit,to_jsonb(b))->>'subject_id')::integer)),
    h.restored_from,
    not exists(select from bgau_private.schedule_history n
      where (n.group_key,n.source_key,n.week)=(h.group_key,h.source_key,h.week) and n.id>h.id)
  from bgau_private.schedule_history h
  left join bgau_private.timetable_sources src on src.version='2026-10-27'
  left join public.bgau_groups g on g.group_key=h.group_key
  left join bgau_private.profiles p on p.user_id=h.actor_id
  left join auth.users u on u.id=h.actor_id
  left join lateral (select * from bgau_private.base_lessons l
    where (l.group_key,l.source_key,l.week)=(h.group_key,h.source_key,h.week) limit 1) b on true
  where bgau_private.live_session() and (bgau_private.is_admin() or bgau_private.curates(h.group_key))
    and (before_id is null or h.id<before_id)
  order by h.id desc limit 25;
$$;

create function public.bgau_restore_schedule_edit(entry_id bigint)
returns void language plpgsql security definer set search_path='' as $$
declare entry bgau_private.schedule_history;
begin
  select * into entry from bgau_private.schedule_history where id=entry_id;
  if not found or not bgau_private.live_session() or not (bgau_private.is_admin() or bgau_private.curates(entry.group_key))
    then raise exception 'Not allowed' using errcode='42501'; end if;
  lock table public.bgau_schedule_edits in share row exclusive mode;
  if exists(select from bgau_private.schedule_history h where
    (h.group_key,h.source_key,h.week)=(entry.group_key,entry.source_key,entry.week) and h.id>entry.id)
    then raise exception 'Newer edit exists' using errcode='40001'; end if;
  perform set_config('bgau.restored_from',entry_id::text,true);
  delete from public.bgau_schedule_edits e where
    (e.group_key,e.source_key,e.week)=(entry.group_key,entry.source_key,entry.week)
    and entry.before_edit is null;
  if entry.before_edit is not null then
    insert into public.bgau_schedule_edits
      select (jsonb_populate_record(null::public.bgau_schedule_edits,entry.before_edit)).*
    on conflict(group_key,source_key,week) do update set
      day=excluded.day,slot=excluded.slot,kind=excluded.kind,subject_id=excluded.subject_id,
      teacher_id=excluded.teacher_id,room=excluded.room,subgroup=excluded.subgroup,
      starts_at=excluded.starts_at,ends_at=excluded.ends_at,cancelled=excluded.cancelled;
  end if;
  perform set_config('bgau.restored_from','',true);
end;
$$;
create policy bgau_live_edit_session on public.bgau_schedule_edits as restrictive
for all to authenticated using ((select bgau_private.live_session())) with check ((select bgau_private.live_session()));
revoke all on function bgau_private.log_schedule_edit(),bgau_private.live_session(),
 public.bgau_session_is_active(),public.bgau_account_sessions(),public.bgau_end_other_session(uuid),
 public.bgau_schedule_history(bigint),public.bgau_restore_schedule_edit(bigint) from public,anon,authenticated;
grant execute on function bgau_private.live_session(),public.bgau_session_is_active(),public.bgau_account_sessions(),
 public.bgau_end_other_session(uuid),public.bgau_schedule_history(bigint),public.bgau_restore_schedule_edit(bigint) to authenticated;
notify pgrst,'reload schema';
