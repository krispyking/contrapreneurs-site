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
| `start.html` | `/start` | Intake + launch-list form (mailto draft, no backend) |
| `404.html` | — | Not-found page |

`_redirects` intentionally contains no rewrite rules: Cloudflare Pages already serves `mtp.html` at `/mtp` automatically (pretty URLs), and explicit `.html` rewrites looped with that behaviour. All internal links use relative `*.html` paths, so the site also works on any other static host.

## Assets

`assets/` holds the production logo kit and site artwork:

- `logo-primary.svg` — Concept 2, compass icon + wordmark (locked 2026-09-10)
- `logo-icon.svg` / `favicon.svg` — Concept 3, C+ monogram (locked 2026-09-15)
- `logo-reversed.svg`, `logo-1color-black.svg`, `logo-1color-white.svg`, `logo-horizontal.svg`
- `favicon-16.png`, `favicon-32.png`, `apple-touch-icon.png`, `icon-512.png`, `og-image.png`
- `styles.css`, `site.js` — shared styling and progressive enhancement (mobile nav, mailto form)

Colours: charcoal `#1F2937`, off-white `#F9FAFB`, growth green `#16A34A`, muted text `#374151`/`#4B5563`.
Font: Inter (Google Fonts). No analytics, no pixels, no trackers.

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

GitHub Pages also works from `main` (repo is public) at `https://krispyking.github.io/contrapreneurs-site/` if an interim URL is wanted — but Cloudflare Pages is the chosen host.

## Content policy

- **Nothing is published until Chris signs off the specific piece.** `content.html` intentionally shows pillars and a launch-list CTA, not draft essays.
- **B Corp wording is deliberately future-tense** ("building toward B Corp certification — not yet certified; filing gated at 1,000 followers"). Wording approved by Chris 2026-12-16 (**CPC-12790** done). Do not restore "we are a B Corp" until filing/certification is real.
- **O4 decided 2026-12-16: voluntary support (Option A)** — free core + optional one-time donations via a Stripe Payment Link (primary) or PayPal Donate (fallback); no monthly fee, no paywall, no paid tiers, no ads, no Patreon tier structure. The support mechanism and `/support` page are tracked in **CPC-12821** and are not yet in this repo. Add support messaging only when the donation link exists and Chris signs off.
- **Audience:** inclusion statement "anyone, at any age or stage"; primary launch audience approved 2026-12-16 = "purpose searchers before the venture" (25–45, pre-commitment) — **CPC-12793**. The current site copy is deliberately broad; tighten once launch content is approved.

## Known placeholders / next steps

- Email capture uses a `mailto:` draft (no ESP chosen). Replace with a proper form action when the ESP is picked — see **CPC-12794**.
- `og:image` is a relative path; set an absolute URL once the live domain is known.
- Add analytics only if a privacy-respecting, no-tracker option is approved.
- Launch date **Tue 5 Jan 2027** and nine go/no-go gates confirmed 2026-12-16 (**CPC-12795**); any red gate moves launch to Tue 12 Jan 2027.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```
