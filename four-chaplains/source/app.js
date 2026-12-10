/* The Four Chaplains: five scenes on the USAT Dorchester, 3 February 1943. The player is each chaplain in turn and chooses
   who to go to and what to do. Nothing changes how the night ends: what you carry only empties, the deck tilts in real
   time, the goal changes from "Get to the boats." to "Stay.", and there is no score. Nothing is stored but the settings
   the core keeps (which sections are open). Idea by S. Katz and Dave Schwartz; built by Dave Schwartz with Claude. */

/* ---------- the chaplains and the prayers (traditional English, public domain) ---------- */
const CH={
 fox:{name:'George L. Fox',role:'a Methodist minister',pr:'lord'},
 goode:{name:'Alexander D. Goode',role:'a rabbi',pr:'shema'},
 poling:{name:'Clark V. Poling',role:'a minister of the Reformed Church in America',pr:'ps23'},
 wash:{name:'John P. Washington',role:'a Catholic priest',pr:'hail'}};
const PR={
 shema:{name:'the Shema',text:'“Hear, O Israel: the Lord our God, the Lord is one.”'},
 lord:{name:'the Lord’s Prayer',text:'“Our Father, who art in heaven, hallowed be thy name; thy kingdom come; thy will be done, on earth as it is in heaven.”'},
 hail:{name:'the Hail Mary',text:'“Hail Mary, full of grace, the Lord is with thee… Holy Mary, Mother of God, pray for us sinners, now and at the hour of our death. Amen.”'},
 ps23:{name:'Psalm 23',text:'“The Lord is my shepherd; I shall not want… Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me.”'}};
const FAITH={cath:'hail',jew:'shema',prot:'lord'};
const ALL4=['shema','lord','hail','ps23'];

/* ---------- the men (made-up composites, apart from John J. Mahoney; draft lines for S. Katz to correct) ---------- */
const MEN={
 eddie:{name:'Eddie',faith:'prot',need:'fear',desc:'On his bunk, not moving',says:'Eddie sits on his bunk in the dark with one boot on. “I can’t find the other one,” he says, and doesn’t look for it.'},
 sal:{name:'Sal',faith:'cath',need:'own',desc:'Calling for a priest',says:'Sal is pushing the wrong way through the crowd. “Is there a priest? Somebody get a priest.”'},
 walt:{name:'Walt',faith:'none',need:'alone',desc:'Against the bulkhead, arms folded',says:'Walt sits against the bulkhead with his arms folded. “Leave me alone. I’ll go when I go.”'},
 morris:{name:'Morris',faith:'jew',need:'cold',desc:'Shaking in his shirt sleeves',says:'Morris is at the foot of the ladder in his shirt sleeves, shaking. His coat is somewhere back in the dark.'},
 joe:{name:'Joe',faith:'cath',need:'fear',desc:'Stopped in the middle of the passageway',says:'Joe has stopped in the middle of the passageway with his eyes shut. Men shove past him on both sides.'},
 hank:{name:'Hank',faith:'prot',need:'cold',desc:'Bareheaded, ice on his collar',says:'Hank comes back down from the deck, bareheaded, spray frozen on his collar. “It’s cold enough up there to kill you,” he says.'},
 mahoney:{name:'John J. Mahoney',faith:'none',need:'cold',real:true,desc:'Turning back for his gloves',says:'John J. Mahoney stops beside you. He has left his gloves in his cabin, and he turns to go back for them.',
  over:{warm:{then:'Mahoney pulls on {item}, but his bare hands are already stiff with cold.'},stay:{then:'You stay with Mahoney for a moment in the crush.'},
   pray:{then:'Mahoney bows his head while you pray.'},silent:{then:'You put a hand on Mahoney’s arm.'},point:{then:'You point toward the boat deck. Mahoney nods.'}}},
 leo:{name:'Leo',faith:'jew',need:'nojacket',desc:'No life jacket',says:'Leo holds out his empty hands. He slept in his clothes, but his life jacket is somewhere below.'},
 frank:{name:'Frank',faith:'prot',need:'fear',desc:'Can’t work the straps',says:'Frank stands by the locker with a life jacket in his hands. His fingers won’t work the straps.'},
 arnie:{name:'Arnie',faith:'none',need:'nojacket',desc:'No life jacket, waving off help',says:'Arnie has no life jacket and isn’t asking for one. “Give them to the ones who can’t swim,” he says.',
  over:{jacket:{then:'Arnie looks at the jacket, then at you. “I told you. Give it to somebody who can’t swim.” He pushes it back into your hands.',keep:true}}},
 tom:{name:'Tom',faith:'cath',need:'own',desc:'Asking for a priest',says:'Tom grabs your sleeve. “Are you the priest? I need the priest.”'},
 ray:{name:'Ray',faith:'prot',need:'cold',desc:'A life jacket, and only an undershirt under it',says:'Ray has a life jacket on and nothing under it but an undershirt. His teeth are chattering too hard to talk.'},
 benny:{name:'Benny',faith:'jew',need:'nojacket',desc:'At the back of the line',says:'Benny is at the back of the line for the locker. “Are there any left?”'},
 pete:{name:'Pete',faith:'cath',need:'nojacket',desc:'Every locker empty',says:'Pete has been to every locker on this deck. “They’re empty,” he says. “All of them.”'},
 danny:{name:'Danny',faith:'none',need:'nojacket',desc:'Trying not to look afraid',says:'Danny is nineteen, maybe. He has no life jacket, and he is trying hard not to look afraid.'},
 gus:{name:'Gus',faith:'prot',need:'nojacket',desc:'Up from below, no life jacket',says:'Gus comes up the ladder from below with no life jacket.'},
 kid:{name:'A soldier at the rail',faith:'prot',need:'rail',desc:'Gripping the rail',says:'A soldier grips the rail. Below, men are in the water, and rafts are drifting away from the ship. “I can’t swim,” he says.',otherLine:'The soldier at the rail climbs over without you.'},
 kneel:{name:'A man on his knees',faith:'none',need:'ask',desc:'Kneeling on the tilted deck',says:'A man you don’t know kneels on the tilted deck. “Pray for us,” he says. “Any of you.”',otherLine:'The man on his knees prays alone.'}};

