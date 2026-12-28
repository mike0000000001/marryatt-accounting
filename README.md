# MCS — Marryatt Consulting Services

One-page consulting, digital tools and client resource website for https://marryatt.ca, using HTML and CSS. No dependencies, installation, or build required.

## Before launch

The refreshed brand uses email-first contact. The existing WhatsApp number and Instagram link are not displayed on the new page. Payments still direct clients to the link on their QuickBooks invoice or Interac e-Transfer to `ar@marryatt.ca`; QuickBooks options depend on what is enabled on the invoice. Confirm service availability, contact preferences, the MCS trading name and payment instructions before merging the rebrand. The digital tools section describes products in development; no store or checkout is enabled.

Downloadable products, document submission, booking links, and checklists can be added as new sections when available. No inactive resource buttons are shown.

## Deploy through Cloudflare Workers (static assets)

This repository is connected to the existing Cloudflare Worker named `marryatt-accounting`. Its static website is served directly from `public/`; no compilation or Worker script is necessary.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | Repository root |
| Build command | None |
| Production deploy command | `npx wrangler deploy` |
| Preview deploy command | `npx wrangler preview` |

The root-level `wrangler.jsonc` identifies the existing Worker, points Wrangler at the static files and enables branch previews. Keep its `name` consistent with the Worker name in the Cloudflare dashboard. Preview deployments should not publish changes to the production branch.

Review the Cloudflare dashboard for preview URLs and for the existing custom domain settings before merging to production. Keep the existing domain and email DNS records; do not create a second Worker or change DNS for this rebrand.

Official guides:
- https://developers.cloudflare.com/workers/static-assets/
- https://developers.cloudflare.com/workers/previews/configuration/
- https://developers.cloudflare.com/workers/ci-cd/builds/configuration/

## Edit

- `public/index.html`: page text, contact details, navigation, metadata.
- `public/styles.css`: colours, layout, and mobile styles.
- `public/assets/mcs-wordmark.png`: transparent navy and gold MCS wordmark used on the website and favicon. The original accounting logo assets are retained for reference.

Brand palette: navy `#172D44`, warm beige `#F7F4EE`, gold `#C4A574`, muted teal `#587D80`, charcoal `#24282D`. No contact form, analytics, external fonts, or cookies are included in the source.
