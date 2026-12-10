# Six at the Scene, version 0.1 (9 Dec 2026)

A matrix game for five or six players in an earthquake response, with a deployed chaplain at the table and a journey-mapping debrief.

Idea by S. Katz. Built by Dave Schwartz with Claude.

Status: Private draft.

## Build
Made with Manifest 1.10.2 (core 1.7), plain app; `source/spec.json` is the spec. Storage: only `six:settings`; game state stays in memory, with Save Game File (.six.json) and Save as Text. Merges the disaster chaplaincy game idea as one survivor's journey in the debrief.

## Testing
Full playthrough, save and reopen, bad file and storage checks passed in jsdom; no unnamed controls, duplicate ids or network calls. Not yet done: real-browser screenshots at 390 x 844 and 1280 x 900, light and dark.

## Open
Credit for the matrix-game idea and the merged journey-mapping idea; whether it belongs with the chaplain games or the disaster games.
