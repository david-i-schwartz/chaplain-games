# The Chaplain Layer, version 0.1 (9 Dec 2026)

A chaplain layer that runs beside a matrix wargame: three presence tokens a turn, and hidden moral weight that surfaces turns later.

Idea by Dave Schwartz and S. Katz. Built by Dave Schwartz with Claude. Thanks to Ed McGrady for his advice.

Status: Private draft.

## Build
Made with Manifest 1.10.2 (picture core off); storage prefix `chap:`, keeps nothing typed. Matrix games only; the chaplain is both a player at the table and part of the white cell.

## Testing
Game logic tested in a headless DOM (the demo plays through all four turns, debrief saves). Not yet checked in a real browser, on a phone or in dark mode.
