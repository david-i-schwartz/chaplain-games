/* Sitting Still's own code, on the shared game core (game core 0.4). Idea by Sandra Katz and Dave Schwartz: a one-verb game about
   staying. The player sits beside someone who is grieving. Urges to say or do something rise and fade; acting on one is never
   wrong, but acting early makes the person pull back or look after the player. Unbroken stillness lets them speak first.
   Back's three silences (awkward, invitational, compassionate) shape the responses but are never named in play.
   Before going in, the player can practice each control at the door (0.3). Words are shown in bubbles that point to whoever
   says them, and everything that is the player's own is drawn in the player's colour.
   Nothing the player does is kept or sent anywhere; the ending can be saved to a text file. */

/* ---------- things that are easy to change ---------- */
const CONFIG = {
  URGE_EVERY: [4.5, 7.5],  // seconds between urges (more while calm after a breath)
  URGE_LIFE: 10,           // seconds an urge stays before it fades by itself
  MAX_URGES: 3,            // on screen at once
  BREATH: 4,               // seconds of holding for one full breath in
  CALM: 14,                // seconds the urges stay slower and smaller after a breath
  KIND: 22,                // seconds a breath keeps the next silence a compassionate one
  REPLY_WAIT: 12,          // seconds the reply buttons wait before silence is taken as the reply
  PULL_BACK: 0.16,         // how much acting on an urge closes the person up (0 to 1)
  FADE: 0.22,              // how much acting on an urge fades the person (0 to 1); quiet brings her back
  FADE_BACK: 0.03,         // how fast she comes back each second of unbroken quiet (faster after a breath)
  THOUGHT_EVERY: 1.3,      // seconds between quiet thoughts while you hold a breath
  THOUGHT_LIFE: 4,         // seconds a quiet thought stays before it fades
  TEARS: 24,               // seconds tears last after her eyes fill
  PRACTICE_LIFE: 9         // seconds the practice urge at the door stays before it fades
};

/* ---------- the scenes: every word the person says is here, so it can be read and corrected in one place ---------- */
const SCENES = [{
  id: 'shiva', title: 'A Shiva House', who: 'Miriam', she: 'she', her: 'her', Her: 'Her', She: 'She',
  blurb: 'Miriam, in her fifties, three days after her mother’s funeral.',
  setup: 'Late afternoon at a shiva house. Visitors have come and gone all day. Miriam sits on a low stool, as mourners do. Her mother’s funeral was three days ago. You’ve come to sit with her.',
  custom: 'At a shiva, visitors often wait for the mourner to speak first.',
  cap: 300, capText: 'The doorbell rings. More visitors are at the door, and Miriam gets up to let them in.',
  doneText: 'Miriam stands and smooths her skirt. “I should put the kettle on for the next ones.” She touches your shoulder as she goes.',
  leaveText: 'You stand, and say you’ll come again. Miriam nods. “Thank you for coming.”',
  seat: 'stool',
  lines: [
    { say: 'She made the coffee too strong. Every morning, fifty years.', back: 'Fifty years of strong coffee.', after: 'A small laugh. “Too strong,” she says again.', need: 9 },
    { say: 'I keep reaching for the phone at four o’clock. That’s when I called her.', back: 'Four o’clock was hers.', after: '“It was,” she says, and looks at the clock.', need: 11 },
    { say: 'Everyone tells me she had a good long life. I know. I know she did.', back: 'You know. And still.', after: '“And still,” she says quietly.', need: 13 },
    { say: 'The last week she didn’t know me. She called me by her sister’s name.', back: 'She called you by her sister’s name.', after: 'She nods, and her eyes fill.', need: 13 },
    { say: 'When it was over, part of me was relieved. Is that terrible?', back: 'Relieved, and it hurts.', after: '“Yes,” she says. “Both.” Her shoulders come down a little.', need: 15 },
    { say: 'Thank you for just sitting. Most people talk.', back: 'I’m glad to sit with you.', after: 'She holds your hand for a moment.', need: 12 }
  ],
  urges: [
    { id: 'sorry', label: 'Say I’m sorry', did: 'You said, “I’m so sorry for your loss.”', resp: '“Thank you.” She nods, and looks back down at her hands.', kind: 'back' },
    { id: 'okay', label: 'Say it’ll be okay', did: 'You said, “She’s in a better place now.”', resp: '“That’s what everyone says.” She straightens the tablecloth.', kind: 'back' },
    { id: 'tissue', label: 'Hand a tissue', did: 'You handed her a tissue.', resp: 'She takes it and folds it, and doesn’t use it. “I’m fine, really. Are you all right?”', kind: 'care' },
    { id: 'ask', label: 'Ask what happened', did: 'You asked how her mother died.', resp: 'She tells you the hospital, the dates, the medicines, like reading a list.', kind: 'back' },
    { id: 'time', label: 'Check the time', did: 'You glanced at the time.', resp: 'She notices. “You probably have somewhere to be.”', kind: 'odd' },
    { id: 'help', label: 'Offer to help', did: 'You asked if she needs anything, some food perhaps.', resp: '“The neighbors brought too much already. Please, take some kugel home with you.”', kind: 'care' },
    { id: 'mine', label: 'Share my own loss', did: 'You told her about when your own father died.', resp: 'She listens, and asks how you’re doing now. She’s looking after you.', kind: 'care' },
    { id: 'photo', label: 'Mention the photos', did: 'You asked about the photos on the side table.', resp: '“That’s Atlantic City, 1974.” She smiles politely, and the smile goes.', kind: 'back' }
  ],
  nod: ['She nods back, slowly.', 'She lets out a breath.', 'She looks at you for a moment.'],
  thoughts: ['Her hands are still.', 'The candle flickers.', 'Let her lead.', 'No need to fix this.', 'Feel your feet on the floor.', 'She doesn’t need an answer.', 'The house is quiet now.', 'You can stay.'],
  quiet: ['She sits with it.', 'The clock ticks. She doesn’t seem to mind the quiet.', 'She looks at her hands, and then at you.']
}, {
  id: 'staff', title: 'A Hospital Staff Room', who: 'Jo', she: 'she', her: 'her', Her: 'Her', She: 'She',
  blurb: 'Jo, a nurse with ten minutes before she goes back to her patients.',
  setup: 'A staff room on a hospital ward, in the afternoon. Jo, a nurse, sits with a cup of coffee that’s gone cold. A patient she’d cared for all week died an hour ago. She has about ten minutes before she goes back to her other patients. You’ve come to sit with her.',
  custom: 'Staff often get only a few minutes before they have to go back to work.',
  cap: 240, capText: 'Jo’s pager goes. Her break is over, and she heads back to the ward.',
  doneText: 'Jo stands and rinses her cup. “Okay. Okay.” At the door she looks back and nods to you, then goes.',
  leaveText: 'You stand, and say you’ll be around. Jo nods. “Thanks for coming by.”',
  seat: 'chair',
  lines: [
    { say: 'Mr. Alvarez liked the blind halfway. Not up, not down. Halfway.', back: 'Halfway, just how he liked it.', after: '“Every single time,” she says, almost smiling.', need: 9 },
    { say: 'On Monday he made his daughter laugh so hard she cried. I was there.', back: 'You saw him make her laugh.', after: '“I did,” she says. “I’m glad I did.”', need: 11 },
    { say: 'I was two doors down when the alarm went. Two doors.', back: 'Two doors away.', after: 'She looks at the floor. “Two doors.”', need: 13 },
    { say: 'Everyone keeps saying there was nothing more anyone could have done.', back: 'Everyone keeps saying it.', after: '“They mean well,” she says. “It doesn’t help yet.”', need: 13 },
    { say: 'I don’t think I’m allowed to be this sad about a patient.', back: 'This sad, about him.', after: 'Her eyes fill. She lets them.', need: 15 },
    { say: 'Thank you for just sitting here. I needed that more than I knew.', back: 'I’m glad I was here.', after: 'She takes a long breath, in and out.', need: 12 }
  ],
  urges: [
    { id: 'sorry', label: 'Say I’m sorry', did: 'You said, “I’m so sorry. That’s so hard.”', resp: '“It’s part of the job.” She picks up the cold coffee.', kind: 'back' },
    { id: 'okay', label: 'Say you did all you could', did: 'You said, “You did everything you could.”', resp: '“Yeah.” She looks at the door.', kind: 'back' },
    { id: 'tissue', label: 'Hand a tissue', did: 'You handed her a tissue.', resp: '“I can’t cry, I have to go back out there.” She hands it back.', kind: 'back' },
    { id: 'ask', label: 'Ask what happened', did: 'You asked what happened.', resp: 'She gives you the clinical summary, fast and flat.', kind: 'back' },
    { id: 'time', label: 'Check the time', did: 'You glanced at the clock.', resp: '“Right, I should get back.” She half stands, then sits again.', kind: 'odd' },
    { id: 'help', label: 'Offer to get coffee', did: 'You offered to get her a fresh coffee.', resp: '“Oh, you don’t have to. I’m fine. How are you doing?”', kind: 'care' },
    { id: 'mine', label: 'Share a loss of my own', did: 'You told her about a patient you lost once.', resp: 'She asks about yours, kindly. She’s looking after you now.', kind: 'care' },
    { id: 'line', label: 'Mention the staff helpline', did: 'You mentioned the staff support line.', resp: '“I know about the helpline.” She tucks her badge into her pocket.', kind: 'back' }
  ],
  nod: ['She nods back.', 'She breathes out.', 'She glances at you, then down.'],
  thoughts: ['Her coffee has gone cold.', 'Let her set the pace.', 'The clock keeps going.', 'No need to fix this.', 'Feel your feet on the floor.', 'She doesn’t need an answer.', 'Ten minutes is enough.', 'You can stay.'],
  quiet: ['She sits with it.', 'The fridge hums. She doesn’t fill the quiet.', 'She turns the cup in her hands.']
}];

