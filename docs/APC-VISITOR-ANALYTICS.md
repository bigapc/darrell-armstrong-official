# APC Worldwide Visitor Analytics

The APC Owner Control Center at `/apc-control` includes a private visitor-location panel. The public-facing explanation is available at `/privacy` and linked in the website footer.

## What it displays
- Exact total count of located page-view records.
- Top countries and states/regions from the latest 1,000 visitor events.
- Recent page visits with approximate city, region, country, visitor-local time, device type, and browser.
- The timezone supplied by the hosting platform is used to display the visitor's local time.

## How location is estimated
The server reads Vercel request headers such as country, region, city, and timezone. This is IP-based approximate geolocation, not GPS. A VPN, proxy, mobile carrier, privacy relay, or unsupported hosting provider can make the location unavailable or inaccurate. The system does not store the visitor's IP address and does not identify a person by name.

## Required setup
1. Run `supabase/migrations/20261128_private_visitor_geo_events.sql` in the Supabase SQL editor.
2. Configure `SUPABASE_SERVICE_ROLE_KEY` as a server-only deployment environment variable. Never add a `NEXT_PUBLIC_` prefix.
3. Deploy the site on Vercel (or another host that provides compatible geolocation headers).
4. Sign in through the existing APC owner login and open `/apc-control`.

## Privacy boundary
The `visitor_geo_events` table has RLS enabled and direct access revoked from `anon` and `authenticated`. Public page tracking sends events to a server endpoint. Only the owner analytics endpoint can read the location records, after validating a Supabase access token and the APC owner email.

The public website does not expose visitor locations. Do not add a visitor-facing route that returns this table.
