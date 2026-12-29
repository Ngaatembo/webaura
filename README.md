# WebAura website

Static, mobile-first marketing site and portfolio for WebAura, a Zimbabwe-focused digital solutions studio. The site is deployed with Cloudflare Workers static assets.

## Local development and deployment

- Framework preset: None
- Root directory: repository root
- Preview: `npx wrangler dev`
- Deploy only after approval: `npx wrangler deploy`
- Cloudflare Worker name: `webaura`
- Static assets directory: repository root

## Main routes

- `/` — WebAura homepage
- `/services/<name>` — service pages
- `/venmax-case-study.html` — VenMax client project
- `/cultures-case-study.html` — Cultures Resort client project
- `/nyama-choma-case-study.html` — Nyama Choma Resort client project
- `/kwikquote-case-study.html` — KwikQuote, a WebAura product
- `/home-solutions-case-study.html` — Home Solutions project

## Conversion and analytics

`assets/track.js` preserves the existing lead form flow and pushes events to `window.dataLayer`. Google Analytics 4 and Google Ads IDs remain blank until configured with verified account values. Lead forms submit through the existing Web3Forms integration and offer WhatsApp as a fallback.

## Design and content rules

- Keep WebAura's blue-led visual identity and the tagline “Digital Solutions that Make Business Work Better.”
- Keep WhatsApp, telephone and approved business email contact routes consistent.
- Search Console clicks are discovery evidence, not leads, bookings or sales. Keep the reporting window and caveat next to every published figure.
- Distinguish client work from WebAura-owned products and demonstration projects.
- Do not publish unverified testimonials, conversion claims, package inclusions or payment-success claims.
- The owner supplied ten genuine mobile screenshots for VenMax, Cultures Resort, Nyama Choma and KwikQuote. They have been reviewed as visual references; optimised local derivatives still need to be added before the case-study pages can display them. Do not add broken image references or stretch portrait screens into desktop hero backgrounds.
- Do not deploy, change DNS, or alter production routing without explicit owner approval.
