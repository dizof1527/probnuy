create function public.bgau_members_by_visits(p_ascending boolean,p_search text default '',p_offset integer default 0)
returns table (
  user_id uuid,email text,role text,confirmed boolean,banned boolean,first_name text,last_name text,
  patronymic text,group_label text,course smallint,subgroup smallint,has_avatar boolean,today_visits bigint,total_visits bigint
)
language plpgsql stable security definer set search_path = ''
as $$
begin
  if not bgau_private.is_site_owner() then
    raise exception 'Administrator access required' using errcode='42501';
  end if;
  return query
    with page as (
      select u.id, u.email::text as member_email, r.role as member_role,
        u.email_confirmed_at is not null as verified,r.banned as is_banned,p.first_name,p.last_name,p.patronymic,
        g.label,g.course as group_course,p.subgroup,p.avatar is not null as picture, u.created_at
      from auth.users u join public.bgau_roles r on r.user_id=u.id
      left join bgau_private.profiles p on p.user_id=u.id
      left join public.bgau_groups g on g.group_key=p.group_key
      where strpos(lower(concat_ws(' ',u.email,p.last_name,p.first_name,p.patronymic,g.label)),
        lower(left(coalesce(p_search,''),254)))>0

    )
    select m.id,m.member_email,m.member_role,m.verified,m.is_banned,m.first_name,m.last_name,m.patronymic,
      m.label,m.group_course,m.subgroup,m.picture,
      coalesce(v.today,0)::bigint,coalesce(v.total,0)::bigint
    from page m
    cross join lateral (
      select sum(d.visits) filter (where d.visit_day=timezone('Asia/Yekaterinburg',statement_timestamp())::date) as today,
        sum(d.visits) as total
      from bgau_private.visit_days d where d.user_id=m.id
    ) v
    order by case when p_ascending then coalesce(v.total,0) end asc,
      case when not coalesce(p_ascending,false) then coalesce(v.total,0) end desc,
      m.created_at desc,m.id
    limit 31 offset greatest(coalesce(p_offset,0),0);
end;
$$;
revoke all on function public.bgau_members_by_visits(boolean,text,integer) from public,anon,authenticated;
grant execute on function public.bgau_members_by_visits(boolean,text,integer) to authenticated;
notify pgrst,'reload schema';
