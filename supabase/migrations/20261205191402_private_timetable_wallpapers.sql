create table bgau_private.personal_wallpapers (
 owner_id uuid references auth.users(id) on delete cascade,
 sort_order smallint not null,
 jpeg text not null,
 primary key(owner_id,sort_order)
);
alter table bgau_private.personal_wallpapers enable row level security;
revoke all on bgau_private.personal_wallpapers from public,anon,authenticated;
create function public.bgau_personal_wallpapers()
returns table(sort_order smallint,jpeg text)
language sql stable security definer set search_path='' as $$
 select w.sort_order,w.jpeg from bgau_private.personal_wallpapers w
 where w.owner_id=(select auth.uid()) and bgau_private.live_session()
 order by w.sort_order
$$;
revoke all on function public.bgau_personal_wallpapers() from public,anon,authenticated;
grant execute on function public.bgau_personal_wallpapers() to authenticated;
notify pgrst,'reload schema';
