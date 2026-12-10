# Sitting Still, version 0.4.1 (10 Dec 2026)

Sit beside someone who is grieving (a shiva house, a hospital staff room). Urges to speak or fix things rise and fade; staying and breathing lets the other person speak first.

Idea by Sandra Katz and Dave Schwartz. Built by Dave Schwartz with Claude.

Status: experimental draft, public since 0.4.1.

## Build
Made with Manifest 1.10.2 (game core 0.4); storage prefix `still:`. `source/` holds the parts it is built from (spec.json, app-code.js, app-css.css, app-stage.html, app-panels.html). The build script from the build session is not included.

## Versions
- 0.1 (9 Dec 2026): two scenes, urges that rise and fade, Hold to Breathe, replies of a nod, a few words back or silence, and a timeline you can save as text.
- 0.2 (9 Dec 2026): breathe anywhere in the room, quiet thoughts while breathing, the two people breathe, nod, cry, fidget and look, and fade a little when you act on an urge.
- 0.3 (10 Dec 2026): a practice at the door before each visit, speech bubbles with names, everything that's the player's in one colour, replies as buttons, a smaller Hold to Breathe.
- 0.4 (10 Dec 2026): How to Play opens with Practice Before You Visit Someone; the practice at the door is offered before every visit and is its own choice in the list of scenes.
- 0.4.1 (10 Dec 2026): the first public version. The same game as 0.4, without the notes that called it a private draft.

## Testing
0.4.1 changes only wording, so it was checked by comparing it with 0.4 line by line and by confirming its built-in settings still read correctly; it wasn't played again. 0.3 testing: Both scenes and the door practice played to the end in a scripted browser (jsdom) at 1280 x 900, 390 x 844 and 844 x 390, light and dark, with no errors. Not yet done: a real-browser or phone run. Text heights for wrapped bubbles are estimated, and an urge's dots can pass behind another urge.