/* ---------- the scenes. Which chaplain is in which scene is a design choice, except Goode and the gloves. ---------- */
const SCENES=[
 {id:'below',title:'Below Deck',ch:'fox',base:3,
  intro:'The torpedo hit below the waterline. The lights are out, the air smells of oil and steam, and men are pushing toward the ladders in the dark.',
  items:[['coat','Your overcoat','warm'],['scarf','Your wool scarf','warm'],['light','Your flashlight','light']],
  beats:[{men:['eddie','sal']},{men:['walt','morris']}]},
 {id:'passage',title:'The Passageway',ch:'goode',base:8,
  intro:'The passageway to the deck is packed. Someone is shouting about the boats. Up top, the wind is below freezing.',
  items:[['cap','Your wool cap','warm'],['gloves','Your gloves','warm',1]],
  beats:[{men:['joe','hank']},{men:['mahoney'],gloves:true}]},
 {id:'locker',title:'The Life-Jacket Locker',ch:'poling',base:13,
  intro:'You have opened a locker of life jackets and are handing them out, to anyone, whatever his faith. The line keeps coming.',
  items:[['j1','A life jacket from the locker','jacket'],['j2','A life jacket from the locker','jacket'],['j3','A life jacket from the locker','jacket']],
  beats:[{men:['leo','frank']},{men:['arnie','tom']},{men:['ray','benny']}]},
 {id:'last',title:'The Last Jackets',ch:'wash',base:18,
  intro:'There is one life jacket left in the locker. After that there are none.',
  items:[['j4','The last life jacket in the locker','jacket']],
  beats:[{men:['pete','danny']},{men:['@left','gus'],own:true}]},
 {id:'deck',title:'The Deck',ch:'all',base:24,
  intro:'The four of you are together on the deck. It slopes so far now that men are sliding. Boats have gone over, and rafts are in the water.',
  items:[],beats:[{men:['kid','kneel']}],last:true}];