/* ---------- 0.3: the practice at the door. Before going in, the player can stop at the door: one slow breath, one urge, and
   someone who opens the door and speaks, so each button is tried once before the visit ---------- */
const DOORS = {
  shiva: { who: 'Ruth', role: 'Miriam’s cousin', say: 'Come in. She’s in the front room, on the low stool.', back: 'On the low stool.',
    nod: 'Ruth nods back, and holds the door for you.', after: '“That’s right,” Ruth says, and holds the door for you.',
    quiet: 'Ruth holds the door, and lets you go in at your own pace.' },
  staff: { who: 'Sam', role: 'the charge nurse', say: 'Jo’s in the staff room. She’s got about ten minutes.', back: 'About ten minutes.',
    nod: 'Sam nods back, and holds the door for you.', after: '“Ten, if her pager’s kind,” Sam says, and holds the door.',
    quiet: 'Sam holds the door, and lets you go in at your own pace.' }
};
const PRACTICE = { id: 'plan', label: 'Plan what to say', did: 'You go over what you might say to her.' };
const DOOR_THOUGHTS = ['Your feet are on the floor.', 'You don’t have to know what to say.', 'You can just be there.'];
const TEACH = {
  breathe: 'First, take a slow breath. Press and hold anywhere, and let go when the ring is full.',
  breathed: 'The small clouds were your quiet thoughts. After a breath, urges come slower.',
  urge: 'An urge rises from you, like this one. Tap it to act on it, or let it fade.',
  acted: 'Acting on an urge is never wrong. Inside, watch what she does next.',
  passed: 'You let it pass. An urge you leave alone fades by itself.',
  door: 'Their words come in a bubble that points to them. Reply, or wait: silence is a reply too.',
  done: 'That’s all: breathe, notice urges, and reply. Leave, at the top, ends the visit.',
  doneAlone: 'That’s all: breathe, notice urges, and reply. Now choose where to sit.'
};

const g = cv.getContext('2d');
const FONT = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
/* sound starts off (the brief): only a soft tone while breathing, if the player turns sound on */
if (store.get('sound') == null) { soundOn = false; store.set('sound', '0'); }

/* ---------- state ---------- */
const G = { state: 'menu', scene: 0 };
let V = { x: 0, y: 0, w: 390, h: 700, mode: 'keys' };
const st = $('st'), chipsEl = $('chips'), repliesEl = $('replies'), reflectB = $('reflectB'), breatheB = $('breatheB'), leaveB = $('leaveB'),
  tutEl = $('tut'), tutB = $('tutB');
const playing = () => G.state === 'sit' || G.state === 'door';

function newRun(i) {
  const S = SCENES[i];
  return {
    S, t: 0, still: 0, open: 0.2, line: 0, wait: null, nextUrge: 3, urges: [], uid: 0, used: new Set(),
    breath: 0, holding: false, calm: 0, kind: 0, odd: false, care: 0, flinch: 0, ends: '', log: [],
    longest: 0, curRun: 0, need: 1, breaths: 0, acted: 0, passed: 0,
    // 0.2: how the two figures move. presence fades when an urge is acted on; nods, looks and tears run on timers
    presence: 1, nodYou: 0, nodThem: 0, nodThemIn: 0, look: 0, tears: 0, away: 0, fidget: rnd(5, 9), fidgetT: 0,
    thoughts: [], nextThought: 0, thoughtIx: Math.floor(rnd(0, 8)),
    // 0.3: the words in bubbles (hers, yours, and the practice's own guide), and the practice at the door
    her: null, you: null, guide: null, door: null, doorOpen: 0, doorOpening: false
  };
}
let R = newRun(0);
const log = (k, text) => R.log.push({ t: R.t, k, text });

/* ---------- 0.3: words go in bubbles. Hers point to her and carry her name; yours point to you. Every one is also read out ---------- */
function herSays(text, secs, delay, who, body) { R.her = { text, t: secs, d: delay || 0, who: who || R.S.who, body: !!body }; if (!delay && body) bodyFrom(text); }
function youSay(text, secs) { R.you = { text, t: secs }; }
// "You said, “…”" shows only the words in your bubble; anything else you do shows as what you did
const spoken = did => { const m = did.match(/^You said, (“.*”)\.?$/); return m ? m[1] : did; };
/* 0.2: the figure does what the words say: nods, looks at you, cries, looks away */
const NOD = 1.4;
function bodyFrom(text) {
  const t = text.replace(/^You [^.”]*(“[^”]*”)?\.?\s*/, '');   // only what she does, not what you did
  if (/\bnods?\b/i.test(t)) R.nodThemIn = 0.5;
  if (/looks at you|glances at you|looks back/i.test(t)) R.look = 3;
  if (/eyes fill|lets them/i.test(t)) R.tears = CONFIG.TEARS;
}

/* ---------- where things go: the two people, the bubbles above their heads, and the space for urges and replies ---------- */
const low = () => V.h < 420 || V.mode === 'float';
const floorRoom = () => (low() ? 72 : 110);
const groundY = () => V.y + V.h - floorRoom();
const figScale = () => Math.max(0.6, Math.min(1.5, V.w / 360, (V.h * 0.45) / 200));
const figCX = () => V.x + V.w * (low() ? 0.68 : 0.5);   // wide, low screens put the people right of centre and the urges on the left
const SLOT = 58;   // the height of one quiet thought's place above your head
function lay() {   // in the play area's own pixels
  const s = figScale(), ground = groundY() - V.y, cx = figCX() - V.x, door = G.state === 'door', wide = low();
  const youX = cx - (door ? 50 : 70) * s, themX = cx + (door ? 100 : 70) * s;
  const headY = ground - (door ? 178 : 128) * s, youHeadX = youX + (door ? 4 : 14) * s;
  const slots = Math.max(1, Math.min(3, Math.floor((headY - 38) / SLOT)));
  const urge = wide ? { x0: 8, x1: Math.max(150, V.w * 0.4), y0: 8, y1: ground - 6 }
    : { x0: 8, x1: V.w - 8, y0: 8, y1: Math.max(120, headY - 30 - slots * SLOT - 6) };
  const you = [wide ? urge.x1 + 8 : 8, cx - 6], her = [cx + 6, V.w - 8];
  return { s, ground, cx, youX, themX, headY, youHeadX, urge, you, her, wide, slots, door };
}

