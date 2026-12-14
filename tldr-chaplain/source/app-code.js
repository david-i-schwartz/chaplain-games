/* TLDR Chaplain (The Five Minute Chaplain), on the shared game core (game core 0.5). Idea by Dave Schwartz, 14 Dec 2026.
   A chaplain walks into a hospital room. Each step, three bubbles rise over the chaplain: things the chaplain could do.
   A wrong one greys out, and the patient answers in a bubble of her own, shaking her head. The right one moves the visit on,
   and the room changes with it: the blinds open, the lamp comes on, she sits up, the clock moves on.
   The visit is a little tree (VISIT.steps): any bubble with "next" moves on to that step, so it can branch later.
   Nothing the player does is kept or sent anywhere. */

/* ---------- things that are easy to change ---------- */
const CONFIG = {
  WALK: 2.0,          // seconds to walk from the door to the bed
  SIT: 1.4,           // seconds to walk from the bed to the chair
  REPLY_AFTER: 0.8,   // seconds before she answers the right bubble
  READ_PER_WORD: 0.26,// seconds of reading time for each word of her answer, before the next bubbles rise
  READ_MIN: 2.4,      // the least reading time
  SHAKE: 1.3,         // seconds she shakes her head for no (a parked question: no and yes look different in other cultures)
  NOD: 1.1,           // seconds she nods for yes
  AWAY: 3.5,          // seconds she looks away after a wrong bubble
  SHUFFLE: true       // mix the order of each step's bubbles (the right one is always last in VISIT below)
};

/* ---------- the visit: every word is here, so it can be read and corrected in one place ----------
   The visit is a small tree. Each step has three bubbles:
   - a bubble with "next" moves the visit to that step;
   - a bubble with "end" ends the visit with that ending (VISIT.endings);
   - a bubble with neither is just wrong: it greys out, she answers, and the player picks again.
   "said" is what the chaplain says aloud when a bubble moves the visit on. "mood" moves her face (-1 to 1); "warm" (0 to 0.35)
   is how much the room opens up; "after" is what the chaplain does next ('sit' or 'lean').
   Paths: hello -> listen -> stay -> warm ending, or hello -> body -> stay (the paths meet) or body -> polite -> warm or short ending. */
const VISIT = {
  who: 'Joan', title: 'Room 412',
  setup: 'Joan is 78. She fell at home two days ago and broke her hip. The nurse says she hasn’t had a visitor. You have five minutes before your next page.',
  start: 'hello',
  endings: {
    warm: { goodbye: 'I’d like that. I’ll come by tomorrow.', title: 'Five Minutes',
      lead: 'You leave Joan sitting up, with the blinds open. She told you what was hard, and she asked you to come back.' },
    short: { goodbye: 'You’re welcome, Joan. Take care.', title: 'Five Minutes',
      lead: 'You leave Joan comfortable and polite. The visit was pleasant, but it stayed on the surface: she never said what was hard.' }
  },
  steps: {
    hello: { title: 'Walking In', choices: [
      { id: 'A', text: 'Convert this person!', mood: -0.45,
        reply: 'No, I don’t need converting. I thought you were here to help.' },
      { id: 'B', text: 'Ask how her hip is feeling.', mood: 0.1, warm: 0.15, next: 'body', after: 'sit',
        said: 'Hi, Joan. I’m one of the chaplains. How’s the hip feeling today?',
        reply: 'Sore. They had me up with the walker this morning. I made it to the door and back. Sit, if you like.' },
      { id: 'C', text: 'Say who you are, and ask if now is a good time.', mood: 0.3, warm: 0.3, next: 'listen', after: 'sit',
        said: 'Hi, Joan. I’m one of the chaplains here. Is now a good time for a short visit?',
        reply: 'Now’s fine. Nobody else is coming. Sit, if you like.' }
    ] },
    listen: { title: 'Listening', choices: [
      { id: 'D', text: 'Tell her everything happens for a reason.', mood: -0.45,
        reply: 'A reason? For a broken hip? Please don’t.' },
      { id: 'E', text: 'Check your phone while she talks.', mood: -0.35,
        reply: 'You’re busy. It’s all right. You can go.' },
      { id: 'F', text: 'Ask her what today has been like.', mood: 0.15, warm: 0.3, next: 'stay', after: 'lean',
        said: 'What has today been like for you?',
        reply: 'Long. My son’s in Ohio. I keep watching that door, as if he’ll walk in.' }
    ] },
    body: { title: 'Listening', choices: [
      { id: 'J', text: 'Tell her she’ll be dancing in no time.', mood: -0.35,
        reply: 'I wasn’t much of a dancer before. Don’t make promises for my hip.' },
      { id: 'K', text: 'Cheer her on: the door and back is great progress!', mood: 0.2, warm: 0.12, next: 'polite',
        said: 'The door and back, two days after a fall? That’s real progress.',
        reply: 'I suppose it is. The physical therapist says so too. Everyone’s been very kind.' },
      { id: 'L', text: 'Ask what it was like to get to the door.', mood: 0.15, warm: 0.3, next: 'stay', after: 'lean',
        said: 'What was it like, getting all the way to the door?',
        reply: 'I kept looking out into the hall. My son’s in Ohio. I keep thinking he’ll walk in.' }
    ] },
    stay: { title: 'Staying', choices: [
      { id: 'G', text: 'Promise her everything will be fine.', mood: -0.4,
        reply: 'You don’t know that. Nobody knows that.' },
      { id: 'H', text: 'Fix it: offer to call her son right now.', mood: -0.25,
        reply: 'No, don’t bother him. That isn’t what I meant.' },
      { id: 'I', text: 'Stay quiet with her a moment, then say back what you heard.', mood: 0.6, warm: 0.35, end: 'warm',
        said: 'Watching that door all day. That sounds lonely.',
        reply: 'It is. … Thank you for sitting with me. Will you come back tomorrow?' }
    ] },
    polite: { title: 'Staying', choices: [
      { id: 'M', text: 'Leave her a pamphlet and head out.', mood: -0.3,
        reply: 'Oh. You’re going already? I thought you came to visit.' },
      { id: 'N', text: 'Ask if there’s anything she needs.', mood: 0.2, warm: 0.05, end: 'short',
        said: 'Is there anything you need, Joan?',
        reply: 'Some decent coffee, maybe. No, I’m fine, really. Thank you for stopping by.' },
      { id: 'O', text: 'Stay a moment, then ask how she’s really doing.', mood: 0.5, warm: 0.35, end: 'warm',
        said: 'And how are you doing, Joan? Really?',
        reply: 'Really? … Lonely. Nobody’s come. Thank you for asking. Will you come back tomorrow?' }
    ] }
  }
};
const STEP_COUNT = 3;   // for the progress bar: every path through VISIT has three steps

