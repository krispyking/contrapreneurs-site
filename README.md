# Contrapreneurs — website

Static site for **contrapreneurs** — a free guide to discovering your Massive Transformative Purpose.
_Brand:_ "Build for Something Bigger Than You." · Mission-led social enterprise, building toward B Corp certification.

## Pages

| File | URL | Purpose |
|---|---|---|
| `index.html` | `/` | Hero, three pillars, the MTP Test preview, CTA |
| `mtp.html` | `/mtp` | The MTP framework + five questions |
| `content.html` | `/content` | Content Hub (pillars; first essays publish at launch) |
| `about.html` | `/about` | Why Contrapreneurs exists, founder, values, honest B Corp status |
| `start-here.html` | `/start-here` | Start Here hub: MTP Test, founding essay (at launch), workbook |
| `start.html` | `/start` | Interactive 5-step MTP wizard with Purpose Statement summary + optional helped self-report (mailto draft, no backend; answers saved locally in the browser) |
| `workbook.html` | `/workbook.html` | Printable source for the MTP Workbook PDF (noindex) |
| `support.html` | `/support` | Optional one-time support page (donation link pending; email fallback) |
| `pledge.html` | `/pledge` | **Hidden draft** Contrapreneur Pledge page; noindex and unlinked until 1,000 combined followers |
| `faq.html` | `/faq` | Visible FAQ + FAQPage structured data for answer engines |
| `404.html` | — | Not-found page |

`_redirects` intentionally contains no rewrite rules: Cloudflare Pages already serves `mtp.html` at `/mtp` automatically (pretty URLs), and explicit `.html` rewrites looped with that behaviour. All internal links use relative `*.html` paths, so the site also works on any other static host.

## Assets

`assets/` holds the production logo kit and site artwork:

- `logo-primary.svg` — Concept 2, compass icon + wordmark (locked 2026-09-10)
- `logo-icon.svg` / `favicon.svg` — Concept 3, C+ monogram (locked 2026-09-15)
- `logo-reversed.svg`, `logo-1color-black.svg`, `logo-1color-white.svg`, `logo-horizontal.svg`
- `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png`, `og-image.png`
- `og-mtp.png`, `og-start.png`, `og-support.png` — per-page 1200×630 social cards (home uses `og-image.png`)
- `styles.css`, `site.js` — shared styling and progressive enhancement (mobile nav, wizard, mailto form)
- `faq.html` — visible FAQ + FAQPage structured data; `llms.txt` — canonical brand paragraph and links for answer engines
- `assets/fonts/` — self-hosted Inter (SIL OFL 1.1)
- `mtp-workbook.pdf` — free printable MTP Workbook (regenerate from `workbook.html` with browser print-to-PDF)

Colours: charcoal `#1F2937`, off-white `#F9FAFB`, growth green `#16A34A`, muted text `#374151`/`#4B5563`.
Font: Inter, self-hosted as WOFF2 (`assets/fonts/inter-latin-var.woff2`, SIL OFL 1.1; licence in `assets/fonts/OFL.txt`). No external font request. No analytics, no pixels, no trackers.

## Deploy (Cloudflare Pages)

The custom domain is parked by Chris (2026-12-07): **use a free `*.pages.dev` URL for now.**

Option A — dashboard, direct upload (no Git auth needed):
1. Cloudflare dashboard → Workers & Pages → Create → Pages → **Upload assets**.
2. Upload the contents of this repo root (not the folder), deploy.
3. Note the `https://<project>.pages.dev` URL, then update the Projects DB `Website URL` field.

Option B — dashboard, Git integration:
1. Create Pages project → Connect to Git → `krispyking/contrapreneurs-site`, branch `main`.
2. Framework preset: None. Build command: none. Output directory: `/`.
3. Every push to `main` redeploys.

Option C — CLI (after `wrangler login` or setting `CLOUDFLARE_API_TOKEN`):
```bash
wrangler pages deploy . --project-name contrapreneurs-site
```

The 2026-12-16 live project was deployed via `wrangler pages deploy`; unless the Pages project is Git-connected, a push to `main` does not redeploy. The initial deploy used the CLI path.

GitHub Pages also works from `main` (repo is public) at `https://krispyking.github.io/contrapreneurs-site/` if an interim URL is wanted — but Cloudflare Pages is the chosen host.

## Content policy

- **Nothing is published until Chris signs off the specific piece.** `content.html` intentionally shows pillars and a launch-list CTA, not draft essays.
- **B Corp wording is deliberately future-tense** ("building toward B Corp certification — not yet certified; filing gated at 1,000 followers"). Wording approved by Chris 2026-12-16 (**CPC-12790** done). Do not restore "we are a B Corp" until filing/certification is real.
- **Vocabulary:** public copy uses the locked brand vocabulary and avoids the banned list (ROI, passive income, hustle, 10X, growth-hacking, exit strategy, get-rich), including in negations. The 2026-12-16 site pass removed the last instances from the hero, About and Content Hub copy.
- **O4 decided 2026-12-16: voluntary support (Option A)** — free core + optional one-time donations via a Stripe Payment Link (primary) or PayPal Donate (fallback); no monthly fee, no paywall, no paid tiers, no ads, no Patreon tier structure. A `/support` page exists with an email fallback; the direct Stripe/PayPal link is tracked in **CPC-12821**. Replace the CTA once the link exists; do not invent a payment link.
- **Audience:** inclusion statement "anyone, at any age or stage"; primary launch audience approved 2026-12-16 = "purpose searchers before the venture" (25–45, pre-commitment) — **CPC-12793**. The current site copy is deliberately broad; tighten once launch content is approved.

## Known placeholders / next steps

- Email capture: all “Join the launch list” links now point to the Substack subscribe page (`contrapreneurs.substack.com`, tracked with `utm_source=site&utm_medium=referral&utm_campaign=launch`). The /start wizard email is still a mailto draft for answers — **CPC-12824** continues.
- `/support` still uses an email fallback; replace the CTA with the Stripe Payment Link (primary) or PayPal Donate (fallback) once one exists — **CPC-12821**.
- SEO is set for the `pages.dev` origin: absolute Open Graph/Twitter image URLs, per-page canonical URLs, `sitemap.xml`, `robots.txt`, and JSON-LD Organization/WebSite on the home page. Update the origin if a custom domain is added.
- Cloudflare Web Analytics (cookieless) is the approved analytics; enable it on the Pages project — **CPC-12824**.
- Launch date **Tue 5 Jan 2027** and nine go/no-go gates confirmed 2026-12-16 (**CPC-12795**); any red gate moves launch to Tue 12 Jan 2027.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```


## UTM conventions (draft, for launch measurement)

Use consistent UTM tags so reach can be attributed without a tracker:

- X: `?utm_source=x&utm_medium=social&utm_campaign=launch`
- LinkedIn: `?utm_source=linkedin&utm_medium=social&utm_campaign=launch`
- Substack: `?utm_source=substack&utm_medium=email&utm_campaign=launch`
- Profile links: `?utm_source=<platform>&utm_medium=profile&utm_campaign=evergreen`

Weekly reached/helped reporting template: Notion page `Contrapreneurs — Weekly Reach & Helped Report` (CPC-12824).

## Privacy / measurement note
The site has no advertising trackers or pixels. Cloudflare Web Analytics (cookieless) is the only approved analytics; it is not yet enabled on the Pages project (CPC-12824). Helped is self-reported (optional question on /start + 30-day follow-up). Substack is the newsletter capture path.