/* ---------- urges ---------- */
const chipW = label => { g.font = '700 16px ' + FONT; return Math.ceil(g.measureText(label).width) + 34; };
function spawnUrge(practice) {
  let u = practice;
  if (!u) {
    const free = R.S.urges.filter(x => !R.urges.some(c => c.u === x));
    if (!free.length) return;
    // urges not yet seen come first, so a short visit still meets most of them
    const fresh = free.filter(x => !R.used.has(x.id)), pool = fresh.length ? fresh : free;
    u = pool[Math.floor(rnd(0, pool.length))];
    R.used.add(u.id);
  }
  const lanes = [0, 1, 2].filter(i => !R.urges.some(c => c.lane === i)), lane = practice ? 1 : lanes[Math.floor(rnd(0, lanes.length))];
  if (lane === undefined) return;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'chip'; b.textContent = u.label; b.dataset.id = ++R.uid;
  chipsEl.appendChild(b);
  R.urges.push({ u, lane, age: 0, el: b, id: R.uid, ph: rnd(0, 6), w: chipW(u.label), life: practice ? CONFIG.PRACTICE_LIFE : CONFIG.URGE_LIFE,
    practice: !!practice, k: 1, o: 1, px: 0, py: 0, h: 44 });
  placeUrges();
}
function dropUrge(c) { c.el.remove(); R.urges = R.urges.filter(o => o !== c); }
function actOn(c) {
  if (G.state === 'door') { if (c.practice) practiceActed(c); return; }
  if (G.state !== 'sit' || R.wait) return;
  const u = c.u; dropUrge(c);
  R.acted++; log('urge', u.did + ' ' + u.resp);
  R.still = 0; R.curRun = 0; R.open = Math.max(0, R.open - CONFIG.PULL_BACK); R.flinch = 1;
  R.presence = Math.max(0.3, R.presence - CONFIG.FADE);
  if (u.kind === 'back') R.away = 4;
  if (u.kind === 'care') R.care = 7;
  if (u.kind === 'odd') R.odd = true;
  youSay(spoken(u.did), 6); herSays(u.resp, 9, 0.9, null, true);
  say(u.did + ' ' + u.resp);
  R.nextUrge = Math.max(R.nextUrge, 3);
}
chipsEl.addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  const c = R.urges.find(o => o.id === +b.dataset.id); if (c) actOn(c);
});
function tickUrges(dt) {
  for (const c of R.urges.slice()) {
    c.age += dt * (R.calm > 0 ? 0.8 : 1);
    if (c.age >= c.life) {
      dropUrge(c);
      if (c.practice) practicePassed(); else { R.passed++; log('pass', 'You let “' + c.u.label + '” pass.'); }
      continue;
    }
    const grow = Math.min(1, c.age / 3), fade = c.age > c.life - 2.5 ? (c.life - c.age) / 2.5 : 1;
    c.k = (0.85 + 0.15 * grow) * (R.calm > 0 ? 0.85 : 1);
    c.o = Math.max(0.15, fade * Math.min(1, 0.45 + grow));
  }
  placeUrges();
}
/* 0.3: urges rise in three rows in the space above (or, on wide low screens, beside) you, and dots lead from each one back to you */
function placeUrges() {
  if (!R.urges.length) return;
  const L = lay(), u = L.urge, rw = u.x1 - u.x0, rowH = (u.y1 - u.y0) / 3, xs = L.wide ? [0.5, 0.5, 0.5] : [0.34, 0.66, 0.42];
  for (const c of R.urges) {
    const w = Math.min(c.w, rw), lines = c.w > rw ? Math.ceil((c.w - 34) / (rw - 34)) : 1;
    c.h = 20 + lines * 20;
    const drift = reduce ? 0 : (c.age / c.life - 0.5) * rowH * 0.45, sway = reduce ? 0 : Math.sin(c.age * 0.7 + c.ph) * 6;
    c.px = Math.max(u.x0 + w / 2, Math.min(u.x1 - w / 2, u.x0 + xs[c.lane] * rw + sway));
    c.py = Math.max(u.y0 + c.h / 2, u.y0 + (c.lane + 0.5) * rowH - drift);
    const el = c.el.style;
    el.left = c.px.toFixed(1) + 'px'; el.top = c.py.toFixed(1) + 'px'; el.width = w + 'px';
    el.setProperty('--s', c.k.toFixed(3)); el.setProperty('--o', c.o.toFixed(3));
  }
}

/* ---------- the person speaks first, and the player's one reply ---------- */
function showReplies(back) {
  reflectB.textContent = '“' + back + '”'; reflectB.setAttribute('aria-label', 'Say back: ' + back);
  repliesEl.hidden = false; place();
}
function nextLine() {
  const L = R.S.lines[R.line];
  log('line', L.say); herSays('“' + L.say + '”', 1e9); R.you = null; say(R.S.who + ': ' + L.say);
  R.wait = { t: 0 }; R.odd = false;
  for (const c of R.urges.slice()) dropUrge(c);
  showReplies(L.back);
}
function reply(kind) {
  if (!R.wait || !playing()) return;
  if (G.state === 'door') return practiceReply(kind);
  const L = R.S.lines[R.line], pick = a => a[R.line % a.length];
  repliesEl.hidden = true; R.wait = null;
  if (kind === 'nod') { const r = pick(R.S.nod); R.nodYou = NOD; log('reply', 'You nodded. ' + r); youSay('You nod.', 3); herSays(r, 7, 0.9, null, true); say('You nod. ' + r); R.need = 1; }
  else if (kind === 'reflect') { log('reply', 'You said, “' + L.back + '” ' + L.after); youSay('“' + L.back + '”', 5); herSays(L.after, 8, 1, null, true); say('You say, “' + L.back + '” ' + L.after); R.need = 0.85; R.open = Math.min(1, R.open + 0.1); }
  else { const r = pick(R.S.quiet); log('reply', 'You stayed silent. ' + r); youSay('You stay quiet.', 3); herSays(r, 7, 1.2, null, true); say('You stay quiet. ' + r); R.need = 0.95; }
  R.open = Math.min(1, R.open + 0.08); R.presence = Math.min(1, R.presence + 0.1); R.still = 0; R.line++; R.nextUrge = 3;
  if (R.line >= R.S.lines.length) finish('done');
}
repliesEl.addEventListener('click', e => { const b = e.target.closest('[data-r]'); if (b) reply(b.dataset.r); });

/* ---------- Hold to Breathe ---------- */
function breatheDown() {
  if (!playing() || R.holding) return;
  R.holding = true; R.breath = 0; R.nextThought = 0.6; breatheB.classList.add('on'); breatheB.textContent = 'Breathing in…';
  if (soundOn) { A.init(); A.tone(196, 220, CONFIG.BREATH, 'sine', 0.05); }
}
function breatheUp() {
  if (!R.holding) return;
  R.holding = false; breatheB.classList.remove('on'); breatheB.textContent = 'Hold to Breathe';
  if (!playing()) return;
  if (R.breath >= 0.75) {
    R.breaths++; R.calm = CONFIG.CALM; R.kind = CONFIG.KIND; R.odd = false;
    if (G.state === 'door') practiceBreathed(); else { log('breath', 'You took a slow breath.'); say('And breathe out. The urges slow down for a while.'); }
    if (soundOn) A.tone(220, 165, 2.5, 'sine', 0.04);
  }
  R.breath = 0;
}
breatheB.addEventListener('pointerdown', e => { e.preventDefault(); try { breatheB.setPointerCapture(e.pointerId); } catch (_) {} breatheDown(); });
breatheB.addEventListener('pointerup', breatheUp);
/* 0.2: as the brief planned, pressing and holding anywhere in the room breathes too */
cv.addEventListener('pointerdown', e => { if (!playing() || paused || panelName) return; try { cv.setPointerCapture(e.pointerId); } catch (_) {} breatheDown(); });
cv.addEventListener('pointerup', breatheUp);
cv.addEventListener('pointercancel', breatheUp);
breatheB.addEventListener('pointercancel', breatheUp);
breatheB.addEventListener('lostpointercapture', breatheUp);
breatheB.addEventListener('contextmenu', e => e.preventDefault());
breatheB.addEventListener('keydown', e => { if ((e.key === 'Enter') && !e.repeat) { e.preventDefault(); breatheDown(); } });
breatheB.addEventListener('keyup', e => { if (e.key === 'Enter') breatheUp(); });
breatheB.addEventListener('click', e => e.preventDefault());
leaveB.addEventListener('click', () => { if (G.state === 'sit') finish('leave'); else if (G.state === 'door') { if (R.door.alone) toPick(); else sitDown(); } });
tutB.addEventListener('click', () => { const f = R.door && R.door.next; if (f) { R.door.next = null; tutEl.hidden = true; f(); } });