/* ---------- state ---------- */
const g = cv.getContext('2d');
const FONT = 'system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
const G = { state: 'menu' };
let V = { x: 0, y: 0, w: 390, h: 700, mode: 'keys' };
const tlEl = $('tl'), choicesEl = $('choices'), pBub = $('pBub'), pTxt = $('pTxt'), pWho = $('pWho');
const playing = () => G.state === 'visit';

function newRun() {
  return {
    t: 0, step: VISIT.start, n: 0, lock: true, timers: [], log: [], wrong: 0,
    chap: { from: 'out', to: 'out', k: 1, dur: 1, pose: 'stand', lean: 0, leanT: 0, wave: 0, done: null, phase: 0 },
    pat: { up: 0, upT: 0, mood: -0.1, moodT: -0.1, shake: 0, nod: 0, away: 0, wave: 0, blink: 0 },
    warm: 0.15, warmT: 0.15, opened: 0, ending: null, lamp: 0, lampT: 0, clock: 0, clockT: 0, dip: 0,
    said: null, dirty: true
  };
}
let R = newRun();
const later = (t, f) => R.timers.push({ t, f });

/* ---------- where things are, in CSS pixels ---------- */
function geo() {
  const s = clamp(Math.min(V.w / 400, (V.h * 0.5) / 240), 0.45, 1.7);
  const tall = V.h > V.w * 1.45;   // an upright phone: the room sits higher, so the bubbles aren't squeezed into the top
  const ground = V.y + V.h - Math.max(12, V.h * (tall ? 0.2 : 0.035));
  const mid = V.x + V.w / 2, span = Math.min(V.w * 0.5, 520 * s);
  const bedC = mid + span * 0.45, bw = 230 * s;
  const spots = { out: V.x - 50 * s, door: Math.max(V.x + 34 * s, mid - span * 1.05), stand: mid - span * 0.55, chair: mid - span * 0.22 };
  spots.door = Math.min(spots.door, spots.stand - 50 * s);
  return { s, ground, mid, span, bedC, bw, x0: bedC - bw / 2, x1: bedC + bw / 2, top: ground - 62 * s, spots };
}
function chapPos(L) {
  const c = R.chap, k = c.k, e = k * k * (3 - 2 * k);
  return L.spots[c.from] + (L.spots[c.to] - L.spots[c.from]) * e;
}
function chapHeadTop(L) { return R.chap.pose === 'sit' ? L.ground - 150 * L.s : L.ground - 160 * L.s; }
function patHead(L) {
  const p = R.pat, s = L.s;
  let x = L.x1 - 40 * s, y = L.top - 20 * s - p.up * 46 * s;
  if (p.shake > 0) x += Math.sin(R.t * 19) * 5.5 * s * Math.min(1, p.shake / 0.4) * (reduce ? 0.6 : 1);
  if (p.nod > 0) y += Math.max(0, Math.sin(R.t * 11)) * 5 * s * Math.min(1, p.nod / 0.3);
  return { x, y, r: 17 * s };
}