/* ---------- what the men do next, by what they need and what you did ---------- */
const R={
 cold:{warm:'{N} puts on {item}. His hands stop shaking enough to take the ladder, and he goes up.',
  light:'{N} takes {item}, finds the ladder in its beam, and goes, still in his shirt sleeves.',
  jacket:'{N} buckles on the life jacket with stiff fingers and moves toward the boats.',
  stay:'You stand beside {N}, your shoulder against his. He stops shaking for a moment. Then the deck lurches, and the crowd carries him up.',
  pray:'{N} doesn’t answer, but he stands, and goes with the men going up.',
  silent:'You keep a hand on his arm. {N} stays where he is, shaking.',
  point:'{N} nods and goes where you point, with nothing more on than he had.'},
 fear:{warm:'{N} takes {item} but doesn’t put it on. He holds it like something to hang on to, and doesn’t move.',
  light:'In the beam of {item}, {N} can see the way out. He gets up and goes.',
  jacket:'You buckle the life jacket onto {N} yourself. He lets you, like a child. Then he moves.',
  stay:'You sit down next to {N}. Neither of you speaks. After a while he gets up, and so do you.',
  prayHis:'{N} knows the words. He says them with you, and then he moves.',
  prayMine:'{N} listens with his eyes shut. When you finish, he still doesn’t move.',
  silent:'{N} holds on back. He is still holding on when the men behind you pull him toward the ladder.',
  point:'{N} looks where you point and shakes his head. He doesn’t move.'},
 own:{warm:'{N} takes {item}, but it isn’t what he asked for. He keeps looking past you.',
  light:'{N} takes {item} and uses it to look for the one he asked for.',
  jacket:'{N} lets you put the life jacket on him, still looking past you for the one he asked for.',
  stay:'You stay with {N}. “You’re not the one I asked for,” he says. “Stay anyway.” He doesn’t move.',
  prayHis:'{N} says the words with you. Then he lets you lead him toward the ladder.',
  prayMine:'{N} listens. “That’s not ours,” he says, and then, “Thanks.” He goes.',
  silent:'{N} keeps asking for someone who isn’t here.',
  point:'{N} goes where you point, to look for the one he asked for.'},
 alone:{warm:'{N} pushes {item} back at you. “Keep it.”',
  light:'{N} takes {item} without a word and goes.',
  jacket:'{N} looks at the life jacket a long time, then takes it. He doesn’t say thank you. He goes.',
  stay:'You stay a little way off. {N} doesn’t tell you to go. When he moves, he looks back once to see if you are coming.',
  prayMine:'“Not for me,” {N} says, and turns his face away.',
  silent:'Neither of you speaks. After a while {N} says, “All right,” and goes up with you as far as the ladder.',
  point:'{N} goes where you point without a word.'},
 nojacket:{jacket:'{N} gets the life jacket on and buckles it, and goes to the rail with the others.',
  warm:'{N} takes {item}. It won’t hold him up in the water, and you both know it. He goes to look for a life jacket.',
  light:'{N} takes {item} and goes to look for a life jacket.',
  stay:'You stay with {N} while men with life jackets go past. He doesn’t ask you for yours.',
  pray:'{N} listens with his eyes shut. When you finish, he still has no life jacket.',
  silent:'{N} looks at the locker, and at you.',
  point:'You point to the rafts on the far side. {N} goes over the side to reach one.'},
 rail:{stay:'You stand beside him at the rail. When the deck tips again, he climbs over and drops into the water.',
  prayHis:'He says amen, climbs over the rail, and is gone.',
  prayMine:'He says amen, climbs over the rail, and is gone.',
  silent:'You hold his arm. He holds on to the rail and does not let go.',
  point:'You point down to a raft. He jumps for it.'},
 ask:{stay:'You stay with him. He stays on his knees, and so do you.',
  prayMine:'He says amen to all of it, in each of your words.',
  silent:'He waits for a prayer. None comes in words. He bows his head anyway.',
  point:'You point to the rafts. He shakes his head. “I’ll stay with you,” he says.'}};

/* ---------- the history (from the sources under Learn the Ideas) ---------- */
const HIST=[
 'The USAT Dorchester was carrying about 900 men to Greenland when the German submarine U-223 torpedoed it just after midnight on 3 February 1943. It sank in under 30 minutes. 230 survived. Accounts give 902 or 904 aboard.',
 'Survivors told of four army chaplains: George L. Fox, a Methodist minister; Alexander D. Goode, a rabbi; Clark V. Poling, a minister of the Reformed Church in America; and John P. Washington, a Catholic priest. They calmed men, helped them to the deck and handed out life jackets. When the life jackets ran out, they gave away their own.',
 'John J. Mahoney turned back to his cabin for his gloves. Goode stopped him and gave him his own, saying, “Never mind. I have two pairs.” Mahoney survived, and accounts say he realized later that Goode had no second pair.',
 'The last some survivors saw of the four, they stood on the slanting deck with their arms linked, praying. Some remembered them singing. Accounts differ, so the game shows both.',
 'All four were awarded the Distinguished Service Cross and the Purple Heart in December 1944, and a one-time Four Chaplains Medal followed in 1961. Four Chaplains Day is kept on 3 February.',
 'In this game, which chaplain is in which scene is a choice made for the game, except Goode and the gloves. The other men are made up. The chaplains say only words survivors reported, or prayers from their traditions.'];