/* ---------- 0.3: the practice at the door, one step at a time ---------- */
function teach(k, label, then) {
  R.guide = TEACH[k]; say(TEACH[k]);
  if (label) { tutB.textContent = label; R.door.next = then; tutEl.hidden = false; place(); } else tutEl.hidden = true;
}
const later = (t, f) => { R.door.later = { t, f }; };
function goDoor(alone) {
  R = newRun(G.scene); G.state = 'door'; R.door = { step: 'breathe', next: null, later: null, alone: !!alone };
  clearStage(); showPanel(null); st.hidden = false; leaveB.textContent = 'Skip'; leaveB.classList.remove('hide');
  teach('breathe'); wakeOn(); place();
}
function practiceBreathed() {
  if (R.door.step !== 'breathe') return;
  R.door.step = 'breathed'; R.guide = null; say('And breathe out.');
  later(0.8, () => teach('breathed', 'Next', practiceUrge));
}
function practiceUrge() { R.door.step = 'urge'; teach('urge'); spawnUrge(PRACTICE); }
function practiceActed(c) {
  if (R.door.step !== 'urge') return;
  dropUrge(c); R.door.step = 'urged'; R.guide = null; youSay(PRACTICE.did, 3); say(PRACTICE.did);
  later(3.2, () => teach('acted', 'Next', practiceDoor));
}
function practicePassed() { if (R.door.step !== 'urge') return; R.door.step = 'urged'; teach('passed', 'Next', practiceDoor); }
function practiceDoor() {
  const D = DOORS[R.S.id];
  R.door.step = 'door'; R.guide = null; R.doorOpening = true;
  later(1.4, () => { herSays('“' + D.say + '”', 1e9, 0, D.who + ', ' + D.role); say(D.who + ': ' + D.say); teach('door'); R.wait = { t: 0 }; showReplies(D.back); });
}
function practiceReply(kind) {
  const D = DOORS[R.S.id];
  repliesEl.hidden = true; R.wait = null; R.guide = null; R.door.step = 'replied';
  const who = D.who + ', ' + D.role;
  if (kind === 'nod') { R.nodYou = NOD; youSay('You nod.', 2.5); herSays(D.nod, 7, 0.9, who); say('You nod. ' + D.nod); }
  else if (kind === 'reflect') { youSay('“' + D.back + '”', 3); herSays(D.after, 7, 1, who); say('You say, “' + D.back + '” ' + D.after); }
  else { youSay('You stay quiet.', 2.5); herSays(D.quiet, 7, 1, who); say('You stay quiet. ' + D.quiet); }
  later(3.4, () => { store.set('taught', '1'); if (R.door.alone) teach('doneAlone', 'Choose Where to Sit', toPick); else teach('done', 'Go In and Sit Down', sitDown); });
}
function doorTick(dt) {
  if (R.doorOpening) R.doorOpen = Math.min(1, R.doorOpen + dt / 1.2);
  const L = R.door.later;
  if (L) { L.t -= dt; if (L.t <= 0 && !R.thoughts.length && !R.holding) { R.door.later = null; L.f(); } }
  if (R.wait) { R.wait.t += dt; if (R.wait.t >= CONFIG.REPLY_WAIT) reply('silent'); }
}

/* ---------- keep the screen awake while sitting, where the browser allows it ---------- */
let wake = null;
async function wakeOn() { try { if (navigator.wakeLock && !wake) { wake = await navigator.wakeLock.request('screen'); wake.addEventListener('release', () => { wake = null; }); } } catch (e) { wake = null; } }
function wakeOff() { try { if (wake) wake.release(); } catch (e) {} wake = null; }

/* ---------- start, sit, finish ---------- */
function clearStage() { for (const c of R.urges.slice()) dropUrge(c); chipsEl.textContent = ''; repliesEl.hidden = true; tutEl.hidden = true; }
function begin(i) {
  G.scene = i; R = newRun(i); G.state = 'intro';
  clearStage();
  showPanel('intro');
}
function sitDown() {
  if (G.state === 'door') { store.set('taught', '1'); clearStage(); R = newRun(G.scene); }
  G.state = 'sit'; showPanel(null); st.hidden = false; leaveB.textContent = 'Leave'; leaveB.classList.remove('hide');
  say('You sit down beside ' + R.S.who + '. Stay as long as you like. Hold to Breathe, or Space, for a slow breath.');
  wakeOn(); place();
}
function finish(why) {
  R.ends = why; G.state = 'end'; breatheUp();
  clearStage(); st.hidden = true; leaveB.classList.add('hide'); wakeOff();
  log('end', why === 'done' ? R.S.doneText : why === 'cap' ? R.S.capText : R.S.leaveText);
  showPanel('end');
}
function toPick() { hideStage(); G.state = 'pick'; showPanel('pick'); }
function hideStage() { st.hidden = true; leaveB.classList.add('hide'); leaveB.textContent = 'Leave'; clearStage(); wakeOff(); }

/* ---------- each frame ---------- */
function update(dt) {
  if (!playing()) return;
  R.t += dt;
  R.flinch = Math.max(0, R.flinch - dt * 0.6); R.care = Math.max(0, R.care - dt); R.calm = Math.max(0, R.calm - dt); R.kind = Math.max(0, R.kind - dt);
  // 0.3: the bubbles: a reply waits a moment before it shows, and each one goes after a while
  for (const k of ['her', 'you']) {
    const b = R[k]; if (!b) continue;
    if (b.d > 0) { b.d -= dt; if (b.d <= 0 && b.body) bodyFrom(b.text); continue; }
    b.t -= dt; if (b.t <= 0) R[k] = null;
  }
  if (R.holding) R.breath = Math.min(1, R.breath + dt / CONFIG.BREATH), breatheB.textContent = R.breath >= 1 ? 'Now let go' : 'Breathing in…';
  // 0.2: nods, looks, tears and turning away run down; she comes back as the quiet returns
  R.nodYou = Math.max(0, R.nodYou - dt); R.nodThem = Math.max(0, R.nodThem - dt); R.look = Math.max(0, R.look - dt);
  R.tears = Math.max(0, R.tears - dt); R.away = Math.max(0, R.away - dt);
  if (R.nodThemIn > 0) { R.nodThemIn -= dt; if (R.nodThemIn <= 0) { R.nodThemIn = 0; R.nodThem = NOD; } }
  if (!R.wait && R.flinch < 0.5) R.presence = Math.min(1, R.presence + dt * CONFIG.FADE_BACK * (R.kind > 0 ? 1.8 : 1));
  R.fidget -= dt; if (R.fidget <= 0) { R.fidgetT = 2.4; R.fidget = rnd(7, 12); }
  R.fidgetT = Math.max(0, R.fidgetT - dt);
  // quiet thoughts rise around you while you hold a breath: things you notice, not things to do
  if (R.holding) {
    R.nextThought -= dt;
    if (R.nextThought <= 0 && R.thoughts.length < lay().slots) {
      const list = G.state === 'door' ? DOOR_THOUGHTS : R.S.thoughts, text = list[R.thoughtIx++ % list.length];
      const slot = [0, 1, 2].find(i => !R.thoughts.some(th => th.slot === i));
      R.thoughts.push({ text, age: 0, slot }); R.you = null;
      if (R.thoughts.length === 1) say(text);
      R.nextThought = CONFIG.THOUGHT_EVERY;
    }
  }
  for (const th of R.thoughts) th.age += dt;
  R.thoughts = R.thoughts.filter(th => th.age < CONFIG.THOUGHT_LIFE);
  if (G.state === 'door') { doorTick(dt); tickUrges(dt); return; }
  if (R.wait) {
    R.wait.t += dt;
    if (R.wait.t >= CONFIG.REPLY_WAIT) reply('silent');
  } else {
    // unbroken stillness: slower after checking the time (an awkward silence), faster after a breath (a compassionate one)
    const rate = R.odd ? 0.6 : R.kind > 0 ? 1.35 : 1;
    R.still += dt * rate; R.curRun += dt; R.longest = Math.max(R.longest, R.curRun);
    R.open = Math.min(1, R.open + dt * 0.006);
    const L = R.S.lines[R.line];
    if (L && R.still >= L.need * R.need && R.care <= 0) nextLine();
    // urges
    R.nextUrge -= dt * (R.calm > 0 ? 0.55 : 1);
    if (!R.wait && R.nextUrge <= 0 && R.urges.length < CONFIG.MAX_URGES) { spawnUrge(); R.nextUrge = rnd(CONFIG.URGE_EVERY[0], CONFIG.URGE_EVERY[1]); }
  }
  tickUrges(dt);
  if (G.state === 'sit' && R.t >= R.S.cap) finish('cap');
}

