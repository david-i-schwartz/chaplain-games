# TLDR Chaplain (The Five Minute Chaplain), version 0.2 (14 Dec 2026)

A chaplain walks into a hospital room. Each step, three bubbles rise over the chaplain; the player picks one. A wrong bubble greys out and the patient answers in her own bubble, shaking her head. The right one moves the visit on, and the room changes: the blinds open, the lamp comes on, she sits up, the wall clock moves through five minutes. Three steps, one visit, no score.

Idea by Dave Schwartz. Built by Dave Schwartz with Claude.

Status: private draft. Baxter ID: TLDR (new).

## Build
Made with Manifest 1.13.1 (game core 0.5), from the parts in `source/` with `node tools/build-parts.js source index.html` (web-mobile-apps tools/). Storage prefix `tldr:`. Non-networked.

All words are in `VISIT` at the top of `source/app-code.js`. Steps are a small tree: a bubble with `next` moves to that step, a bubble with `end` ends the visit with one of `VISIT.endings`, and a bubble with neither is wrong (greys out). `CONFIG.SHUFFLE` mixes the order on screen.

## Versions
- 0.1 (14 Dec 2026): the linear version Dave described (A B C, D E F, G H I, with C, F and I right).
- 0.2 (14 Dec 2026): branching, after Dave's sketch and his "yes to branching tree, but we're not going to have too many alternate ending states". Paths: hello (A wrong; B to body; C to listen), listen (D, E wrong; F to stay), body (J wrong; K to polite; L to stay, so the paths meet), stay (G, H wrong; I ends warm), polite (M wrong; N ends short; O ends warm). Two endings: warm (she says what's hard and asks you back) and short (pleasant, stays on the surface). How far she opens up (each bubble's `warm`) sets the blinds, the lamp and how far she sits up.

Dave's example line was "No, I don't need conversation"; 0.1 reads "No, I don't need converting. I thought you were here to help." (assumed he meant conversion).

## Open
- Every line is a Claude draft for chaplains (Sandra?) to correct.
- Head shake for no and nod for yes are culture-bound (parked: localization).
- Branching beyond the linear path.
- To publish: chaplain-games-site needs `"tldr-chaplain": ["tldr:"]` under storage_prefixes in tools/tests/house-rules.json.

## Testing
14 Dec 2026 (0.2): all four paths (CFI with wrong picks, BLI, BKO with wrong picks, BKN) played to the end in Chromium at 390 x 844 light; BKN at 1280 x 900 dark and BLI at 844 x 390 dark; no console errors; both endings reached.
14 Dec 2026: played through in Chromium (Playwright) at 390 x 844 and 844 x 390 (touch), and 1280 x 900, light and dark: one wrong and the right bubble each step, to the end screen, no console errors. house_rules.py passed every check but the storage prefix (needs the config line above). Not yet tried on a real phone.
