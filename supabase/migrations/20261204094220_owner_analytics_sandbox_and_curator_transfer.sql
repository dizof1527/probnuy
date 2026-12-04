create table bgau_private.site_owner (
  singleton boolean primary key default true check(singleton),
  user_id uuid not null references auth.users(id) on delete cascade
);
alter table bgau_private.site_owner enable row level security;
revoke all on bgau_private.site_owner from public,anon,authenticated;
create function bgau_private.is_site_owner()
returns boolean language sql stable security definer set search_path='' as $$
  select bgau_private.live_session() and bgau_private.is_admin()
    and exists(select from bgau_private.site_owner where user_id=auth.uid());
$$;
create function public.bgau_site_owner_access()
returns boolean language sql stable security invoker set search_path='' as $$
  select bgau_private.is_site_owner();
$$;

create table bgau_private.visit_hours (
  user_id uuid references auth.users(id) on delete cascade,
  hour_start timestamptz not null,
  primary key(hour_start,user_id)
);
alter table bgau_private.visit_hours enable row level security;
revoke all on bgau_private.visit_hours from public,anon,authenticated;
create or replace function public.bgau_record_site_visit() returns void language plpgsql security definer set search_path='' as $$
declare
  visitor uuid := auth.uid();
  moment timestamptz := statement_timestamp();
begin
  if not exists(select from public.bgau_roles where user_id=visitor and not banned) then return; end if;
  if bgau_private.live_session() then
    insert into bgau_private.visit_hours(user_id,hour_start)
    values(visitor,date_trunc('hour',moment,'Asia/Yekaterinburg')) on conflict do nothing;
  end if;
  insert into bgau_private.visit_cursor as c(user_id,last_visit) values(visitor,moment)
  on conflict(user_id) do update set last_visit=excluded.last_visit where c.last_visit<=moment-interval '30 minutes';
  if found then
    insert into bgau_private.visit_days as d(user_id,visit_day) values(visitor,timezone('Asia/Yekaterinburg',moment)::date)
    on conflict(user_id,visit_day) do update set visits=d.visits+1;
  end if;
end;
$$;
create function public.bgau_owner_visit_stats(day_value date, first_hour integer default null, end_hour integer default null)
returns jsonb language plpgsql stable security definer set search_path='' as $$
declare start_at timestamptz := day_value::timestamp at time zone 'Asia/Yekaterinburg';
declare result jsonb;
begin
  if not bgau_private.is_site_owner() then raise exception 'Owner required' using errcode='42501';end if;
  if day_value is null or (first_hour is null)<>(end_hour is null)
      or first_hour<0 or end_hour>24 or first_hour>=end_hour then
    raise exception 'Invalid interval' using errcode='22023';
  end if;
  select jsonb_build_object(
    'users',(select count(*) from bgau_private.visit_days d where d.visit_day=day_value),
    'visits',(select coalesce(sum(d.visits),0) from bgau_private.visit_days d where d.visit_day=day_value),
    'hours',array(select (select count(*) from bgau_private.visit_hours h
      where h.hour_start=start_at+hour*interval '1 hour') from generate_series(0,23) hour),
    'people',coalesce((
      select jsonb_agg(jsonb_build_object('name',coalesce(nullif(concat_ws(' ',p.last_name,p.first_name),''),u.email::text),'email',u.email)
        order by p.last_name,p.first_name,u.id)
      from (select distinct h.user_id from bgau_private.visit_hours h
        where h.hour_start>=start_at+first_hour*interval '1 hour'
          and h.hour_start<start_at+end_hour*interval '1 hour') v
      join auth.users u on u.id=v.user_id left join bgau_private.profiles p on p.user_id=u.id
    ),'[]'::jsonb)) into result;
  return result;
end;
$$;