/* ---------- drawing: two simple figures beside each other, seen from the side ---------- */
const PAL = {
  light: { wall: '#efe9df', floor: '#e2d8c8', you: '#6b7a99', them: '#9a7b8f', other: '#8c937a', skin: '#d9b99b', seat: '#b49a7a', line: 'rgba(43,42,51,.25)', ring: 'rgba(75,91,124,.35)', win: '#dfe7ee',
    panel: '#fbf8f3', ink: '#2b2a33', muted: '#615d6b', youInk: '#55657f', themInk: '#8a5f7b', otherInk: '#6d7457', inside: '#d6cbb8' },
  dark: { wall: '#1d1f27', floor: '#262833', you: '#8896b8', them: '#b493a8', other: '#a3ab8a', skin: '#c9a88b', seat: '#5d5147', line: 'rgba(236,235,242,.18)', ring: 'rgba(170,184,220,.35)', win: '#2c3242',
    panel: '#262833', ink: '#ecebf2', muted: '#b6b3c4', youInk: '#9fb0d4', themInk: '#d3a4c2', otherInk: '#b8c09a', inside: '#34302c' }
};
function hair(head, dir, s, col, away) {
  // hair over the back and top of the head, mirrored for the way the figure faces; turned away, the hair covers the face
  g.save(); g.translate(head[0], head[1]); g.scale(away ? -dir : dir, 1);
  g.fillStyle = col; g.beginPath(); g.arc(0, 0, 16 * s, -Math.PI * 0.28, Math.PI * 0.62, true); g.closePath(); g.fill(); g.restore();
}
function figure(x, ground, dir, s, col, pose) {
  const P = dark ? PAL.dark : PAL.light, seatY = ground - 46 * s;
  const lean = pose.lean || 0, down = pose.down || 0, nod = pose.nod || 0, rise = pose.rise || 0;
  const hip = [x, seatY], sh = [x + dir * (6 + lean * 16) * s, seatY - 58 * s + Math.abs(lean) * 6 * s - rise * 2 * s];
  const head = [sh[0] + dir * (8 + down * 6 + nod * 4) * s, sh[1] - (22 - down * 10 - nod * 7) * s];
  g.lineCap = 'round'; g.lineJoin = 'round';
  // legs
  g.strokeStyle = col; g.lineWidth = 16 * s;
  g.beginPath(); g.moveTo(hip[0], hip[1]); g.lineTo(x + dir * 40 * s, seatY); g.lineTo(x + dir * 42 * s, ground - 4 * s); g.stroke();
  // body
  g.lineWidth = 28 * s; g.beginPath(); g.moveTo(hip[0], hip[1] - 4 * s); g.quadraticCurveTo(x - dir * 4 * s, (hip[1] + sh[1]) / 2, sh[0], sh[1]); g.stroke();
  // arm: on the lap, or reaching out
  const reach = pose.reach || 0;
  g.strokeStyle = P.skin; g.lineWidth = 9 * s;
  g.beginPath(); g.moveTo(sh[0], sh[1] + 6 * s);
  g.lineTo(sh[0] + dir * (10 + reach * 18) * s, sh[1] + (30 - reach * 14) * s);
  g.lineTo(x + dir * (30 + reach * 22) * s, seatY - (6 + reach * 18) * s); g.stroke();
  // head
  g.fillStyle = P.skin; g.beginPath(); g.arc(head[0], head[1], 15 * s, 0, Math.PI * 2); g.fill();
  hair(head, dir, s, col, pose.away);
  // tears: drops that run down the cheek and fall (one still drop with reduced motion)
  if (pose.tears && !pose.away) {
    const eye = [head[0] + dir * 8 * s, head[1] - 1 * s], now = performance.now() / 1000;
    g.fillStyle = dark ? 'rgba(170,200,240,.9)' : 'rgba(70,120,190,.8)';
    for (let i = 0; i < 2; i++) {
      const k = reduce ? 0.35 + i * 0.3 : ((now * 0.55 + i * 0.5) % 1), yy = eye[1] + 3 * s + k * 20 * s;
      g.globalAlpha *= reduce ? 1 : Math.min(1, (1 - k) * 2.5);
      g.beginPath(); g.ellipse(eye[0] + dir * i * 2 * s, yy, 1.8 * s, 2.8 * s, 0, 0, Math.PI * 2); g.fill();
      g.globalAlpha = pose.alpha || 1;
    }
  }
  return { sh, head };
}
/* 0.3: a standing figure, for the practice at the door */
function standing(x, ground, dir, s, col, pose) {
  const P = dark ? PAL.dark : PAL.light, nod = pose.nod || 0, rise = pose.rise || 0, hipY = ground - 92 * s;
  const sh = [x + dir * 4 * s, ground - 152 * s - rise * 2 * s], head = [sh[0] + dir * (6 + nod * 4) * s, sh[1] - (22 - nod * 7) * s];
  g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = col; g.lineWidth = 15 * s;
  g.beginPath(); g.moveTo(x - 5 * s, hipY); g.lineTo(x - 7 * s, ground - 4 * s); g.moveTo(x + 7 * s, hipY); g.lineTo(x + dir * 12 * s, ground - 4 * s); g.stroke();
  g.lineWidth = 28 * s; g.beginPath(); g.moveTo(x, hipY); g.lineTo(sh[0], sh[1]); g.stroke();
  g.strokeStyle = P.skin; g.lineWidth = 9 * s; g.beginPath(); g.moveTo(sh[0], sh[1] + 6 * s); g.lineTo(sh[0] + dir * 6 * s, sh[1] + 34 * s); g.lineTo(x + dir * 10 * s, hipY + 4 * s); g.stroke();
  g.fillStyle = P.skin; g.beginPath(); g.arc(head[0], head[1], 15 * s, 0, Math.PI * 2); g.fill();
  hair(head, dir, s, col, false);
  return { sh, head };
}
function seat(x, ground, dir, s, kind) {
  const P = dark ? PAL.dark : PAL.light, seatY = ground - 46 * s + 10 * s;
  g.fillStyle = P.seat; g.strokeStyle = P.seat; g.lineWidth = 6 * s; g.lineCap = 'round';
  if (kind === 'stool') { g.fillRect(x - 22 * s, seatY, 52 * s, 8 * s); g.beginPath(); g.moveTo(x - 16 * s, seatY + 8 * s); g.lineTo(x - 18 * s, ground); g.moveTo(x + 24 * s, seatY + 8 * s); g.lineTo(x + 26 * s, ground); g.stroke(); }
  else { g.fillRect(x - 24 * s - (dir > 0 ? 0 : 8 * s), seatY, 56 * s, 8 * s); g.beginPath(); g.moveTo(x - dir * 22 * s, seatY); g.lineTo(x - dir * 24 * s, seatY - 56 * s); g.moveTo(x - dir * 20 * s, seatY + 8 * s); g.lineTo(x - dir * 20 * s, ground); g.moveTo(x + dir * 26 * s, seatY + 8 * s); g.lineTo(x + dir * 26 * s, ground); g.stroke(); }
}

