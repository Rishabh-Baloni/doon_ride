-- Doon Ride database, for setting up a NEW Supabase project.
-- Paste this into the Supabase SQL Editor and run it once.

create schema if not exists extensions;
create extension if not exists postgis with schema extensions;
set search_path = public, extensions;

create table public.requests (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  origin geography(point) not null,
  destination geography(point) not null
);

create table public.drivers (
  id bigint generated always as identity primary key,
  driver_username text not null,
  driver_rating numeric(2, 1) not null check (driver_rating between 0 and 5),
  driver_position geography(point) not null
);
create index drivers_position_idx on public.drivers using gist (driver_position);

-- The app has no login yet, so every visitor uses the public "anon" role.
-- They can create and read trips and read drivers, but not change or delete.
alter table public.requests enable row level security;
alter table public.drivers enable row level security;
revoke all on public.requests, public.drivers from anon, authenticated;
grant select, insert on public.requests to anon, authenticated;
grant select on public.drivers to anon, authenticated;

create policy "Anyone can create a trip" on public.requests
  for insert to anon, authenticated with check (true);
create policy "Anyone can read trips" on public.requests
  for select to anon, authenticated using (true);
create policy "Anyone can read drivers" on public.drivers
  for select to anon, authenticated using (true);

create function public.get_request_by_id(request_id bigint)
returns table (id bigint, created_at timestamptz, origin text, destination text)
language sql stable
set search_path = public, extensions
as $$
  select r.id, r.created_at, st_astext(r.origin), st_astext(r.destination)
  from requests r
  where r.id = request_id;
$$;

-- Drivers within radius_meters of a trip's pick-up point, nearest first.
create function public.get_nearby_drivers(
  request_id bigint,
  radius_meters double precision
)
returns table (
  id bigint,
  driver_username text,
  driver_rating numeric,
  driver_position text,
  distance_meters double precision
)
language sql stable
set search_path = public, extensions
as $$
  select d.id, d.driver_username, d.driver_rating,
         st_astext(d.driver_position), st_distance(d.driver_position, r.origin)
  from requests r
  join drivers d on st_dwithin(d.driver_position, r.origin, radius_meters)
  where r.id = request_id
  order by 5;
$$;

grant execute on function public.get_request_by_id, public.get_nearby_drivers
  to anon, authenticated;

-- Made-up drivers around Dehradun. Points are written as (longitude latitude).
insert into public.drivers (driver_username, driver_rating, driver_position) values
  ('Demo Driver 1', 4.8, 'POINT(78.0419 30.3244)'),  -- Clock Tower
  ('Demo Driver 2', 4.5, 'POINT(78.0335 30.3150)'),  -- Railway station
  ('Demo Driver 3', 4.2, 'POINT(78.0010 30.2880)'),  -- ISBT
  ('Demo Driver 4', 4.9, 'POINT(78.0660 30.3560)'),  -- Rajpur Road
  ('Demo Driver 5', 4.0, 'POINT(78.0120 30.3350)'),  -- Ballupur
  ('Demo Driver 6', 4.6, 'POINT(77.9990 30.3430)'),  -- Forest Research Institute
  ('Demo Driver 7', 3.9, 'POINT(78.0780 30.3000)'),  -- Raipur Road
  ('Demo Driver 8', 4.7, 'POINT(78.0890 30.3680)'),  -- Sahastradhara Road
  ('Demo Driver 9', 4.4, 'POINT(78.0530 30.2900)'),  -- Haridwar Road
  ('Demo Driver 10', 4.3, 'POINT(77.9600 30.3400)'); -- Prem Nagar
