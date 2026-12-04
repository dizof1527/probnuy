create function public.bgau_owner_visit_ranking(page_offset integer default 0)
returns table(display_name text,visits bigint)
language plpgsql stable security definer set search_path='' as $$
begin
  if not bgau_private.is_site_owner() then
    raise exception 'Owner required' using errcode='42501';
  end if;
  return query
    select coalesce(nullif(concat_ws(' ',p.last_name,p.first_name),''),u.email::text,'Аккаунт'),
      sum(d.visits)::bigint
    from bgau_private.visit_days d join auth.users u on u.id=d.user_id
    left join bgau_private.profiles p on p.user_id=u.id
    group by u.id,p.last_name,p.first_name
    order by sum(d.visits) desc,u.id
    limit 26 offset greatest(coalesce(page_offset,0),0);
end;
$$;
revoke all on function public.bgau_owner_visit_ranking(integer) from public,anon,authenticated;
grant execute on function public.bgau_owner_visit_ranking(integer) to authenticated;
notify pgrst,'reload schema';