/* ---------- 0.3: bubbles. Words inside “quotes” are said aloud and stand upright; the rest is what someone does, in italics ---------- */
function wrapWords(text, maxW, size, mode) {
  const toks = [];
  for (const part of text.split(/(“[^”]*”)/)) {
    if (!part) continue;
    const it = mode === 'thought' || (mode === 'rich' && !part.startsWith('“'));
    for (const w of part.split(/\s+/)) if (w) toks.push({ w, it });
  }
  const font = it => (it ? 'italic 400 ' : '400 ') + size + 'px ' + FONT;
  const lines = []; let cur = [], x = 0, widest = 0;
  for (const t of toks) {
    g.font = font(t.it); const tw = g.measureText(t.w).width, sp = cur.length ? g.measureText(' ').width : 0;
    if (cur.length && x + sp + tw > maxW) { lines.push(cur); widest = Math.max(widest, x); cur = []; x = 0; }
    t.x = x + (cur.length ? sp : 0); x = t.x + tw; cur.push(t);
  }
  if (cur.length) { lines.push(cur); widest = Math.max(widest, x); }
  return { lines, widest, font };
}
const rr = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
function bubble(o) {
  const P = dark ? PAL.dark : PAL.light, size = o.size, lh = Math.round(size * 1.3), pad = 11;
  const maxW = Math.max(80, Math.min(o.region[1] - o.region[0], o.max) - pad * 2);
  const { lines, widest, font } = wrapWords(o.text, maxW, size, o.mode);
  let nameW = 0; if (o.who) { g.font = '700 13px ' + FONT; nameW = g.measureText(o.who).width; }
  const bw = Math.min(maxW, Math.max(widest, nameW)) + pad * 2, bh = lines.length * lh + pad * 2 + (o.who ? 18 : 0) - 3;
  const x = Math.max(o.region[0], Math.min(o.region[1] - bw, o.ax - bw / 2));
  let bottom = o.bottom != null ? o.bottom : o.ay - 13, top = bottom - bh;
  if (top < o.minTop) { top = o.minTop; bottom = top + bh; }
  g.save(); g.globalAlpha = o.alpha == null ? 1 : o.alpha;
  g.fillStyle = P.panel; g.strokeStyle = o.col; g.lineWidth = 2.5;
  if (o.kind === 'speech') {
    // a tail from the bubble to the speaker's head
    const tx = Math.max(x + 16, Math.min(x + bw - 16, o.ax));
    rr(x, top, bw, bh, 14); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(tx - 8, bottom - 1.5); g.lineTo(o.ax, Math.max(bottom + 6, o.ay)); g.lineTo(tx + 8, bottom - 1.5); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(tx - 8, bottom); g.lineTo(o.ax, Math.max(bottom + 6, o.ay)); g.lineTo(tx + 8, bottom); g.stroke();
  } else {
    // a thought: a soft cloud with small circles that lead down to the thinker's head
    if (o.trail) {
      const tx = Math.max(x + 14, Math.min(x + bw - 14, o.ax)), steps = [[0.3, 5], [0.62, 3.5]];
      for (const [k, r] of steps) { g.beginPath(); g.arc(tx + (o.ax - tx) * k, bottom + (o.ay - bottom) * k, r, 0, Math.PI * 2); g.fill(); g.stroke(); }
    }
    g.setLineDash([2, 4]); rr(x, top, bw, bh, 20); g.fill(); g.stroke(); g.setLineDash([]);
  }
  let y = top + pad;
  if (o.who) { g.font = '700 13px ' + FONT; g.fillStyle = o.col; g.textBaseline = 'top'; g.fillText(o.who, x + pad, y + 1); y += 18; }
  g.textBaseline = 'top';
  for (const line of lines) {
    for (const t of line) { g.font = font(t.it); g.fillStyle = t.it && o.mode !== 'thought' ? P.muted : P.ink; g.fillText(t.w, x + pad + t.x, y + (lh - size) / 2); }
    y += lh;
  }
  g.textBaseline = 'alphabetic'; g.restore();
  return { x, top, w: bw, h: bh };
}
/* dots that lead from an urge or the replies back to your head, the way a thought bubble does */
function trail(x0, y0, x1, y1, alpha, col) {
  const d = Math.hypot(x1 - x0, y1 - y0), n = Math.max(3, Math.min(10, Math.round(d / 26)));
  g.save(); g.fillStyle = col; g.globalAlpha = alpha;
  for (let i = 1; i < n; i++) { const k = i / n; g.beginPath(); g.arc(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k, 4.2 - 2.6 * k, 0, Math.PI * 2); g.fill(); }
  g.restore();
}

function draw() {
  const P = dark ? PAL.dark : PAL.light;
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  g.fillStyle = P.wall; g.fillRect(0, 0, W, H);
  const S = (G.state === 'menu' ? SCENES[0] : R.S), s = figScale();
  const ground = groundY(), ox = V.x, oy = V.y, door = G.state === 'door';
  g.fillStyle = P.floor; g.fillRect(0, ground, W, H - ground);
  g.strokeStyle = P.line; g.lineWidth = 1; g.beginPath(); g.moveTo(0, ground + 0.5); g.lineTo(W, ground + 0.5); g.stroke();
  const cx = figCX(), sitting = G.state === 'sit', now = performance.now() / 1000;
  const nodK = left => left > 0 ? Math.abs(Math.sin((1 - left / NOD) * Math.PI * 2)) : 0;
  const idle = reduce ? 0 : Math.sin(now * Math.PI * 2 / 4.5) * 0.5 + 0.5;
  let youH, herH = null;
  if (door) {
    // 0.3: the hallway outside the room: a closed door that opens when someone comes to it
    const k = R.doorOpen, dx = cx + 62 * s, dw = 84 * s, dh = 196 * s, top = ground - dh;
    g.fillStyle = P.inside; g.fillRect(dx, top, dw, dh);
    let other = null;
    if (k > 0.05) { g.globalAlpha = Math.min(1, k * 1.5); other = standing(dx + dw * 0.48, ground, -1, s * 0.96, P.other, { rise: idle }); g.globalAlpha = 1; }
    g.fillStyle = P.seat; g.fillRect(dx + dw * 0.82 * k, top, dw * (1 - 0.82 * k), dh);
    g.fillStyle = P.line; g.beginPath(); g.arc(dx + dw * 0.82 * k + 12 * s * (1 - k) + 6 * s, ground - 96 * s, 4 * s, 0, Math.PI * 2); g.fill();
    g.strokeStyle = P.line; g.lineWidth = 5 * s; g.strokeRect(dx - 2 * s, top - 2 * s, dw + 4 * s, dh + 4 * s);
    youH = standing(cx - 50 * s, ground, 1, s, P.you, { nod: nodK(R.nodYou), rise: R.holding ? R.breath * 1.5 : Math.max(0, idle - 0.2) });
    if (other && k > 0.9) herH = { head: other.head, col: P.otherInk };
  } else {
    // the room: a window with a candle for the shiva house, a clock and a table with the cup for the staff room
    if (S.id === 'shiva') {
      g.fillStyle = P.win; g.fillRect(cx - 150 * s, ground - 210 * s, 70 * s, 90 * s);
      g.strokeStyle = P.line; g.lineWidth = 3 * s; g.strokeRect(cx - 150 * s, ground - 210 * s, 70 * s, 90 * s);
      g.fillStyle = P.seat; g.fillRect(cx + 110 * s, ground - 60 * s, 40 * s, 60 * s);
      g.fillStyle = dark ? '#e8e2d0' : '#f6f1e4'; g.fillRect(cx + 124 * s, ground - 84 * s, 12 * s, 24 * s);
      const fl = reduce ? 0 : Math.sin(performance.now() / 300) * 1.5;
      g.fillStyle = '#f0b45a'; g.beginPath(); g.ellipse(cx + 130 * s, ground - 92 * s + fl * 0.3, 4 * s, 7 * s + fl * 0.4, 0, 0, Math.PI * 2); g.fill();
    } else {
      g.strokeStyle = P.line; g.lineWidth = 3 * s; g.beginPath(); g.arc(cx, ground - 200 * s, 18 * s, 0, Math.PI * 2); g.stroke();
      const tm = (G.state === 'sit' ? R.t : 0) / 60 * Math.PI * 2;
      g.beginPath(); g.moveTo(cx, ground - 200 * s); g.lineTo(cx + Math.sin(tm) * 13 * s, ground - 200 * s - Math.cos(tm) * 13 * s); g.stroke();
      g.fillStyle = P.seat; g.fillRect(cx - 16 * s, ground - 58 * s, 32 * s, 6 * s); g.fillRect(cx - 3 * s, ground - 52 * s, 6 * s, 52 * s);
      g.fillStyle = dark ? '#e8e2d0' : '#ffffff'; g.fillRect(cx + 2 * s, ground - 70 * s, 10 * s, 12 * s);
    }
    const youX = cx - 70 * s, themX = cx + 70 * s;
    seat(youX, ground, 1, s, 'chair'); seat(themX, ground, -1, s, S.seat);
    const o = sitting ? R.open : 0.3;
    // 0.2: small movements. Both figures breathe; a nod is two dips of the head; she fidgets now and then
    const fid = sitting && R.fidgetT > 0 && R.care <= 0 ? Math.sin((1 - R.fidgetT / 2.4) * Math.PI) : 0;
    const look = sitting && R.look > 0 ? Math.min(1, R.look) : 0;
    const themPose = {
      lean: sitting ? (R.care > 0 ? 0.6 : -R.flinch * 0.5 + (o - 0.5) * 0.3 + look * 0.15) : 0,
      down: sitting ? Math.max(0, (R.care > 0 ? 0.1 : 1 - o) - look * 0.8) : 0.7,
      reach: sitting && R.care > 0 ? 0.8 : fid * (S.id === 'staff' ? 0.45 : 0.18),
      nod: sitting ? nodK(R.nodThem) : 0, rise: sitting && R.tears > 0 && !reduce ? Math.abs(Math.sin(now * 5)) * 0.8 : idle,
      away: sitting && R.away > 0, tears: sitting && R.tears > 0
    };
    const youPose = { lean: sitting && R.holding ? -0.2 : 0, down: 0.35, reach: sitting && R.flinch > 0.5 ? 0.9 : 0,
      nod: sitting ? nodK(R.nodYou) : 0, rise: sitting && R.holding ? R.breath * 1.5 : sitting ? Math.max(0, idle - 0.2) : 0 };
    youH = figure(youX, ground, 1, s, P.you, youPose);
    // she fades when you act on an urge, and comes back as the quiet returns
    const alpha = sitting ? 0.3 + 0.7 * R.presence : 1;
    g.globalAlpha = alpha; themPose.alpha = alpha;
    const them = figure(themX, ground, -1, s, P.them, themPose);
    g.globalAlpha = 1;
    herH = { head: them.head, col: P.themInk };
  }
  if (!playing()) return;
  const L = lay(), small = L.wide || V.w < 360, sz = small ? 15 : 17, tz = small ? 14 : 15;
  const yh = [youH.head[0], youH.head[1] - 17 * s], minTop = oy + 8, mine = [ox + L.you[0], ox + L.you[1]], theirs = [ox + L.her[0], ox + L.her[1]];
  // dots from each urge, and from the replies, back to you
  for (const c of R.urges) trail(ox + c.px, oy + c.py + (c.h / 2) * c.k + 4, yh[0], yh[1] - 6, 0.5 * c.o, P.youInk);
  if (!repliesEl.hidden && R.repBox) trail(ox + R.repBox.x + R.repBox.w / 2, oy + R.repBox.y + R.repBox.h + 4, yh[0], yh[1] - 6, 0.5, P.youInk);
  // the quiet thoughts, in small clouds above your head; higher ones first, so the lower clouds sit over their dots
  if (R.thoughts.length) {
    for (const th of R.thoughts.slice().sort((a, b) => b.slot - a.slot)) {
      const a = Math.min(1, th.age / 0.6, (CONFIG.THOUGHT_LIFE - th.age) / 1), rise = reduce ? 0 : (th.age / CONFIG.THOUGHT_LIFE) * 8;
      bubble({ text: th.text, mode: 'thought', kind: 'cloud', size: tz, region: mine, max: 260, ax: yh[0], ay: yh[1],
        bottom: yh[1] - 22 - th.slot * SLOT - rise, minTop, col: P.youInk, alpha: a * 0.95, trail: true });
    }
  } else if (R.you) {
    bubble({ text: R.you.text, mode: 'rich', kind: 'speech', size: sz, region: mine, max: 280, ax: yh[0], ay: yh[1], minTop, col: P.youInk });
  } else if (R.guide && !R.holding) {
    bubble({ text: R.guide, mode: 'plain', kind: 'cloud', size: sz, region: mine, max: 300, ax: yh[0], ay: yh[1], bottom: yh[1] - 22, minTop, col: P.youInk, trail: true });
  }
  // her words, in a bubble that points to her, with her name
  if (R.her && R.her.d <= 0 && herH) {
    const hh = [herH.head[0], herH.head[1] - 17 * s];
    bubble({ text: R.her.text, who: R.her.who, mode: 'rich', kind: 'speech', size: sz, region: theirs, max: 300, ax: hh[0], ay: hh[1], minTop, col: herH.col });
  }
  // the breath: a soft ring that grows while held and fades after
  if (R.holding || R.calm > CONFIG.CALM - 3) {
    const k = R.holding ? R.breath : (R.calm - (CONFIG.CALM - 3)) / 3;
    g.strokeStyle = P.ring; g.lineWidth = 4 * s; g.beginPath(); g.arc(youH.sh[0], youH.sh[1] + 10 * s, (24 + 40 * k) * s, 0, Math.PI * 2); g.stroke();
  }
}

