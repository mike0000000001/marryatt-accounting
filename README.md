# MCS — Marryatt Consulting Services

One-page consulting, digital tools and client resource website for https://marryatt.ca, using HTML and CSS. No dependencies, installation, or build required.

## Before launch

The refreshed brand uses email-first contact. The existing WhatsApp number and Instagram link are not displayed on the new page. Payments still direct clients to the link on their QuickBooks invoice or Interac e-Transfer to `ar@marryatt.ca`; QuickBooks options depend on what is enabled on the invoice. Confirm service availability, contact preferences, the MCS trading name and payment instructions before merging the rebrand. The digital tools section describes products in development; no store or checkout is enabled.

Downloadable products, document submission, booking links, and checklists can be added as new sections when available. No inactive resource buttons are shown.

## Deploy through Cloudflare Pages

In Cloudflare, open Workers & Pages, create a Pages project, and import the GitHub repository `mike0000000001/marryatt-accounting`.

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Framework preset | None |
| Build command | `exit 0` |
| Build output directory | `public` |
| Root directory | Leave blank |

Save and deploy. Open the supplied `pages.dev` address to check the page. Future pushes to the production branch deploy automatically.

Then open the Pages project's Custom domains settings and add `marryatt.ca`. Follow Cloudflare's domain instructions. Add `www.marryatt.ca` separately if wanted. Preserve the existing Microsoft 365 MX, TXT, and email CNAME records. Only adjust website-related DNS records as instructed. Review any existing website A/AAAA records for conflicts.

Official guides:
- https://developers.cloudflare.com/pages/framework-guides/deploy-anything/
- https://developers.cloudflare.com/pages/configuration/custom-domains/

## Edit

- `public/index.html`: page text, contact details, navigation, metadata.
- `public/styles.css`: colours, layout, and mobile styles.
- `public/assets/mcs-wordmark.png`: transparent navy and gold MCS wordmark used on the website and favicon. The original accounting logo assets are retained for reference.

Brand palette: navy `#172D44`, warm beige `#F7F4EE`, gold `#C4A574`, muted teal `#587D80`, charcoal `#24282D`. No contact form, analytics, external fonts, or cookies are included in the source.
