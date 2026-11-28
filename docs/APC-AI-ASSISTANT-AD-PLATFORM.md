# APC-AI Assistant & Advertising Platform

## Purpose

APC-AI Assistant is the public website helper for Darrell Armstrong Official, powered by Armstrong Pack Company (APC). It combines visitor support with a clearly labeled featured-campaign placement.

## Current featured campaign

- Campaign ID: `apcdaily-pay-card-launch`
- Campaign: APCDaily Pay Card
- Status: Coming Soon
- Destination: `/apcdaily-pay-card`
- Placement: APC-AI Assistant featured promotion
- Lead interest: `APCDaily Pay Card`

The card is a development concept, not an available financial product. The website must not accept applications, payments, or imply that a payment card is active.

## Campaign framework

Campaign configuration lives in `lib/apcCampaigns.ts`. Add future book launches, apparel drops, accessories, and events as additional campaign records. Keep one active `assistant_featured` campaign at a time until a campaign manager is built.

## Tracking

The assistant sends the following event names to the existing `visitor_events` table through `lib/trackEvent.ts`:

- `apc_ai_open`
- `apc_ai_message`
- `apc_ad_impression`
- `apc_ad_click`
- `apc_ad_lead`

The APCDaily Pay Card interest form uses the existing `newsletter_signups` table with interest value `APCDaily Pay Card`. Marketing consent is required before submission.

## AI mode

The chat UI works in guided preview mode without an API key. To enable generative AI, configure these server-only environment variables in the deployment provider:

```env
OPENAI_API_KEY=your_server_side_api_key
OPENAI_MODEL=gpt-5-mini
```

Never prefix the API key with `NEXT_PUBLIC_`. Never commit the real key to GitHub. API usage may incur separate charges. Without a key, the assistant uses curated APC responses and continues to show the featured campaign. The API route also includes a basic per-instance throttle of 12 requests per minute per detected IP; use a shared rate-limit service for stronger production protection at scale.

## Future advertising controls

A future owner-only campaign manager can add campaign scheduling, creative assets, target URLs, impression/click reporting, campaign status, and audience segments. Public visitors must never see owner-only campaign controls.