/* ---------- placing the HTML parts in the play area ---------- */
function place() {
  st.style.left = V.x + 'px'; st.style.top = V.y + 'px'; st.style.width = V.w + 'px'; st.style.height = V.h + 'px';
  const L = lay(), u = L.urge, rw = u.x1 - u.x0;
  // Hold to Breathe sits on the floor right under you
  const bw = L.wide ? 160 : 176, bx = Math.max(8, Math.min(V.w - 8 - bw, L.youHeadX - bw / 2));
  breatheB.style.width = bw + 'px'; breatheB.style.left = bx + 'px'; breatheB.style.top = (L.ground + (L.wide ? 12 : 30)) + 'px';
  // the replies and the practice's button go in the space for urges, as close to you as it allows
  const w = Math.min(300, rw), x = L.wide ? u.x0 + (rw - w) / 2 : Math.max(u.x0, Math.min(u.x1 - w, L.youHeadX - w / 2));
  const rh = 18 + 3 * 48 + 3 * 8, ry = Math.max(u.y0, u.y1 - rh);
  repliesEl.style.left = x + 'px'; repliesEl.style.top = ry + 'px'; repliesEl.style.width = w + 'px';
  R.repBox = { x, y: ry, w, h: rh };
  tutEl.style.left = x + 'px'; tutEl.style.top = Math.max(u.y0, u.y1 - 60) + 'px'; tutEl.style.width = w + 'px';
  placeUrges();
}
GAME.layout = v => { V = { ...v }; if (V.w > 720) { V.x += (V.w - 720) / 2; V.w = 720; } place(); };

/* ---------- the menus and screens ---------- */
const pct = t => Math.round(t);
const mmss = t => { t = Math.round(t); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };
GAME.how = () => '<p><b>New to this, or want a refresher?</b> Stop at a door for a minute and try each button once before you visit someone.</p>'
  + '<div class="row"><button class="b go" data-a="practice">Practice Before You Visit Someone</button></div>'
  + '<ul><li><b>Sit:</b> pick a scene, read who you’re with, and sit down. There’s nothing you have to do.</li>'
  + '<li><b>Practice at the door:</b> before every visit you’re offered a minute at the door to try each part once: a slow breath, an urge, and a reply to someone who opens the door. It’s also on this menu and in the list of scenes. Skip, at the top, goes straight on.</li>'
  + '<li><b>Whose is what:</b> everything that’s yours is in your colour and comes from you. Your quiet thoughts are small clouds above your head, your urges and replies are buttons with dots that lead back to you, and your words are in a bubble that points to you. The other person’s words are in a bubble that points to them, with their name.</li>'
  + '<li><b>Urges:</b> things you might say or do rise up as buttons and fade. Tap one to act on it, or let it pass. Acting is never wrong; watch what the other person does next.</li>'
  + '<li><b>Hold to Breathe:</b> press and hold the button under you, or anywhere in the room, for one slow breath in, then let go. While you breathe, quiet thoughts may rise: things you notice, not things to do. For a while after, the urges come slower and smaller.</li>'
  + '<li><b>When they speak:</b> after enough quiet, the other person may say something. You get one reply: a nod, a few of their words said back, or silence. If you wait, silence is your reply.</li>'
  + '<li><b>The end:</b> the visit ends when they get up, when someone comes in, or when you choose Leave. There’s no score. You see a timeline of the visit, which you can save as a text file.</li></ul>'
  + '<p>With a keyboard: hold Space to breathe, Tab to an urge and press Enter to act on it, 1, 2 or 3 to reply, and P to pause.</p>';
