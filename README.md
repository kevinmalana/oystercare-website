# Oyster Care Website

Marketing site for [Oyster Care](https://oystercare.org.au) — a registered NDIS provider and registered charity supporting people with disability across Western Sydney, Central West NSW, and regional communities.

## Stack

- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 (custom palette: deep teal + warm sand + charcoal)
- **Hosting:** Vercel

## Pages

| Route | Purpose |
|-------|---------|
| `/` | Mission-led landing — "We don't just deliver services. We build futures." |
| `/about` | Two-org story (Pty Ltd + Foundation), Acknowledgement of Country |
| `/services` | NDIS supports + Foundation programs (IWYHS, community, Closing the Gap) |
| `/impact` | Stats and the people behind them |
| `/careers` | "Discover your calling" + open roles |
| `/contact` | Audience-specific entry points + regional offices |
| `/legal/privacy` | Privacy policy |
| `/legal/terms` | Terms of service |

## Design choices

- **No data collection.** No forms, no analytics, no cookies, no tracking pixels. Just `mailto:` links so people can reach us.
- **Warm, grounded palette.** Deep teal + warm sand + charcoal. Serif display headlines. No generic SaaS blue.
- **Mission-led copy.** Voice drawn from oystercare.org.au: person-centred, Closing the Gap, with you not just for you, build futures.
- **Two organisations, one site.** Pty Ltd (NDIS provider) + Foundation (charity) presented together.
- **Acknowledgement of Country** in the footer and the About page.

## Local development

```bash
npm install
npm run dev
```

No env vars required.

## Deploy

```bash
bash /root/.openclaw/secrets/deploy-prod.sh /root/.openclaw/workspace/sapio-website
```
