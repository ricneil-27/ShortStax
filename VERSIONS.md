# Short Stax site — version history

Every deployed version stays in Cloudflare Workers' Deployments history
(dashboard → Workers & Pages → shortstaxmedia → Deployments). To roll back,
open the deployment for the version below and choose Rollback. Nothing here
is ever deleted — a new version never overwrites an old one.

Note: version number v9 was skipped — Ric asked for the Melissinos-format
build to be version 10.

## v23 — Dec 4, 2026 (current live version)

- GitHub commit: `4c7ec0c9386a547bd23a9b6c0c437d37c9d07add`
- Cloudflare deployment (version #23): `356124b5d9904e92b7f3dd665ae06826`
- Podcast kicker back to the left (Ric reviewed v21 live: the centered mono kicker looked off against the other sections' left-justified kickers). The "MEDIA_MODULE: UPLINK_V3.0 SIGNAL: ACQUIRED" line moved out of the centered `.podcast-head` block to sit at the section's left edge as a direct `.wrap` child — the same position pattern as "// FEATURED_TRANSMISSIONS" and the other section kickers — and now carries the "// " prefix: "// MEDIA_MODULE: UPLINK_V3.0 SIGNAL: ACQUIRED". Everything Ric liked stays centered exactly as v21/v22: heading, subhead, the "30 years of AAA wisdom" description, watch label, season line, button row, featured cards. No CSS change (`.mono` defaults left outside `.podcast-head`); the animated Smiley bug from v22 untouched. Verified live: served markup has the prefixed kicker before/outside `.podcast-head`, served CSS keeps `.podcast-head`/`.podcast-lede`/`.watch-label` centered, animated bug payload still byte-identical. Rollback: v22 deployment `a9c80866fdb34ae59d7d3c9b6da51f83`.

## v22 — Dec 4, 2026 (previous live version)

- GitHub commit: `3cf3de8605d6149131cefeb34c8e5e345c7c122f`
- Cloudflare deployment (version #22): `a9c80866fdb34ae59d7d3c9b6da51f83`
- Animated Smiley bug (Ric: animate the fire so it constantly plays on every screen). The static v13 watermark is now an animated WebP with flickering fire hair (104×104, 59 frames, infinite loop, 64 KB; face stays still, flames move), embedded verbatim as the `smiley` key in `src/data/images.ts` — `scripts/prepare-images.py` gained a VERBATIM path so the animated file (`media/smiley-fire-104.webp`, the source of truth) is embedded byte-for-byte with no PIL re-encode to flatten it. The old static frame is kept as `smileyStatic` (byte-identical to the v13–v21 payload) and shown instead under `prefers-reduced-motion: reduce` via a two-img CSS toggle in the existing reduced-motion block. Bug placement, sizes (52px/40px), opacity, hover, home link, and aria-label unchanged; nothing else on any page changed. Verified live: served home + episode pages carry the animated payload byte-identical to the asset, served CSS carries the reduced-motion toggle, 30-episodes line / button row / centered header intact. Rollback: v21 deployment `97603bce25154926a0a987c3f05ee3dd`.

## v21 — Dec 4, 2026 (previous live version)

- GitHub commit: `de4f3863c4e2512a0ff84057f320d004dc38309d`
- Cloudflare deployment (version #21): `97603bce25154926a0a987c3f05ee3dd`
- Engaging Topics removed entirely (Ric reviewed v20 live: "that box looks silly now" — take it out, keep just the 30-episodes line). The "// FEATURED_INTEL" kicker, the "Engaging Topics" heading, and all five topic items are gone, along with their CSS (no dead styles). What remains in that spot: the centered "30 episodes · latest: the Season 1 finale with Jennifer Herman" line (Jennifer Herman still linked), directly under the Watch/Listen button row and above the featured cards. Everything else from v19/v20 unchanged: centered module header + description (65ch), full-width equal-width Spotify/YouTube/Amazon/Apple button row (2x2 on mobile), featured cards, Browse pill. Rollback: v20 deployment `a14c8f5d97df41a7904303401d42d646`.

## v20 — Dec 4, 2026 (previous live version)

- GitHub commit: `34b50111731c3d4029e20d70fe645c9162d51795`
- Cloudflare deployment (version #20): `a14c8f5d97df41a7904303401d42d646`
- Engaging Topics back in ONE box (Ric reviewed v19 live: likes the centered formatting, but the five separate chips "looked a little wonky" — one box, keep the centering, not the old big solid-blue look). The chips are replaced by a single centered panel (max-width 880px, dark translucent panel background, subtle mint border, 28px padding / 20px mobile). Inside, centered: "// FEATURED_INTEL" kicker, "Engaging Topics" heading, then the five topics as a clean list with small mint ▸ markers and no individual boxes — desktop two-column (the long AAA-titles topic spans both columns as its own first row, the other four split 2+2), mobile (≤720px) a single centered column. The "30 episodes · latest: the Season 1 finale with Jennifer Herman" line now sits inside the panel at the bottom under a subtle top divider, Jennifer Herman still linked. Everything else from v19 unchanged: centered module header + description (65ch), full-width equal-width Spotify/YouTube/Amazon/Apple button row (2x2 on mobile), featured cards, Browse pill. Rollback: v19 deployment `7fee3410c61d4c74aa1e4e8455724a28`.

## v19 — Dec 4, 2026 (previous live version)

- GitHub commit: `eb86138a0b79a15cd36617b287d6bff665a020e4`
- Cloudflare deployment (version #19): `7fee3410c61d4c74aa1e4e8455724a28`
- Podcast module spread out (Ric: the blue box was "big and blue", everything left-justified and wonky). Engaging Topics: the solid-blue box is gone — the five topics are now mint-bordered chips spread across the module width (the long AAA-titles topic gets its own full-width first row, the other four share a row; mobile wraps 2-per-row). Watch/Listen buttons (Spotify, YouTube, Amazon, Apple) are now a full-width row of four equal-width buttons (2x2 grid on mobile), same solid brand fills and logos. Module header (kicker, heading, subhead) and the podcast description are centered (description capped at 65ch). Same content throughout: all five topic texts verbatim, "// FEATURED_INTEL" kicker, 30-episodes line with Jennifer Herman linked. Featured episode cards and the Browse pill unchanged from V18. Rollback: v18 deployment `f696f97ba7cd4c8c87be1427b52ceab4`.

## v18 — Nov 30, 2026 (previous live version)

- GitHub commit: `f469c7695a96bdf616c1d815d7a1fc24054dfaf1`
- Cloudflare deployment (version #18): `f696f97ba7cd4c8c87be1427b52ceab4`
- Visual match to the live Gamma site + hero brand-spot video. Type scale raised site-wide (section headings 48px, body 18px); page background is now a separate pixel-art scene (robot/tech img-000, not the hero image reused) with a lighter overlay so the art shows through; nav links centered in the bar. Hero: headline split around the video (28px, wider ~1025px card), brand-spot MP4 embedded (autoplay loop muted, poster = control-room art). The MP4 is 720p / 2.5 Mbps, 17.8 MB — compressed from the 72.5 MB source to fit Cloudflare's 25 MiB/file limit; it ships as `public/brand-spot.mp4` in the deploy only (binary, excluded from the GitHub snapshot push). Services: intro left-aligned, rainbow S logo dropped, three cards stay in one horizontal row with larger type. Detail sections: headings 48px, loadout pills enlarged (~440x70px, 18px text). Podcast: new heading "Everything's Fine, We're Shipping on Time — Podcast" with subhead "Season One — with Ric and Gary"; wrap box DELETED; "Thank You to Our Amazing Guests" video is now the first featured card (4 featured: Thank You, Jen Herman, Rob Martyn, Mark Day); Watch/Listen pills much bigger with solid brand fills, right under the description; Engaging Topics + 30-episodes count merged into one solid-blue box with the 30-episodes stat as a smaller chip inside. Hosts: inset square photos with 20px padding, names 36px, PLAYER_0X labels visible, bios 18px. Contact: duplicate email entry removed (one [ CHANNEL: EMAIL ] pill). Past Engagements grid evened to 2x2. Unchanged: channel guide, podcast-first order, Browse pill, footer, Smiley bug, Instagram/Facebook/Reddit channels, Events Calendar hidden, Shorts removed.

## v17 — Nov 30, 2026 (previous live version)

- GitHub commit: `ab1ec1d71e351a95ea883feed846b25a2c380b87`
- Cloudflare deployment (version #17): `9eb3c99603d8423083a779ab7bd6f2b4`
- Channel-guide nav buttons are larger: `.channel-list .pill` now padding 14px 24px, font-size 1.05rem (was 9px 16px / 0.9rem), gap 12px, hover underline bar re-inset to match. Same six items, same order and hrefs, same cyan border and yellow hover. All other pills unchanged (Browse all 30 episodes, service pills, loadout pills still use the base pill sizing).

## v16 — Nov 30, 2026 (previous live version)

- GitHub commit: `dd477240278c0ccef921d5e6c5b9e830329b3e59`
- Cloudflare deployment (version #16): `8f11eaa5-8ea7-4d9b-94d8-3baea494aac7`
- Featured episodes are now graphic-first cards: 16:9 YouTube thumbnail on top (hqdefault with maxresdefault fallback, object-fit cover — no distortion), EP number, title, guest, and duration below; three across on desktop, stacked on mobile. New `featured` prop on EpisodeCard — the /episodes/ list is untouched (still 30 compact rows). Same hover scale (1.03) + wash; reduced-motion respected. "Browse all 30 episodes" pill moved from the season summary to below the three featured cards.

## v15 — Nov 29, 2026 (previous live version)

- GitHub commit: `68cd4388d804976b984dd75970b7702434a3d906`
- Cloudflare deployment (version #15): `d4adda64c4ba486487d373d05c0909c4`
- Looping autoplay video removed from the home page Services intro (Ric: repetitive and ugly). The `<video class="landing-video">` element, the embedded `landingVideo` base64 asset, the video handling in scripts/prepare-images.py, and the `.landing-video` CSS rule are all gone — home page is 1,499,844 bytes, 2,441,958 bytes smaller than v14. Source MP4 kept at ~/workspace/shortstax-website/media/landing-video.mp4 in case Ric wants it back. The three service-card photo tops stay.

## v14 — Nov 29, 2026 (previous live version)

- GitHub commit: `b880f8d6a70b3ab654fd1eef681aa0c6c762acbb`
- Cloudflare deployment (version #14): `a2c17a87-0d9c-4132-9748-45600dc05206`
- Host cards now link to LinkedIn profiles: Ric Neil → linkedin.com/in/ricneil, Gary Gettys → linkedin.com/in/gary-gettys-69365b4 (both open in a new tab). Lexi Aleksich's card stays mailto:info@shortstaxmedia.com per Ric's decision (no LinkedIn URL on record). New `link` field on the Host type in src/data/site.ts; look, hover animation, and card content unchanged. Service cards, loadout pills, and envelope icon still mailto.

## v13 — Nov 29, 2026 (previous live version)

- GitHub commit: `2b7ae33717c0d0ea9dc34d14210aaf4d6492c08b`
- Cloudflare deployment (version #13): `3c7ecd01-a4d9-4e42-84d9-a88a96597052`
- EFWSOT Smiley watermark bug: fixed bottom-left on every page (52px desktop / 40px mobile, 14px/12px offset, opacity 0.85, links to home). Smiley cropped square (flames + face) from EFWSOT_Smiley.jpg, embedded as 120px / 2KB WebP "smiley" key in images.ts. Note: the deploy ran twice with identical content (versions #12 and #13); #13 is the live one.

## v12 — Nov 29, 2026 (previous live version)

- GitHub commit: `5dd0b43a8369a4d6fca88c5fd3b87958c48e0d8b`
- Cloudflare deployment (version #11): `84373f23-816a-4e7b-995f-38497467224c`
- Dead rollovers now link to info@shortstaxmedia.com: the 3 service cards, all 9 loadout pills, the 3 host cards, and the envelope icon are mailto links (plain mailto, no subject). Look, hover animation, and content unchanged; working links untouched.

## v11 — Nov 29, 2026 (previous live version)

- GitHub commit: `5feb1c089625573536d7892eff45a0248702ffba`
- Cloudflare deployment: `f973cda5a1e141858ab6240c07cb6e11`
- Engaging Topics box made smaller and moved beside the season summary (two-column `.season-row`, stacks on mobile); "Read Gary's Season 1 wrap post" link removed from the wrap block (wrap text and the Season 1 Guests video link kept).

## v10 — Nov 29, 2026 (previous live version)

- GitHub commit: `6ac4eb2914a4fe6557cce4c07659d34063b32b58`
- Cloudflare deployment (version #9): `9846e5d1-71bc-4001-afc5-7c5d399d7887`
- Melissinos format: numbered channel-guide nav under the hero; Season One home module is now a compact summary (30 episodes, latest finale) + 3 featured episodes (Jennifer Herman finale, Rob Martyn, Mark Day); full list moved to a new /episodes/ page (all 30 compact rows, ItemList JSON-LD).

## v8 — Nov 29, 2026 (previous live version)

- GitHub commit: `4800d01515d00f60e3bea4def52c3c20f2240c76`
- Cloudflare deployment (version #8): `c71cce71-0171-41e8-bcee-80d4c4978a05`
- Compact episode rows (120px thumbnail, title, guest, duration; descriptions stay on episode pages) + show first 8 with "Show all 30 episodes" toggle.

## v7 — Nov 29, 2026 (previous live version)

- GitHub commit: `d96277e7c7b51116e46f393fafcfa4d2dc391a30`
- Cloudflare deployment (version #7): `ce9068fa-3878-457f-a650-1463b4cdf488`
- Podcast module moved to position 2 as Season One, Season 1 wrap text + links, Engaging Topics boxed.

## v6 — Nov 29, 2026 (previous live version)

- GitHub commit: `e68cccd3736365378f4df727f6b61201289e3fab`
- Cloudflare deployment (version #6): `5086437a-fa5d-43b9-bd29-5da14f2ae4a4`
- Get In Touch with Instagram + Facebook linked, Past Engagements pics + links, rollover animations.