GAME.menuNotes = () => '';
GAME.sections = [
  { id: 'ideas', title: 'The Ideas Behind It', html: '<ul><li><b>Three kinds of silence.</b> Anthony Back and colleagues (2009) describe awkward silence, when the listener is uneasy; invitational silence, which leaves room for the other person to speak; and compassionate silence, which comes from the listener being present and calm. The game never names them, but they shape what happens: checking the time makes the next silence awkward, and a slow breath makes it a compassionate one.</li>'
    + '<li><b>Connectional silence.</b> Researchers who listened to recorded conversations in serious illness found that pauses that let feeling land were linked to the other person saying more (Bartels and colleagues, 2016; a follow-up study in 2022).</li>'
    + '<li><b>Learning at the door.</b> The practice turns a quiet moment before going in into the place to learn the controls, so learning is part of the visit, not a manual to read first.</li>'
    + '<li><b>Whose words are whose.</b> Each person’s words are in a bubble that points to them, and everything that is yours shares your colour, so you never have to work out who is speaking or thinking.</li>'
    + '<li><b>What her body says.</b> How the other person is doing shows only in her body and words, never as a number. When you act on an urge she may look away or fade a little, and she comes back as the quiet returns.</li>'
    + '<li><b>Waiting at a shiva.</b> In Jewish custom, visitors to a house of mourning traditionally wait for the mourner to speak first.</li>'
    + '<li><b>Chaplain competencies.</b> The game practices being present: listening, holding silence and caring for staff, part of the Common Qualifications and Competencies for Professional Chaplains (2017): PIC2, PIC3, PPS1, PPS2 and PPS5.</li></ul>' },
  { id: 'sources', title: 'Sources', html: '<ul><li>Back A, Bauer-Wu S, Rushton C, Halifax J. Compassionate silence in the patient–clinician encounter. <i>Journal of Palliative Medicine</i> 12(12), 2009. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC2939848" target="_blank" rel="noopener">Read it</a></li>'
    + '<li>Bartels J and colleagues. Eloquent silences: a musical and lexical analysis of conversation between oncologists and their patients. <i>Patient Education and Counseling</i> 99(10), 2016. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6100772" target="_blank" rel="noopener">Read it</a></li>'
    + '<li>Epidemiology of connectional silence in specialist serious illness conversations. <i>Patient Education and Counseling</i> 105(7), 2022. <a href="https://pubmed.ncbi.nlm.nih.gov/34799186/" target="_blank" rel="noopener">Read it</a></li>'
    + '<li>Common Qualifications and Competencies for Professional Chaplains, 2017. <a href="https://www.apchaplains.org/wp-content/uploads/2022/05/2017-Common-Qualifications-and-Competencies-for-Professional-Chaplains.pdf" target="_blank" rel="noopener">Read it</a></li>'
    + '<li>Comforting the Bereaved, Chabad.org. <a href="https://www.chabad.org/library/article_cdo/aid/281611/jewish/Comforting-the-Bereaved.htm" target="_blank" rel="noopener">Read it</a></li></ul>'
    + '<p class="muted">These links open other websites in a new tab. The game itself sends nothing anywhere.</p>' }
];
GAME.panel = name => {
  if (name === 'pick') return '<h2 id="pt">Choose Where to Sit</h2><p class="lead">Both scenes are about grief and death.</p><div class="scenes">'
    + SCENES.map((S, i) => '<button class="b" data-a="scene" data-i="' + i + '">' + esc(S.title) + '<small>' + esc(S.blurb) + '</small></button>').join('')
    + '<button class="b" data-a="practice">Practice at the Door<small>A minute outside the room to try each button once. Then you choose where to sit.</small></button>'
    + '</div><div class="row"><button class="b" data-a="menu">Back to Menu</button></div>';
  if (name === 'intro') { const S = R.S;
    return '<h2 id="pt">' + esc(S.title) + '</h2><p class="lead">' + esc(S.setup) + '</p><p class="muted">' + esc(S.custom) + '</p>'
      + '<p>Stay as long as you like. Leave is in the top corner whenever you want it.</p>'
      + '<p><b>Would you like to practice before you go in?</b> You can stop at the door for a minute and try each button once.</p>'
      + '<div class="row"><button class="b go" data-a="door">Yes, Practice at the Door</button><button class="b" data-a="sit">No, Go In</button></div>'
      + '<div class="row"><button class="b" data-a="play">Another Scene</button></div>'; }
  if (name === 'end') return endHtml();
  return '';
};
GAME.hubOn = name => name !== 'intro';
function endHtml() {
  const S = R.S, total = Math.max(R.t, 1), lines = R.log.filter(e => e.k === 'line');
  const why = R.ends === 'done' ? S.doneText : R.ends === 'cap' ? S.capText : S.leaveText;
  const marks = R.log.filter(e => e.k === 'urge' || e.k === 'line' || e.k === 'breath')
    .map(e => '<i class="' + (e.k === 'urge' ? 'u' : e.k === 'line' ? 'l' : 'b') + '" style="left:' + Math.min(99, Math.max(1, e.t / total * 100)).toFixed(1) + '%"></i>').join('');
  const acted = R.log.filter(e => e.k === 'urge');
  return '<h2 id="pt">The Visit Ends</h2><p class="lead">' + esc(why) + '</p>'
    + '<p>You sat for <b>' + mmss(R.t) + '</b>. The longest quiet stretch was <b>' + mmss(R.longest) + '</b>. ' + esc(S.who) + ' spoke <b>' + lines.length + '</b> time' + (lines.length === 1 ? '' : 's') + '.</p>'
    + '<div class="tl" role="img" aria-label="Timeline of the visit: ' + acted.length + ' urges acted on, ' + lines.length + ' times ' + esc(S.who) + ' spoke, ' + R.breaths + ' slow breaths.">' + marks + '</div>'
    + '<p class="key"><span style="--c:var(--ink)">' + esc(S.who) + ' spoke</span><span style="--c:' + (dark ? '#fdba74' : '#c2410c') + '">You acted on an urge</span><span style="--c:var(--accent)">A slow breath</span></p>'
    + '<p>Urges you acted on: <b>' + R.acted + '</b>. Urges you let pass: <b>' + R.passed + '</b>. Slow breaths: <b>' + R.breaths + '</b>.</p>'
    + (acted.length ? '<h3>What Followed Each Urge</h3><ul class="facts">' + acted.map(e => '<li>' + esc(e.text) + '</li>').join('') + '</ul>' : '')
    + (lines.length ? '<h3>What ' + esc(S.who) + ' Said</h3><ul class="said">' + lines.map(e => '<li>“' + esc(e.text) + '”</li>').join('') + '</ul>' : '')
    + '<p class="muted">There’s no score. Acting on an urge isn’t wrong; it changes what happens next. Try another visit and notice what the quiet does.</p>'
    + '<p id="saveMsg" class="muted" role="status"></p>'
    + '<div class="row"><button class="b go" data-a="again">Sit Again</button><button class="b" data-a="save">Save as Text</button></div>'
    + '<div class="row"><button class="b" data-a="play">Another Scene</button><button class="b" data-a="menu">Menu</button></div>';
}
function endText() {
  const S = R.S, lines = [SPEC.name + ' ' + VERSION + ': ' + S.title, '', S.setup, '', 'You sat for ' + mmss(R.t) + '. Longest quiet stretch: ' + mmss(R.longest) + '.',
    'Urges acted on: ' + R.acted + '. Urges let pass: ' + R.passed + '. Slow breaths: ' + R.breaths + '.', '', 'The visit, in order:'];
  for (const e of R.log) lines.push(mmss(e.t) + '  ' + (e.k === 'line' ? S.who + ': “' + e.text + '”' : e.text));
  lines.push('', 'There’s no score. Nothing from this visit was kept or sent anywhere; this file is the only copy.');
  return lines.join('\n') + '\n';
}
async function saveFile(name, blob, msg) {
  let dl = null;
  try { if (window.claude && typeof window.claude.use === 'function') dl = await window.claude.use('downloads'); } catch (e) {}
  if (dl) {
    try { await dl.save({ filename: name, data: blob }); msg.textContent = 'Saved ' + name + '.'; return true; }
    catch (e) { msg.textContent = e && e.code === 'declined' ? 'Save cancelled.' : 'Saving isn’t available here. Open the page in your browser instead.'; return false; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); msg.textContent = 'Downloaded ' + name + '.'; return true;
}
GAME.action = (a, b) => {
  if (a === 'scene') begin(+b.dataset.i);
  else if (a === 'sit') sitDown();
  else if (a === 'door') goDoor();
  else if (a === 'practice') { A.init(); goDoor(true); }
  else if (a === 'again') begin(G.scene);
  else if (a === 'save') saveFile('sitting-still-' + R.S.id + '.txt', new Blob([endText()], { type: 'text/plain' }), $('saveMsg'));
};

/* ---------- the core's hooks ---------- */
GAME.start = () => { hideStage(); G.state = 'pick'; showPanel('pick'); };
GAME.toMenu = () => { hideStage(); G.state = 'menu'; };
GAME.inPlay = () => playing();
GAME.canLeave = () => !playing();
GAME.onPause = () => { breatheUp(); wakeOff(); };
GAME.onResume = () => { if (playing()) wakeOn(); };
GAME.clearInput = () => breatheUp();
GAME.key = (k, down, e) => {
  if (!playing()) return false;
  if (k === ' ') { if (down && !e.repeat) breatheDown(); else if (!down) breatheUp(); return true; }
  if (down && R.wait && (k === '1' || k === '2' || k === '3')) { reply(['nod', 'reflect', 'silent'][+k - 1]); return true; }
  return false;
};
GAME.update = update;
GAME.draw = draw;
document.addEventListener('visibilitychange', () => { if (!document.hidden && playing()) wakeOn(); });

// for tests: the scenes and the state of a visit
window.__still = { SCENES, DOORS, CONFIG, get R() { return R; }, get G() { return G; }, finish, step: dt => update(dt), draw: () => draw(), lay: () => lay() };
