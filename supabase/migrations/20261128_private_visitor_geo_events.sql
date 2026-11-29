-- Private approximate visitor-location analytics.
-- Location comes from hosting-provider IP geolocation headers; it is not GPS.

create table if not exists public.visitor_geo_events (
  id uuid primary key default gen_random_uuid(),
  session_id text not null,
  event_type text not null,
  page_path text,
  item_name text,
  url text,
  country text,
  country_code text,
  region text,
  city text,
  timezone text,
  device_type text,
  browser text,
  referrer text,
  metadata jsonb not null default '{}'::jsonb,
  location_source text not null default 'unavailable',
  created_at timestamptz not null default now()
);

create index if not exists visitor_geo_events_created_at_idx
  on public.visitor_geo_events (created_at desc);
create index if not exists visitor_geo_events_country_region_idx
  on public.visitor_geo_events (country, region, created_at desc);
create index if not exists visitor_geo_events_event_type_idx
  on public.visitor_geo_events (event_type, created_at desc);

alter table public.visitor_geo_events enable row level security;

-- No browser role can read or write this location table directly.
-- All ingestion and owner reads go through server routes using the service role.
revoke all on table public.visitor_geo_events from anon, authenticated;
grant all on table public.visitor_geo_events to service_role;