/* ---------- the bubbles (buttons and a speech bubble over the canvas) ---------- */
let placed = '';
function place() {
  if (tlEl.hidden) return;
  const L = geo(), cx = chapPos(L), ph = patHead(L), low = V.h < 430;
  document.body.classList.toggle('low', low);
  let cw, left, rw, rLeft;
  if (V.w < 600) {   // a narrow screen: the chaplain's bubbles on the left, hers on the right, in fixed columns
    cw = Math.round(V.w * 0.55) - 12; left = V.x + 8; rLeft = left + cw + 10; rw = V.x + V.w - 8 - rLeft;
  } else {           // a wide one: each over its own person, without crossing
    cw = Math.min(360, V.w * 0.46 - 16);
    left = clamp(cx - cw * 0.4, V.x + 8, V.x + V.w - cw - 8);
    rw = Math.min(340, V.x + V.w - 8 - (left + cw + 12));
    rLeft = clamp(L.x1 - 40 * L.s - rw * 0.62, left + cw + 12, V.x + V.w - rw - 8);
  }
  const chH = choicesEl.offsetHeight, pH = pBub.hidden ? 0 : pBub.offsetHeight;
  const cTop = Math.max(V.y + 6, chapHeadTop(L) - 26 * L.s - 10 - chH);
  const pTop = Math.max(V.y + 6, ph.y - ph.r - 22 - pH);
  const key = [left, cTop, cw, rLeft, pTop, rw].map(Math.round).join(',');
  if (key !== placed) {
    placed = key;
    Object.assign(choicesEl.style, { left: Math.round(left) + 'px', top: Math.round(cTop) + 'px', width: Math.round(cw) + 'px' });
    Object.assign(pBub.style, { left: Math.round(rLeft) + 'px', top: Math.round(pTop) + 'px', width: Math.round(rw) + 'px' });
    pBub.style.setProperty('--tx', Math.round(clamp(ph.x - rLeft, 20, rw - 20)) + 'px');
  }
  R.colBottom = { x: clamp(cx, left + 24, left + cw - 24), y: cTop + chH };
}
function showChoices(stepId) {
  const S = VISIT.steps[stepId];
  R.step = stepId; R.lock = false; R.said = null;
  choicesEl.textContent = '';
  const list = S.choices.slice();
  if (CONFIG.SHUFFLE) for (let i = list.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [list[i], list[j]] = [list[j], list[i]]; }
  list.forEach((c, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'cb' + (reduce ? '' : ' pop'); b.style.animationDelay = (i * 0.12) + 's';
    b.innerHTML = '<span class="k" aria-hidden="true">' + (i + 1) + '</span> ' + esc(c.text);
    b.setAttribute('aria-label', c.text);
    b._c = c;
    b.addEventListener('click', () => pick(b));
    choicesEl.appendChild(b);
  });
  setProg(R.n / STEP_COUNT); const pl = $('progLbl'); if (pl) pl.textContent = 'Step ' + (R.n + 1) + ' of ' + STEP_COUNT + ': ' + S.title;
  say('Step ' + (R.n + 1) + ', ' + S.title + '. Three bubbles: ' + list.map(c => c.text).join(' ') );
  if (A.ctx) A.tone(660, 660, 0.12, 'sine', 0.06);
  const first = choicesEl.querySelector('.cb'); if (first) focusIn(first);
  placed = '';
}
function herSays(text) {
  pWho.textContent = VISIT.who; pTxt.textContent = text; pBub.hidden = false;
  pBub.classList.remove('fresh'); void pBub.offsetWidth; if (!reduce) pBub.classList.add('fresh');
  placed = '';
}
function pick(b) {
  const c = b._c;
  if (!playing() || R.lock || b.classList.contains('no') || b.classList.contains('said')) return;
  A.init();
  const P = R.pat;
  if (!c.next && !c.end) {   // a wrong bubble: it greys out and she says no
    b.classList.add('no'); b.setAttribute('aria-disabled', 'true');
    R.wrong++;
    R.log.push({ step: R.step, id: c.id, text: c.text, reply: c.reply, ok: false });
    P.moodT = clamp(P.moodT + c.mood, -1, 1); P.shake = CONFIG.SHAKE; P.nod = 0; P.away = CONFIG.AWAY; R.dip = 1;
    herSays(c.reply);
    say(VISIT.who + ' shakes her head. “' + c.reply + '”');
    A.tone(247, 185, 0.4, 'triangle', 0.09);
    const next = [...choicesEl.querySelectorAll('.cb:not(.no)')][0]; if (next) focusIn(next);
    return;
  }
  // the right bubble: the chaplain says it, she nods and answers, the room warms, then the next step
  R.lock = true;
  R.log.push({ step: R.step, id: c.id, text: c.text, said: c.said, reply: c.reply, ok: true });
  for (const o of choicesEl.querySelectorAll('.cb')) if (o !== b) o.classList.add('gone');
  b.classList.add('said'); b.removeAttribute('aria-label'); b.innerHTML = '“' + esc(c.said || c.text) + '”'; b.setAttribute('aria-disabled', 'true');
  later(0.45, () => { for (const o of [...choicesEl.querySelectorAll('.cb.gone')]) o.remove(); placed = ''; });
  say('You say: “' + (c.said || c.text) + '”');
  A.tone(392, 392, 0.25, 'sine', 0.08); A.tone(523, 523, 0.4, 'sine', 0.07, 0.18);
  R.n++; setProg(R.n / STEP_COUNT);
  later(CONFIG.REPLY_AFTER, () => {
    P.moodT = clamp(Math.max(P.moodT, 0) + c.mood, -1, 1); P.nod = CONFIG.NOD; P.shake = 0; P.away = 0;
    R.opened += c.warm || 0;   // how far she has opened up, 0 to about 1: the blinds, the lamp and how far she sits up follow it
    P.upT = Math.min(1, R.n / STEP_COUNT * 0.5 + R.opened * 0.6); R.warmT = Math.min(1, 0.15 + R.opened * 0.9); R.clockT = R.n / STEP_COUNT;
    if (R.opened >= 0.55) R.lampT = 1;
    herSays(c.reply); say(VISIT.who + ' nods. “' + c.reply + '”');
    if (c.after === 'sit') later(0.9, () => walk('stand', 'chair', CONFIG.SIT, () => { R.chap.pose = 'sit'; }));
    if (c.after === 'lean') R.chap.leanT = 1;
    const read = Math.max(CONFIG.READ_MIN, c.reply.split(/\s+/).length * CONFIG.READ_PER_WORD);
    if (c.next) later(read, () => { b.remove(); showChoices(c.next); });
    else later(read * 0.8, () => goodbye(b, c.end));
  });
}
function walk(from, to, dur, done) { const c = R.chap; c.from = from; c.to = to; c.k = 0; c.dur = reduce ? 0.01 : dur; c.done = done || null; if (from === 'chair') c.pose = 'stand'; }
function goodbye(b, end) {
  const E = VISIT.endings[end] || VISIT.endings.warm; R.ending = end;
  b.innerHTML = '“' + esc(E.goodbye) + '”'; say('You say: “' + E.goodbye + '”');
  R.chap.leanT = 0; R.pat.wave = 2.6; R.chap.wave = 2.4; R.pat.moodT = end === 'warm' ? 0.7 : 0.25;
  later(2.4, () => { b.remove(); walk('chair', 'door', CONFIG.SIT + 0.6, () => walk('door', 'out', 0.9, null)); });
  later(5.2, finish);
}