create unique index bgau_one_curator_per_group on bgau_private.member_cards(curator_group) where curator_group is not null;
create or replace function public.bgau_set_curator(target uuid,group_id text)
returns void language plpgsql security definer set search_path='' as $$
begin
  if not bgau_private.is_admin() or not bgau_private.live_session() then
    raise exception 'Administrator required' using errcode='42501';
  end if;
  lock table bgau_private.member_cards in share row exclusive mode;
  if not exists(select from public.bgau_roles where user_id=target and role='student' and not banned) then
    raise exception 'Student account required' using errcode='22023';
  end if;
  if group_id is not null then
    update bgau_private.member_cards set curator_group=null where curator_group=group_id and user_id<>target;
  end if;
  update bgau_private.member_cards set curator_group=group_id where user_id=target;
end;
$$;
create function public.bgau_curator_directory()
returns table(group_key text,label text,curator_name text)
language sql stable security definer set search_path='' as $$
  select g.group_key,g.label,coalesce(nullif(concat_ws(' ',p.last_name,p.first_name),''),u.email::text)
  from public.bgau_groups g left join bgau_private.member_cards c on c.curator_group=g.group_key
  left join public.bgau_roles r on r.user_id=c.user_id and r.role='student' and not r.banned
  left join bgau_private.profiles p on p.user_id=r.user_id left join auth.users u on u.id=r.user_id
  where bgau_private.is_admin() and bgau_private.live_session()
  order by g.course,g.label;
$$;

create policy bgau_owner_sandbox on public.bgau_schedule_edits as restrictive
for all to authenticated
using (group_key<>'BGAU_SANDBOX' or (select bgau_private.is_site_owner()))
with check (group_key<>'BGAU_SANDBOX' or (select bgau_private.is_site_owner()));
create or replace view bgau_private.current_lessons as
select b.group_key,b.source_key,b.week,
  coalesce(e.day,b.day) as day, coalesce(e.slot,b.slot) as slot, coalesce(e.kind,b.kind) as kind,
  coalesce(e.subject_id,b.subject_id) as subject_id,coalesce(e.teacher_id,b.teacher_id) as teacher_id,
  coalesce(e.room,b.room) as room,coalesce(e.subgroup,b.subgroup) as subgroup,
  coalesce(e.starts_at,b.starts_at) as starts_at,coalesce(e.ends_at,b.ends_at) as ends_at,
  coalesce(e.cancelled,false) as cancelled
from bgau_private.base_lessons b left join public.bgau_schedule_edits e using (group_key,source_key,week)
union all
select group_key,source_key,week,day,slot,kind,subject_id,teacher_id,room,subgroup,starts_at,ends_at,cancelled
from public.bgau_schedule_edits where source_key like 'teacher-added:%' and group_key<>'BGAU_SANDBOX';
create or replace function public.bgau_schedule_history(before_id bigint default null)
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
  where bgau_private.live_session() and (h.group_key<>'BGAU_SANDBOX' or bgau_private.is_site_owner()) and (bgau_private.is_admin() or bgau_private.curates(h.group_key))
    and (before_id is null or h.id<before_id)
  order by h.id desc limit 25;
$$;
create or replace function public.bgau_restore_schedule_edit(entry_id bigint)
returns void language plpgsql security definer set search_path='' as $$
declare entry bgau_private.schedule_history;
begin
  select * into entry from bgau_private.schedule_history where id=entry_id;
  if not found or (entry.group_key='BGAU_SANDBOX' and not bgau_private.is_site_owner()) or not bgau_private.live_session() or not (bgau_private.is_admin() or bgau_private.curates(entry.group_key))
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
revoke all on function bgau_private.is_site_owner(),public.bgau_site_owner_access(),public.bgau_owner_visit_stats(date,integer,integer),
  public.bgau_curator_directory() from public,anon,authenticated;
grant execute on function bgau_private.is_site_owner(),public.bgau_site_owner_access(),public.bgau_owner_visit_stats(date,integer,integer),
  public.bgau_curator_directory() to authenticated;
notify pgrst,'reload schema';
