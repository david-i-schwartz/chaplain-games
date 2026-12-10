# Need to Know, version 0.1 (9 Dec 2026)

Hear things in confidence in four hospital scenes, then sort each one: keep it, ask first, tell one person, or chart it.

Idea by Sandra Katz and Dave Schwartz. Built by Dave Schwartz with Claude.

Status: Private draft.

## Build
Made with Manifest 1.10.2 (core 1.7); short name NTK, storage prefix `ntk:`, no grid features. Four scenes (cardiac step-down, ICU family room, a call from a family's pastor, day surgery), a three-line chart note, return visits to ask first, and a care team map. No score.

Left out of 0.1 on purpose: suicide risk, abuse and mandated reporting, minors, state law, military chaplaincy.

## Testing
9 Dec 2026: a logic test ran every scene 400 times with random choices (all cards sortable, chart never over three lines, every outcome reached). Not yet done: Playwright at phone and desktop sizes, light and dark, and the house-rules check.