/* ---------- start, end ---------- */
function begin() {
  R = newRun(); G.state = 'visit';
  choicesEl.textContent = ''; pBub.hidden = true; tlEl.hidden = false; placed = '';
  showPanel(null);
  setProg(0, true); const pl = $('progLbl'); if (pl) pl.textContent = 'Walking in';
  A.noise(0.25, 0.08, 500);
  walk('out', 'stand', CONFIG.WALK, () => later(0.3, () => showChoices(VISIT.start)));
  say('You walk into ' + VISIT.title + '.');
}
function finish() { G.state = 'end'; tlEl.hidden = true; setProg(1); showPanel('end'); }
function hideStage() { tlEl.hidden = true; choicesEl.textContent = ''; pBub.hidden = true; }

GAME.how = () => '<p>You’re the chaplain. You walk into a hospital room and have about five minutes.</p>'
  + '<p>Each step, three bubbles rise over your head: things you could do. Tap one (or press 1, 2 or 3).</p>'
  + '<p>Some bubbles are just wrong. A wrong one greys out, and the person in the bed tells you why. Pick another.</p>'
  + '<p>The others move the visit on, but not always the same way: what you pick changes where the visit goes and how it ends. Watch the room: it changes with what you choose.</p>'
  + '<p>There are three steps and two endings. There’s no score.</p>';
GAME.panel = name => {
  if (name === 'intro') return '<h2 id="pt">' + esc(VISIT.title) + '</h2><p class="lead">' + esc(VISIT.setup) + '</p>'
    + '<div class="row"><button class="b go" data-a="go">Go In</button></div><div class="row"><button class="b" data-a="menu">Back to Menu</button></div>';
  if (name === 'end') return endHtml();
  return '';
};
GAME.hubOn = name => name !== 'intro';
function endHtml() {
  const tries = R.log.length, w = R.wrong;
  const items = R.log.map(e => '<li class="' + (e.ok ? 'ok' : '') + '"><b>' + esc(e.id) + '.</b> ' + esc(e.text)
    + (e.ok ? ' <span class="muted">(moved the visit on)</span>' : ' <span class="muted">(greyed out)</span>') + '<q>' + esc(VISIT.who) + ': “' + esc(e.reply) + '”</q></li>').join('');
  const E = VISIT.endings[R.ending] || VISIT.endings.warm, n = Object.keys(VISIT.endings).length;
  return '<h2 id="pt">' + esc(E.title) + '</h2><p class="lead">' + esc(E.lead) + '</p>'
    + '<p>You picked <b>' + tries + '</b> bubble' + (tries === 1 ? '' : 's') + ' in three steps. '
    + (w ? '<b>' + w + '</b> of them didn’t help, and she told you so.' : 'None of them was wrong.') + '</p>'
    + '<p>This visit can go more than one way, and it can end in ' + n + ' ways. Visit again and try a different path.</p>'
    + '<h3>What You Tried</h3><ul class="rec">' + items + '</ul>'
    + '<p class="muted">There’s no score. This is a first draft: Joan and every line here were written with Claude, for chaplains to correct.</p>'
    + '<div class="row"><button class="b go" data-a="again">Visit Again</button><button class="b" data-a="menu">Menu</button></div>';
}
GAME.action = a => {
  if (a === 'go') begin();
  else if (a === 'again') begin();
};