const lc=t=>t?t[0].toLowerCase()+t.slice(1):'';
const nm=m=>m.name.startsWith('A ')?'him':m.name;
const fill=(t,m,item)=>t.replace(/\{N\}/g,m.name).replace(/\{item\}/g,lc(item||''));
const chOf=sc=>sc.ch==='all'?null:CH[sc.ch];
const reduceMo=matchMedia('(prefers-reduced-motion: reduce)').matches;

let S=null,tiltT=0,quietT=[];

function newState(){
  const items=[];
  SCENES.forEach((sc,si)=>sc.items.forEach(([id,label,kind,from])=>items.push({id,label,kind,si,from:from||0,gone:false})));
  return{sc:0,beat:0,man:null,other:null,items,ownGone:false,goal:'Get to the boats.',log:[],left:null,angle:SCENES[0].base,t0:Date.now(),done:false};
}
function show(id){for(const k of['fcStart','fcGame','fcEnd'])$(k).hidden=k!==id}
function lift(el){reveal(el);try{el.scrollIntoView({block:'nearest',behavior:reduceMo?'auto':'smooth'})}catch(e){}}

/* ---------- the picture: a ship in simple shapes, tilting and settling; the lamp shows where you are ---------- */
const WHERE={below:[176,138],passage:[132,104],locker:[226,104],last:[252,104],deck:[180,86]};
function stars(){let s='';for(let i=0;i<22;i++)s+=`<circle class="star" cx="${(hash(i*3+1)*360).toFixed(1)}" cy="${(hash(i*7+2)*80).toFixed(1)}" r="${(0.6+hash(i*5)*0.8).toFixed(2)}"/>`;return s}
function hash(n){const x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
function drawScene(){
  if(!S)return;const sc=SCENES[S.sc],a=S.angle,sink=Math.max(0,(a-3)*1.1),quiet=S.done;
  const [lx,ly]=WHERE[sc.id];
  let figs='';
  if(sc.id==='deck'){
    const xs=[150,170,190,210];figs=xs.map(x=>`<circle class="fig" cx="${x}" cy="74" r="3.2"/><rect class="fig" x="${x-3}" y="77" width="6" height="9" rx="2"/>`).join('')+
      (S.linked?`<path class="arms" d="M150 80 L210 80"/>`:'');
  }else figs=`<circle class="lamp" cx="${lx}" cy="${ly}" r="9" opacity=".25"/><circle class="lamp" cx="${lx}" cy="${ly}" r="3.4"/>`;
  $('fcScene').innerHTML=`<title id="fcSceneTitle">${esc(sceneLabel())}</title>
  <rect class="sky" x="0" y="0" width="360" height="200"/><rect class="sky2" x="0" y="0" width="360" height="60" opacity=".6"/>${stars()}
  <g id="fcShip" style="transform:translateY(${sink.toFixed(1)}px) rotate(${a.toFixed(1)}deg);transform-origin:180px 128px">
   <polygon class="hull" points="34,112 326,112 306,150 56,150"/>
   <rect class="deck" x="34" y="108" width="292" height="5"/>
   <rect class="house" x="104" y="86" width="152" height="22" rx="2"/>
   <rect class="house" x="136" y="70" width="88" height="16" rx="2"/>
   <rect class="hull" x="190" y="46" width="16" height="24"/>
   <rect class="deck" x="70" y="96" width="30" height="12" rx="2"/><rect class="deck" x="262" y="96" width="30" height="12" rx="2"/>
   <ellipse class="boat" cx="85" cy="94" rx="16" ry="4"/><ellipse class="boat" cx="277" cy="94" rx="16" ry="4"/>
   ${figs}
  </g>
  <rect class="sea" x="0" y="140" width="360" height="60"/>
  <path class="foam" d="M0 146 q20 -4 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0"/>
  <rect class="dim" x="0" y="0" width="360" height="200"/>`;
  $('fcScene').classList.toggle('quiet',quiet);
}
function sceneLabel(){if(!S)return'';const sc=SCENES[S.sc];
  return S.done?'The ship, nearly gone under, at night. The four chaplains stand on the deck with their arms linked.':
    `The Dorchester at night, leaning ${S.angle<10?'a little':S.angle<18?'hard':'very far'} to one side. ${sc.id==='deck'?'Four figures stand on the deck.':'A small light shows where you are: '+sc.title.toLowerCase()+'.'}`}
/* the deck tilts in real time, whatever you choose: a little more every few seconds, up to the next scene's angle */
function startTilt(){stopTilt();tiltT=setInterval(()=>{if(!S||S.done)return;const sc=SCENES[S.sc],cap=sc.base+5.5;
  if(S.angle<cap){S.angle=Math.min(cap,S.angle+(reduceMo?0.6:0.15));const sh=$('fcShip');
    if(sh)sh.style.transform=`translateY(${Math.max(0,(S.angle-3)*1.1).toFixed(1)}px) rotate(${S.angle.toFixed(1)}deg)`}},reduceMo?4000:1000)}
function stopTilt(){clearInterval(tiltT);tiltT=0}

/* ---------- a scene and its beats ---------- */
function startGame(){S=newState();$('fcNotes').value='';$('fcSaveMsg').textContent='';show('fcGame');
  $('fcLeaveBox').hidden=false;$('fcQuiet').hidden=true;$('fcAfterBox').hidden=true;$('fcLinkBox').hidden=true;$('fcBeat').hidden=false;
  setGoal('Get to the boats.',true);startScene(0)}
function setGoal(t,quietly){S.goal=t;txt('fcGoal',t);if(!quietly)say('The goal changes: '+t)}
function startScene(i){
  S.sc=i;S.beat=0;const sc=SCENES[i],c=chOf(sc);S.angle=Math.max(S.angle,sc.base);
  txt('fcWhere',`Scene ${i+1} of ${SCENES.length}: ${sc.title}`);
  txt('fcWho',c?`You are ${c.name}, ${c.role}.`:'You are all four: Fox, Goode, Poling and Washington.');
  txt('fcIntro',sc.intro);drawScene();renderCarry();startTilt();renderBeat(true);
  lift($('fcWhere'));
}
function givable(){const sc=SCENES[S.sc],b=sc.beats[S.beat];
  const L=S.items.filter(it=>it.si===S.sc&&!it.gone&&S.beat>=it.from);
  if(b.own&&!S.ownGone)L.push({id:'own',label:'Your own life jacket',kind:'jacket',own:true});
  return L}
function renderCarry(){const sc=SCENES[S.sc];let h;
  if(sc.id==='deck')h='<li><s>Your life jackets, all four</s> <span class="sr">(given)</span></li><li class="worn">Nothing else. Everything you carried tonight is given.</li>';
  else{h=S.items.filter(it=>it.si===S.sc).map(it=>`<li>${it.gone?`<s>${esc(it.label)}</s> <span class="sr">(given)</span>`:esc(it.label)}</li>`).join('');
    h+=S.ownGone?'<li><s>Your own life jacket</s> <span class="sr">(given)</span></li>':'<li>Your own life jacket <span class="worn">(you’re wearing it)</span></li>'}
  $('fcCarryList').innerHTML=h;
}
function manOf(id){if(id==='@left')return S.left?{...MEN[S.left],again:true}:MEN.danny;return MEN[id]}
function renderBeat(first){
  const sc=SCENES[S.sc],b=sc.beats[S.beat];S.man=null;S.other=null;
  $('fcResult').hidden=true;$('fcNextBox').hidden=true;closeSub();$('fcActs').hidden=true;
  const men=b.men.map(manOf);
  if(men.length===1){S.man=men[0];S.manId=b.men[0];txt('fcSay',men[0].says);$('fcMen').innerHTML='';openActs();if(!first)lift($('fcSay'));say(men[0].says);return}
  txt('fcSay',S.beat===0&&first?'Two men are near you. Who do you go to?':'Two more. Who do you go to?');
  $('fcMen').innerHTML=men.map((m,k)=>`<button type="button" class="fc-man" data-man="${k}"><b>${esc(m.again?m.name+', still here':m.name)}</b><span>${esc(m.again?'Still no life jacket':m.desc)}</span></button>`).join('');
  if(!first)lift($('fcSay'));say('Two men are near you: '+men.map(m=>m.name+', '+(m.again?'still here':m.desc.toLowerCase())).join('; and ')+'. Who do you go to?');
}
function goTo(k){const sc=SCENES[S.sc],b=sc.beats[S.beat],ids=b.men,id=ids[k];
  S.man=manOf(id);S.manId=id==='@left'?S.left:id;const o=ids[1-k];S.other=manOf(o);S.otherId=o==='@left'?S.left:o;
  if(sc.id==='last'&&S.beat===0)S.left=S.otherId;
  $('fcMen').innerHTML='';txt('fcSay',S.man.again?againLine(S.man):S.man.says);
  openActs();lift($('fcSay'));say(($('fcSay').textContent)+' What do you do?')}
function againLine(m){const j=S.items.find(x=>x.id==='j4');return `${m.name} is still here, still without a life jacket. ${j&&!j.gone?'There is one left in the locker.':'The locker is empty.'}`}
function openActs(){const L=givable(),gb=document.querySelector('[data-act="give"]');
  gb.disabled=!L.length;gb.textContent=L.length?'Give':'Give (nothing left)';
  $('fcActs').hidden=false;const f=$('fcActs').querySelector('button:not(:disabled)');if(f)f.focus({preventScroll:true})}
function closeSub(){$('fcSub').hidden=true;$('fcSub').innerHTML='';document.querySelectorAll('[data-act][aria-expanded]').forEach(b=>b.setAttribute('aria-expanded','false'))}
function act(a){
  if(!S||!S.man)return;
  if(a==='give'||a==='pray'){const open=$('fcSub').hidden||$('fcSub').dataset.kind!==a;closeSub();if(!open)return;
    const sub=$('fcSub');sub.dataset.kind=a;let h='';
    if(a==='give'){h='<p>Give him:</p><div class="fc-col">'+givable().map(it=>`<button type="button" class="btn" data-give="${esc(it.id)}">${esc(it.label)}</button>`).join('')+'</div>'}
    else{const sc=SCENES[S.sc],c=chOf(sc),his=FAITH[S.man.faith];
      const mine=c?`In your words: ${PR[c.pr].name}`:'Each of you in your own words';
      h='<p>Pray:</p><div class="fc-col">';
      if(c&&his===c.pr)h+=`<button type="button" class="btn" data-pray="his">In your words, which are his too: ${esc(PR[his].name)}</button>`;
      else{h+=`<button type="button" class="btn" data-pray="mine">${esc(mine)}</button>`;
        h+=his?`<button type="button" class="btn" data-pray="his">In his words: ${esc(PR[his].name)}</button>`:'<p>He has no prayer of his own that he asks for.</p>'}
      h+='</div>'}
    sub.innerHTML=h;sub.hidden=false;document.querySelector(`[data-act="${a}"]`).setAttribute('aria-expanded','true');
    const f=sub.querySelector('button');if(f)f.focus();return}
  resolve(a)}
function prayLines(keys){return keys.map(k=>`<span class="fc-pr">${esc(PR[k].text)}</span>`).join('')}
function resolve(a,arg){
  const sc=SCENES[S.sc],b=sc.beats[S.beat],m=S.man,c=chOf(sc),T=R[m.need]||R.cold;
  let you='',then='',extra=[],prayHtml='',prayTxt='',item=null,keep=false;
  if(a==='give'){item=givable().find(it=>it.id===arg);if(!item)return;
    you=`You give ${nm(m)} ${lc(item.label)}.`;
    const kind=item.kind,ov=m.over&&m.over[kind];
    if(m.real&&item.id==='gloves'){then='Mahoney takes the gloves and goes up toward the boat deck.';you='You hand Mahoney your gloves. “Never mind. I have two pairs.”'}
    else if(ov){then=fill(ov.then,m,item.label);keep=!!ov.keep}
    else then=fill(T[kind]||T.warm||T.jacket,m,item.label);
    if(!keep){if(item.own){S.ownGone=true}else{const it=S.items.find(x=>x.id===item.id);it.gone=true}}
    else you=`You hold out ${lc(item.label)} to ${nm(m)}.`}
  else if(a==='pray'){const sub=arg;let keys;
    if(!c)keys=sub==='his'&&FAITH[m.faith]?[FAITH[m.faith]]:ALL4;
    else keys=[sub==='his'?FAITH[m.faith]:c.pr];
    you=!c&&sub!=='his'?'The four of you pray, each in your own words:':`You pray ${sub==='his'&&(!c||FAITH[m.faith]!==c.pr)?'in his words':'in your words'}, ${PR[keys[0]].name}${keys.length>1?' and the others':''}:`;
    prayHtml=prayLines(keys);prayTxt=keys.map(k=>PR[k].text).join(' ');
    const ov=m.over&&m.over.pray;then=ov?ov.then:fill(T[sub==='his'?'prayHis':'prayMine']||T.pray||T.prayMine||'',m)}
  else if(a==='stay'){you=`You stay with ${nm(m)}.`;then=m.over&&m.over.stay?m.over.stay.then:fill(T.stay,m)}
  else if(a==='silent'){you='You say nothing, and hold on.';then=m.over&&m.over.silent?m.over.silent.then:fill(T.silent,m)}
  else if(a==='point'){you=sc.id==='deck'?'You point the way to the rafts.':S.sc===0?'You point the way to the ladder and the boat deck.':'You point the way to the boats and rafts.';then=m.over&&m.over.point?m.over.point.then:fill(T.point,m)}
  if(!then)then=fill(R.cold[a]||'',m);
  /* the history decides these two */
  if(b.gloves){const g=S.items.find(x=>x.id==='gloves');if(!g.gone){g.gone=true;
    extra.push('Mahoney starts back toward his cabin for his gloves. You stop him and pull off your own. “Never mind. I have two pairs.” He takes them and goes up.')}}
  let ownToOther=false;
  if(b.own&&!S.ownGone){S.ownGone=true;const got=item&&item.kind==='jacket'&&!keep;
    ownToOther=got&&!!S.other;extra.push(got?`The locker is empty now. You take off your own life jacket and put it on ${S.other?S.other.name:'the next man without one'}.`:`The locker is empty. You take off your own life jacket and put it on ${nm(m)}.`)}
  if(b.own){extra.push('Around you, Fox, Goode and Poling are taking off their life jackets too, and putting them on other men.')}
  const oLine=S.other&&!ownToOther?(S.other.otherLine||`${S.other.name} goes on without you.`):'';
  const otherTxt=[oLine,a==='stay'&&sc.id!=='deck'?'Others pass you in the dark.':''].filter(Boolean).join(' ');
  const r=$('fcResult');
  r.innerHTML=`<p class="you">${esc(you)}</p>${prayHtml?'<p>'+prayHtml+'</p>':''}<p>${esc(then)}</p>${extra.map(e=>`<p>${esc(e)}</p>`).join('')}${otherTxt?`<p class="hist">${esc(otherTxt)}</p>`:''}`;
  S.log.push({scene:sc.title,who:c?c.name:'All four',man:m.again?m.name+' (again)':m.name,says:S.man.again?`${m.name} is still here, still without a life jacket.`:m.says,you,pray:prayTxt,then,extra:extra.slice(),other:otherTxt});
  closeSub();$('fcActs').hidden=true;r.hidden=false;renderCarry();S.angle+=1.2;drawScene();
  if(S.ownGone&&S.goal!=='Stay.')setGoal('Stay.');
  const last=sc.last;$('fcNextBox').hidden=last;$('fcLinkBox').hidden=!last;
  say([you,prayTxt,then,...extra,otherTxt].filter(Boolean).join(' ')+(S.goal==='Stay.'&&b.own?' The goal is now: Stay.':''));
  lift(r);setTimeout(()=>{const n=last?$('fcLink'):$('fcNext');if(n)n.focus({preventScroll:true})},50);
}
function next(){const sc=SCENES[S.sc];
  if(S.beat+1<sc.beats.length){S.beat++;S.angle+=0.6;drawScene();renderBeat(false)}
  else if(S.sc+1<SCENES.length)startScene(S.sc+1)}

/* ---------- the end: the four link arms, the screen goes quiet ---------- */
function linkArms(){
  S.linked=true;S.done=true;stopTilt();S.angle=30;$('fcLinkBox').hidden=true;$('fcBeat').hidden=true;$('fcCarry').hidden=true;$('fcIntro').hidden=true;
  txt('fcWho','');drawScene();
  const lines=['The four of you link arms.',...ALL4.map(k=>'@'+k),'Some who were in the water remember the four praying. Some remember singing.','The ship goes under.'];
  const q=$('fcQuiet');q.innerHTML=lines.map(l=>l[0]==='@'?`<p class="fc-ln">${prayLines([l.slice(1)])}</p>`:`<p class="fc-ln">${esc(l)}</p>`).join('');q.hidden=false;
  const ps=[...q.querySelectorAll('.fc-ln')],gap=reduceMo?0:2200;
  ps.forEach((p,i)=>quietT.push(setTimeout(()=>p.classList.add('on'),gap*i+(reduceMo?0:300))));
  quietT.push(setTimeout(()=>{$('fcAfterBox').hidden=false;$('fcAfter').focus({preventScroll:true})},gap*ps.length+(reduceMo?0:800)));
  say('The four of you link arms, and pray. '+ALL4.map(k=>PR[k].text).join(' ')+' Some remember singing. The ship goes under.');
  lift($('fcScene'));
}
function clearQuiet(){quietT.forEach(clearTimeout);quietT=[]}
function showEnd(){clearQuiet();stopTilt();
  $('fcHist').innerHTML=HIST.map(p=>`<p>${esc(p)}</p>`).join('');
  $('fcRecList').innerHTML=S.log.map((e,i)=>`<div class="fc-rec"><p class="rn">${esc(e.scene)}: ${esc(e.who)}</p>`+
    `<p class="rs">${esc(e.says)}</p><p><i>${esc(e.you)}</i>${e.pray?' '+esc(e.pray):''}</p><p>${esc(e.then)}</p>${e.extra.map(x=>`<p>${esc(x)}</p>`).join('')}${e.other?`<p class="rs">${esc(e.other)}</p>`:''}</div>`).join('')+
    `<div class="fc-rec"><p class="rn">The Deck: All four</p><p>The four of you linked arms and prayed.</p></div>`;
  show('fcEnd');lift($('fcEnd'));say('What happened. Then your night, written out, and three questions.');
  const h=$('fcEnd').querySelector('h3');if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
}
function recordText(){
  const L=[],d=new Date(),M=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  L.push('The Four Chaplains: your night','',`Saved: ${d.getDate()} ${M[d.getMonth()]} ${d.getFullYear()}`,'','What happened','');
  for(const p of HIST)L.push(p,'');
  L.push('Your night','');
  for(const e of S.log){L.push(`${e.scene} (${e.who})`,e.says,e.you+(e.pray?' '+e.pray:''),e.then);for(const x of e.extra)L.push(x);if(e.other)L.push(e.other);L.push('')}
  L.push('The Deck (all four)','The four of you linked arms and prayed.','',
    'Questions to take with you',
    '1. What did you want the game to let you do, and what did you feel when it wouldn’t?',
    '2. When does giving yourself away serve the person in front of you, and when does it cost them a chaplain tomorrow?',
    '3. Four traditions, one deck: what did it ask of you to pray in someone else’s words, or to stay silent in yours?','');
  const n=$('fcNotes').value.trim();if(n)L.push('My notes',n,'');
  L.push(`Idea by S. Katz and Dave Schwartz. Built by Dave Schwartz with Claude. The Four Chaplains ${SPEC.version} (draft).`);
  return L.join('\n');
}
function goStart(){stopTilt();clearQuiet();S=null;show('fcStart');const b=$('fcBegin');lift(b);b.focus({preventScroll:true})}

/* ---------- start-up ---------- */
APP.onStart=()=>{
  if(reduceMo)document.documentElement.classList.add('slow');
  $('fcHistRef').innerHTML=HIST.map(p=>`<p>${esc(p)}</p>`).join('')+'<p>The sources are listed, with links, under About, in Learn the Ideas.</p>';
  $('fcBegin').addEventListener('click',startGame);
  $('fcMen').addEventListener('click',e=>{const b=e.target.closest('[data-man]');if(b)goTo(+b.dataset.man)});
  document.querySelectorAll('[data-act]').forEach(b=>b.addEventListener('click',()=>act(b.dataset.act)));
  $('fcSub').addEventListener('click',e=>{const g=e.target.closest('[data-give]'),p=e.target.closest('[data-pray]');
    if(g)resolve('give',g.dataset.give);else if(p)resolve('pray',p.dataset.pray)});
  $('fcNext').addEventListener('click',next);
  $('fcLink').addEventListener('click',linkArms);
  $('fcAfter').addEventListener('click',showEnd);
  twoTap('fcLeave','Tap again to leave',goStart);
  $('fcAgain').addEventListener('click',()=>{startGame()});
  $('fcSave').addEventListener('click',()=>{if(!S)return;saveFile('the-four-chaplains-my-night.txt',new Blob([recordText()],{type:'text/plain;charset=utf-8'}),$('fcSaveMsg'))});
  document.addEventListener('visibilitychange',()=>{if(!S||S.done)return;document.hidden?stopTilt():startTilt()});
};
