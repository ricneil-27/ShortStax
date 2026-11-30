# Short Stax site — version history

Every deployed version stays in Cloudflare Workers' Deployments history
(dashboard → Workers & Pages → shortstaxmedia → Deployments). To roll back,
open the deployment for the version below and choose Rollback. Nothing here
is ever deleted — a new version never overwrites an old one.

Note: version number v9 was skipped — Ric asked for the Melissinos-format
build to be version 10.

## v12 — Nov 29, 2026 (current live version)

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