/* ---------- the core's hooks ---------- */
GAME.start = () => { hideStage(); R = newRun(); G.state = 'intro'; showPanel('intro'); };
GAME.toMenu = () => { hideStage(); R = newRun(); G.state = 'menu'; };
GAME.inPlay = () => playing();
GAME.canLeave = () => !playing();
GAME.onPause = () => { tlEl.hidden = true; };
GAME.onResume = () => { if (playing()) { tlEl.hidden = false; placed = ''; } };
GAME.layout = view => { V = { x: view.x, y: view.y, w: view.w, h: view.h, mode: view.mode }; placed = ''; };
GAME.key = (k, down) => {
  if (!playing() || !down || R.lock) return false;
  if (k === '1' || k === '2' || k === '3') { const b = choicesEl.querySelectorAll('.cb')[+k - 1]; if (b) pick(b); return true; }
  return false;
};
GAME.update = update;
GAME.draw = draw;

/* ---------- each frame ---------- */
const ease = (v, to, rate, dt) => v + (to - v) * Math.min(1, rate * dt);
function update(dt) {
  if (!playing()) return;
  R.t += dt;
  for (const tm of R.timers.slice()) { tm.t -= dt; if (tm.t <= 0) { R.timers.splice(R.timers.indexOf(tm), 1); tm.f(); } }
  const c = R.chap, P = R.pat;
  if (c.k < 1) { c.k = Math.min(1, c.k + dt / c.dur); c.phase += dt * 7; if (c.k >= 1 && c.done) { const d = c.done; c.done = null; d(); } }
  c.lean = ease(c.lean, c.leanT, 2, dt); c.wave = Math.max(0, c.wave - dt);
  P.shake = Math.max(0, P.shake - dt); P.nod = Math.max(0, P.nod - dt); P.away = Math.max(0, P.away - dt); P.wave = Math.max(0, P.wave - dt);
  P.mood = ease(P.mood, P.moodT, 3, dt); P.up = ease(P.up, P.upT, 1.2, dt);
  if (P.away <= 0 && P.moodT < 0) P.moodT = ease(P.moodT, -0.1, 0.4, dt);   // she settles again after a wrong bubble
  R.warm = ease(R.warm, R.warmT, 0.8, dt); R.lamp = ease(R.lamp, R.lampT, 1.5, dt); R.clock = ease(R.clock, R.clockT, 1.5, dt);
  R.dip = Math.max(0, R.dip - dt * 0.5);
  P.blink = (R.t % 4.3) < 0.12 ? 1 : 0;
}

/* ---------- drawing ---------- */
const mix = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)); const A1 = p(a), B1 = p(b);
  return 'rgb(' + A1.map((v, i) => Math.round(v + (B1[i] - v) * clamp(t, 0, 1))).join(',') + ')'; };
function col() {
  return dark ? { wall: '#262a33', wall2: '#2d323c', floor: '#33363e', skyA: '#1f2a44', skyB: '#4b5f8f', frame: '#7c8594', blind: '#c7cbd2',
      bed: '#7b8597', sheet: '#c9d0da', blanket: '#5d7f93', gown: '#8aa6b5', skin: '#c99a7a', hair: '#dcdcdc', chapSkin: '#9a6a4a', chapHair: '#2e2420',
      shirt: '#8fc0d4', trousers: '#4a5060', ink: '#eceef2', door: '#5a4e44', table: '#6b5d50', dots: '#8fc0d4', lampOn: '#ffd88a' }
    : { wall: '#eef0ea', wall2: '#e3e6de', floor: '#d6cfc1', skyA: '#a9b3be', skyB: '#ffd8a0', frame: '#8a93a2', blind: '#f3f3ef',
      bed: '#8a94a6', sheet: '#ffffff', blanket: '#7fa3b8', gown: '#b9cfdb', skin: '#d9a888', hair: '#cfcfcf', chapSkin: '#8d5a3b', chapHair: '#3b2a20',
      shirt: '#3f6475', trousers: '#3b4252', ink: '#24272e', door: '#b59a7d', table: '#a68b6e', dots: '#3f6475', lampOn: '#ffcf6b' };
}
function line(x1, y1, x2, y2, w, c) { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(x1, y1); g.lineTo(x2, y2); g.stroke(); }
function circle(x, y, r, c) { g.fillStyle = c; g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill(); }
function rrect(x, y, w, h, r, c) { g.fillStyle = c; g.beginPath(); if (g.roundRect) g.roundRect(x, y, w, h, r); else g.rect(x, y, w, h); g.fill(); }

