-- APC Advertising Manager
-- Apply this migration in the Supabase SQL editor before using campaign management.

create extension if not exists pgcrypto;

create table if not exists public.apc_ad_campaigns (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  placement text not null default 'assistant_featured'
    check (placement in ('assistant_featured')),
  status text not null default 'paused'
    check (status in ('active', 'paused')),
  headline text not null check (char_length(headline) between 1 and 120),
  label text not null default 'Promotion' check (char_length(label) between 1 and 40),
  description text not null check (char_length(description) between 1 and 600),
  cta_label text not null default 'Learn more' check (char_length(cta_label) between 1 and 40),
  href text not null check (char_length(href) between 1 and 500),
  disclosure text not null default '' check (char_length(disclosure) <= 400),
  starts_at timestamptz,
  ends_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint apc_ad_campaign_dates_valid check (
    starts_at is null or ends_at is null or ends_at > starts_at
  )
);

create index if not exists apc_ad_campaigns_status_placement_idx
  on public.apc_ad_campaigns (status, placement, created_at desc);

create or replace function public.apc_set_campaign_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists apc_ad_campaigns_updated_at on public.apc_ad_campaigns;
create trigger apc_ad_campaigns_updated_at
before update on public.apc_ad_campaigns
for each row execute function public.apc_set_campaign_updated_at();

alter table public.apc_ad_campaigns enable row level security;

-- All reads/writes go through the server API. The service-role key must never
-- be exposed to the browser. No direct anon/authenticated table access is granted.
revoke all on table public.apc_ad_campaigns from anon, authenticated;
grant all on table public.apc_ad_campaigns to service_role;

insert into public.apc_ad_campaigns (
  name, placement, status, headline, label, description, cta_label, href, disclosure
)
select
  'APCDaily Pay Card',
  'assistant_featured',
  'active',
  'Meet the APCDaily Pay Card',
  'Coming Soon',
  'A new APC concept is in development. Join the interest list for official announcements, product details, and launch updates.',
  'Explore the concept',
  '/apcdaily-pay-card',
  'Coming-soon concept only. It is not currently available to purchase, apply for, activate, or use. Details may change before launch.'
where not exists (
  select 1 from public.apc_ad_campaigns
  where name = 'APCDaily Pay Card' and placement = 'assistant_featured'
);
