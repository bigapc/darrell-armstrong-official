# APC Advertising Manager

The APC Advertising Manager is part of the private APC Owner Control Center at `/apc-control`.

## First release
- Create, edit, pause, activate, and delete featured APC-AI campaigns.
- View campaign-level impression counts, click counts, and click-through rate from the existing visitor event records.
- Set campaign headline, label, description, call-to-action, destination, disclosure, and optional start/end times.
- Only one featured assistant campaign is active at a time. Activating one pauses the previous featured campaign.
- The public APC-AI assistant reads active campaigns from `/api/apc-campaigns`.
- APCDaily Pay Card is seeded as the first featured campaign and remains a coming-soon concept only.

## Required Supabase setup
1. Run `supabase/migrations/20261128_apc_ad_campaigns.sql` in the Supabase SQL editor.
2. Add `SUPABASE_SERVICE_ROLE_KEY` as a server-only environment variable in the deployment environment. Never use a `NEXT_PUBLIC_` prefix for this key.
3. Confirm `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are configured.
4. Set `APC_OWNER_EMAIL` to the exact owner login email. If it is omitted, the API falls back to the existing `NEXT_PUBLIC_OWNER_EMAIL` value.
5. Redeploy after environment variables and the migration are ready.

## Security
- The browser never receives the service-role key.
- Campaign create/update/delete endpoints require a valid Supabase access token and verify the signed-in email against the server-side APC owner email.
- The database table has RLS enabled and grants direct table access only to the service role. All campaign access goes through the server route.
- Public visitors can read active campaigns only; paused campaigns are not returned.

## Current boundaries
This first release manages the text, destination, status, and schedule for the featured APC-AI promotion. Image/video asset uploads, multi-placement banners, A/B testing, campaign budgets, and ad-network integrations are future phases. The existing visitor-event tracking continues to record APC-AI opens, campaign impressions, campaign clicks, and APCDaily Pay Card interest leads.
