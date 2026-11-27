# Short Stax Media — shortstaxmedia.com (V1)

Astro static site, deployed on Cloudflare Workers Static Assets. Replaces the
single-page Gamma site. V1 decisions (Nov 27, 2026): keep the Gamma look,
email-only contact (no form), no consulting/services page yet.

## Develop

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs to dist/
```

## Deploy (preview)

Cloudflare Workers Static Assets via Wrangler (`wrangler.toml` points at
`./dist`). Needs a Cloudflare API token for account
`fdf200cd37cebeb269999baa06a467a6` (nicreal@yahoo.com) — connect the
Cloudflare account in Muse, or run locally:

```bash
npx wrangler deploy
```

The deploy issues a `*.workers.dev` staging URL. Nothing in this repo touches
DNS or the live Gamma site: no nameserver change, no DNS edits.

## Content

- Episodes: `src/content/episodes/*.md` — 29 episodes, full descriptions from
  the live site + YouTube. Order = page order on the live site.
- Shorts: `src/data/shorts.ts` — 22 Shorts, IDs captured Nov 19, 2026.
- Hosts/services/events text: `src/data/site.ts`.
- Thumbnails: fetched live from `i.ytimg.com` (maxresdefault, hqdefault
  fallback) — no Gamma dependency.

## Images

Section backgrounds, host photos and the logo are extracted from the Gamma PDF
backup (`~/workspace/shortstax-website/pdf-assets/`) and embedded as base64
data URIs in `src/data/images.ts` — the GitHub connector snapshot push is
UTF-8-only, so binary files can't be pushed to the repo. Regenerate with:

```bash
python3 scripts/prepare-images.py
```

## Known unverified items (confirm before cutover)

- **Host photos**: `hostRic` / `hostGary` / `hostLexi` mapping is inferred
  from PDF extraction order only. Confirm who is who.
- **info@shortstaxmedia.com**: test mail from ric@ bounced Nov 27, 2026
  ("Address not found"). Ric was given the Workspace alias steps to create it
  himself; verify with a test email before cutover, or swap the contact to
  ric@shortstaxmedia.com.
- **LinkedIn / Discord**: shown as text only on the live site, no URLs —
  no links invented. Add real URLs when supplied.
- **Past Engagements**: BEAMABLE, Boss Rush 2024 and Noctua Interactive
  entries showed "Loading..." on the live site; only their titles are listed.
- **SLICE embed**: YouTube video ID was never exposed; not included.
- The "Wow-F@#!" process wording and host bios are reproduced as shown on
  the live site.

## SEO

OG/Twitter cards, canonical URLs, JSON-LD (PodcastSeries on home,
PodcastEpisode per episode, ItemList on /shorts), sitemap via
`@astrojs/sitemap`, `robots.txt`, SVG favicon.