function draw() {
  g.setTransform(DPR, 0, 0, DPR, 0, 0);
  const C = col(), L = geo(), s = L.s;
  const warm = clamp(R.warm - R.dip * 0.08, 0, 1);
  // wall and floor
  g.fillStyle = C.wall; g.fillRect(0, 0, W, H);
  g.fillStyle = C.wall2; g.fillRect(0, L.ground - 40 * s, W, 40 * s);
  g.fillStyle = C.floor; g.fillRect(0, L.ground, W, H - L.ground);
  // the window behind the bed: blinds open as the visit goes well
  const wx = L.bedC - 80 * s, ww = 150 * s, wy = L.ground - 270 * s, wh = 120 * s;
  g.fillStyle = mix(C.skyA, C.skyB, warm); g.fillRect(wx, wy, ww, wh);
  if (warm > 0.4) circle(wx + ww * 0.75, wy + wh * (0.75 - warm * 0.35), 13 * s, dark ? '#e8e6d8' : '#fff1c9');
  const cover = (1 - warm * 0.85) * wh, slats = 8;
  for (let i = 0; i < slats; i++) { const y = wy + (i / slats) * cover; rrect(wx, y, ww, cover / slats * 0.8, 1, C.blind); }
  g.strokeStyle = C.frame; g.lineWidth = 5 * s; g.strokeRect(wx, wy, ww, wh);
  line(wx + ww / 2, wy, wx + ww / 2, wy + wh, 3 * s, C.frame);
  // sunlight on the floor
  if (warm > 0.3) { g.fillStyle = dark ? 'rgba(160,180,230,' + (warm - 0.3) * 0.12 + ')' : 'rgba(255,214,140,' + (warm - 0.3) * 0.35 + ')';
    g.beginPath(); g.moveTo(wx, L.ground); g.lineTo(wx + ww, L.ground); g.lineTo(wx + ww - 60 * s, H); g.lineTo(wx - 90 * s, H); g.fill(); }
  // the clock: five minutes pass over the visit
  const ckx = L.spots.door + 70 * s, cky = L.ground - 235 * s, ckr = 16 * s;
  circle(ckx, cky, ckr + 2 * s, C.frame); circle(ckx, cky, ckr, dark ? '#e9e9e4' : '#ffffff');
  const mins = 5 * R.clock, ma = -Math.PI / 2 + (mins / 60) * Math.PI * 2, ha = -Math.PI / 2 + Math.PI * 2 * (10 / 12) + mins / 720 * Math.PI * 2;
  line(ckx, cky, ckx + Math.cos(ha) * ckr * 0.5, cky + Math.sin(ha) * ckr * 0.5, 2.5 * s, '#2b2b2b');
  line(ckx, cky, ckx + Math.cos(ma) * ckr * 0.8, cky + Math.sin(ma) * ckr * 0.8, 1.8 * s, '#2b2b2b');
  // the door, at the left
  const dx = L.spots.door - 34 * s;
  rrect(dx - 4 * s, L.ground - 184 * s, 76 * s, 184 * s, 3 * s, C.frame);
  rrect(dx, L.ground - 180 * s, 68 * s, 180 * s, 2 * s, dark ? '#14161b' : '#4a4f58');
  const open = R.chap.k < 1 && (R.chap.from === 'out' || R.chap.to === 'out' || R.chap.to === 'door') ? 1 : 0.15;
  g.fillStyle = C.door; g.beginPath(); g.moveTo(dx, L.ground - 180 * s); g.lineTo(dx + 68 * s * (1 - open * 0.75), L.ground - 172 * s);
  g.lineTo(dx + 68 * s * (1 - open * 0.75), L.ground - 6 * s); g.lineTo(dx, L.ground); g.fill();
  // the side table and lamp, at the head of the bed
  const tx = L.x1 + 6 * s;
  if (tx + 40 * s < V.x + V.w + 30 * s) {
    if (R.lamp > 0.02) { const gr = g.createRadialGradient(tx + 20 * s, L.ground - 120 * s, 2, tx + 20 * s, L.ground - 120 * s, 120 * s);
      gr.addColorStop(0, 'rgba(255,210,120,' + 0.45 * R.lamp + ')'); gr.addColorStop(1, 'rgba(255,210,120,0)'); g.fillStyle = gr;
      g.fillRect(tx - 110 * s, L.ground - 240 * s, 260 * s, 240 * s); }
    rrect(tx, L.ground - 70 * s, 40 * s, 70 * s, 3 * s, C.table);
    line(tx + 20 * s, L.ground - 70 * s, tx + 20 * s, L.ground - 108 * s, 3 * s, C.frame);
    g.fillStyle = R.lamp > 0.5 ? C.lampOn : C.blind; g.beginPath();
    g.moveTo(tx + 8 * s, L.ground - 106 * s); g.lineTo(tx + 32 * s, L.ground - 106 * s); g.lineTo(tx + 27 * s, L.ground - 128 * s); g.lineTo(tx + 13 * s, L.ground - 128 * s); g.fill();
  }
  drawBed(L, C);
  drawPatient(L, C);
  if (R.chap.pose === 'sit' || (R.chap.to === 'chair' || R.chap.from === 'chair') || R.n > 0) drawChair(L, C);
  if (G.state === 'visit' || G.state === 'end' || G.state === 'intro') drawChaplain(L, C);
  // thought dots from the bubbles down to the chaplain's head
  if (!tlEl.hidden && choicesEl.childElementCount && R.colBottom) {
    place();
    const hx = chapPos(L), hy = chapHeadTop(L), b = R.colBottom;
    for (let i = 0; i < 3; i++) { const t = (i + 1) / 4; circle(b.x + (hx - b.x) * t, b.y + (hy - b.y) * t, (5 - i * 1.3) * s + 1, C.dots); }
  } else place();
}
function drawBed(L, C) {
  const s = L.s;
  line(L.x0 + 8 * s, L.top, L.x0 + 8 * s, L.ground, 5 * s, C.bed); line(L.x1 - 8 * s, L.top, L.x1 - 8 * s, L.ground, 5 * s, C.bed);
  line(L.x1 - 4 * s, L.top - 46 * s, L.x1 - 4 * s, L.top + 10 * s, 6 * s, C.bed);   // the head rail
  rrect(L.x0, L.top, L.bw, 18 * s, 6 * s, C.sheet);
  rrect(L.x0 - 2 * s, L.top + 16 * s, L.bw + 4 * s, 8 * s, 3 * s, C.bed);
}
function drawPatient(L, C) {
  const s = L.s, P = R.pat, h = patHead(L);
  // pillow and the raised back of the bed
  g.save(); g.translate(h.x + 6 * s, h.y + 10 * s); g.rotate(-0.35 - P.up * 0.6);
  rrect(-34 * s, -12 * s, 52 * s, 26 * s, 12 * s, C.sheet); g.restore();
  // body: shoulders to hips, under the blanket from the hips down
  const hipX = L.x1 - 110 * s, hipY = L.top - 4 * s, shX = h.x - 10 * s + P.up * 6 * s, shY = h.y + 26 * s;
  line(hipX, hipY, shX, shY, 30 * s, C.gown);
  rrect(L.x0 + 6 * s, L.top - 18 * s, hipX - L.x0 + 22 * s, 24 * s, 11 * s, C.blanket);
  // an arm on the blanket, or waving goodbye
  if (P.wave > 0) { const a = Math.sin(R.t * 9) * 0.35; line(shX - 4 * s, shY + 4 * s, shX - 26 * s, shY - 22 * s, 7 * s, C.gown);
    line(shX - 26 * s, shY - 22 * s, shX - 26 * s + Math.sin(a) * 18 * s, shY - 22 * s - Math.cos(a) * 18 * s, 6 * s, C.skin); }
  else { line(shX - 4 * s, shY + 6 * s, hipX + 20 * s, hipY - 10 * s, 7 * s, C.gown); circle(hipX + 16 * s, hipY - 10 * s, 4.5 * s, C.skin); }
  // head and face: she looks at the chaplain, or away for a while after a wrong bubble
  circle(h.x, h.y, h.r, C.skin);
  g.fillStyle = C.hair; g.beginPath(); g.arc(h.x + 2 * s, h.y - 3 * s, h.r + 2 * s, Math.PI * 1.05, Math.PI * 2.05); g.fill();
  circle(h.x + 12 * s, h.y + 2 * s, 5 * s, C.hair);
  const look = P.away > 0 ? 5 * s : -5 * s, fx = h.x + look, ink = '#2b2b2b';
  if (P.blink) { line(fx - 6 * s, h.y - 1 * s, fx - 2 * s, h.y - 1 * s, 1.5 * s, ink); line(fx + 2 * s, h.y - 1 * s, fx + 6 * s, h.y - 1 * s, 1.5 * s, ink); }
  else { circle(fx - 4 * s, h.y - 1 * s, 1.9 * s, ink); circle(fx + 4 * s, h.y - 1 * s, 1.9 * s, ink); }
  const m = P.mood, my = h.y + 8 * s;
  g.strokeStyle = ink; g.lineWidth = 1.6 * s; g.lineCap = 'round'; g.beginPath();
  g.moveTo(fx - 5 * s, my - m * 1.5 * s); g.quadraticCurveTo(fx, my + m * 5 * s, fx + 5 * s, my - m * 1.5 * s); g.stroke();
  if (m < -0.25) { line(fx - 7 * s, h.y - 6 * s, fx - 2 * s, h.y - 5 * s + m * 2 * s, 1.4 * s, ink); line(fx + 7 * s, h.y - 6 * s, fx + 2 * s, h.y - 5 * s + m * 2 * s, 1.4 * s, ink); }
}
function drawChair(L, C) {
  const s = L.s, x = L.spots.chair;
  line(x - 22 * s, L.ground - 46 * s, x + 18 * s, L.ground - 46 * s, 6 * s, C.table);
  line(x - 18 * s, L.ground - 46 * s, x - 18 * s, L.ground, 4 * s, C.table); line(x + 14 * s, L.ground - 46 * s, x + 14 * s, L.ground, 4 * s, C.table);
  line(x - 22 * s, L.ground - 46 * s, x - 26 * s, L.ground - 100 * s, 5 * s, C.table);
}
function drawChaplain(L, C) {
  const s = L.s, c = R.chap, x = chapPos(L), walking = c.k < 1 && !reduce;
  if (x < V.x - 40 * s) return;
  let hipX = x, hipY, shX, shY;
  if (c.pose === 'sit') {
    hipY = L.ground - 50 * s;
    line(hipX, hipY, hipX + 30 * s, hipY, 10 * s, C.trousers); line(hipX + 30 * s, hipY, hipX + 32 * s, L.ground, 9 * s, C.trousers);
    line(hipX + 32 * s, L.ground - 2 * s, hipX + 42 * s, L.ground - 2 * s, 6 * s, C.ink);
    shX = hipX + c.lean * 16 * s; shY = hipY - 58 * s + c.lean * 4 * s;
  } else {
    hipY = L.ground - 64 * s; const sw = walking ? Math.sin(c.phase) * 14 * s : 0;
    line(hipX, hipY, hipX + sw, L.ground - 3 * s, 10 * s, C.trousers); line(hipX, hipY, hipX - sw, L.ground - 3 * s, 10 * s, C.trousers);
    shX = hipX; shY = hipY - 60 * s - (walking ? Math.abs(Math.sin(c.phase)) * 2 * s : 0);
  }
  line(hipX, hipY, shX, shY, 28 * s, C.shirt);
  // ID badge on a lanyard
  rrect(shX + 2 * s, shY + 22 * s, 9 * s, 12 * s, 2 * s, '#ffffff');
  // arms: resting, or one waving goodbye
  if (c.wave > 0) { const a = Math.sin(R.t * 9) * 0.4; line(shX + 6 * s, shY + 4 * s, shX + 24 * s, shY - 20 * s, 8 * s, C.shirt);
    line(shX + 24 * s, shY - 20 * s, shX + 24 * s + Math.sin(a) * 18 * s, shY - 20 * s - Math.cos(a) * 18 * s, 7 * s, C.chapSkin); }
  else if (c.pose === 'sit') { line(shX + 6 * s, shY + 6 * s, hipX + 24 * s, hipY - 6 * s, 8 * s, C.shirt); circle(hipX + 26 * s, hipY - 6 * s, 4.5 * s, C.chapSkin); }
  else { const sw = walking ? Math.sin(c.phase) * 10 * s : 0; line(shX + 4 * s, shY + 6 * s, shX + 6 * s - sw, shY + 52 * s, 8 * s, C.shirt); circle(shX + 6 * s - sw, shY + 55 * s, 4.5 * s, C.chapSkin); }
  const hx = shX + (c.pose === 'sit' ? c.lean * 4 * s : 0), hy = shY - 26 * s;
  line(shX, shY - 2 * s, hx, hy + 12 * s, 8 * s, C.chapSkin);
  circle(hx, hy, 17 * s, C.chapSkin);
  g.fillStyle = C.chapHair; g.beginPath(); g.arc(hx - 1 * s, hy - 2 * s, 18 * s, Math.PI * 0.95, Math.PI * 2.02); g.fill();
  const fx = hx + 5 * s, ink = '#1f1f1f';
  circle(fx - 4 * s, hy + 1 * s, 1.9 * s, ink); circle(fx + 4 * s, hy + 1 * s, 1.9 * s, ink);
  g.strokeStyle = ink; g.lineWidth = 1.6 * s; g.beginPath(); g.moveTo(fx - 4 * s, hy + 8 * s); g.quadraticCurveTo(fx, hy + 11 * s, fx + 4 * s, hy + 8 * s); g.stroke();
}

// for tests: the visit and the state of a run
window.__tldr = { VISIT, CONFIG, get R() { return R; }, get G() { return G; }, step: dt => update(dt), pick: i => { const b = choicesEl.querySelectorAll('.cb')[i]; if (b) pick(b); }, begin };
