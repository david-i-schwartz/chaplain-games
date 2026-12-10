# The Four Chaplains, version 0.1 (9 Dec 2026)

Play the four chaplains of the USAT Dorchester in turn: give, stay, pray, point the way. Nothing changes how the night ends.

Idea by S. Katz and Dave Schwartz. Built by Dave Schwartz with Claude.

Status: Private draft.

## Build
Made with Manifest 1.10.2. `source/` holds the spec and the game's CSS, panels and code, plus build.py (its paths point at the build session's folders; adjust before running).

One scene for each of the four chaplains of the USAT Dorchester, then all four. What you carry only empties, the deck tilts in real time, the goal changes from "Get to the boats." to "Stay.", and there is no score.

## Testing
Logic tested with jsdom: every path played (152 combinations), no errors, record and Save as Text work. Not yet checked in a real browser.

## Open
Aim for Four Chaplains Day, 3 Feb 2027?
