# Naming the Weight, version 0.1 (9 Dec 2026)

Visit a nurse, a flight surgeon and a former medic three times each, and tell moral dilemma, distress and injury apart.

Idea by S. Katz. Built by Dave Schwartz with Claude.

Status: Private draft.

## Build
Made with Manifest 1.10.2 (core 1.7, panels only); `source/spec.json` is the spec it was made from (`node cli.js new spec.json app.html`).

Three made-up people, three visits each: Dana (nurse, distress), Major Lena Ortiz (flight surgeon, dilemma), Sam (former Air Force medic, injury). Each visit: pick three of five listening moves, place what you heard on the Moral Map, offer one of ten responses. No score; the third visit changes with earlier responses. Typed notes stay in memory only.

## Testing
9 Dec 2026: every path clicked in a scripted DOM test, no script errors. Not yet looked at in a real browser at phone and desktop sizes.
