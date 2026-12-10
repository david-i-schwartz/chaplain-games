# Listener's Challenge, version 0.2 (9 Dec 2026)

Sit with a patient or client who starts to cry, choosing outward acts and inward ones. No score; each visit ends in a verbatim-style record.

Idea by S. Katz. Built by Dave Schwartz with Claude.

Status: Private draft.

## Build
Made with Manifest 1.10.4 (core 1.7.1); short name LC, storage prefix `lc:`. The spec and the game's own code (APP CSS, APP PANELS, APP CODE) are inside the file. To change it, edit those sections and run `node tools/cli.js upgrade old.html new.html spec.json` with the newest Manifest.

## Versions
- 0.1 (5 Dec 2026): first draft Sandra tried.
- 0.1.1 (9 Dec 2026): moved onto Manifest; play unchanged.
- 0.2 (9 Dec 2026): Sandra's seven changes. Inside moves marked private; compassion and openness added to the feelings; "Another road" removed; "How the game decides" on the first screen and in How to Play; non-theistic wording; Receive their thanks in Walter's and Marcus's last moments; a different reply to a second tissue.

## Testing
9 Dec 2026: Playwright at 390 x 844 and 1280 x 900, light and dark, every visit played, saved record checked, no console errors; Manifest's house_rules.py and games.py passed on a test site.
