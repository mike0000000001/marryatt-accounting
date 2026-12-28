# Marryatt Consulting Services (MCS)

A static HTML/CSS website for https://marryatt.ca. No dependencies, database, installation, or build required.

## Cloudflare Pages deployment

| Setting | Value |
| --- | --- |
| Production branch | main |
| Framework preset | None |
| Build command | exit 0 |
| Build output directory | public |
| Root directory | Leave blank |

Keep existing custom-domain and email DNS configuration unchanged. For a Pages project, no Wrangler deploy command is needed. If using Workers instead of Pages, configure the static assets directory as public and use the Worker project's own deployment configuration; do not assume the two deployment setups are interchangeable.

## Site structure

- public/index.html: Home
- public/services/index.html: Services
- public/resources/index.html: resource library
- public/resources/<slug>/index.html: individual resource article
- public/contact/index.html: general contact channels
- public/payments/index.html: client payment information (linked from site footer)
- public/downloads/: downloadable files
- public/styles.css: shared theme and responsive styles
- public/site.js: resource search/category filter and compatibility redirects for legacy URL fragments
- public/assets/: approved MCS logo variants and 04A icons/favicons

## Publish a new resource

1. Copy an existing resource directory and rename it with a short lowercase URL slug.
2. Update the title, meta description, canonical URL, article content and download panel.
3. Add the approved file(s) to public/downloads/ and use the exact corresponding URLs in the article; use the HTML download attribute for local downloads. Never commit private customer information or paid downloads to this public repository.
4. Copy a resource card in public/resources/index.html and update its URL, text, data-category and data-search attributes. Add a category option if needed. Optionally feature it on Home.
5. Verify the article, links, file and mobile layout. Commit and deploy.

The two initial resources are original basic CSV templates, not automated calculators. Contact links and existing invoice payment instructions are retained. There is no contact form, analytics, external font service, or cookie-based tracking. All pages must be served from the site root (use a local web server rather than opening HTML directly).
