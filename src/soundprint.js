const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];

const questions=[
  {id:'gesture',label:'THE GESTURE',question:'What kind of physical response keeps you playing?',aside:'Think about your hands before you think about genre.',options:[
    {id:'resist',title:'Something to push against',desc:'I like resistance, leverage, and a little physical negotiation.',scores:{strings:2,air:2,fretted:1}},
    {id:'fast',title:'Immediate and fast',desc:'I want the instrument to react the instant I think the note.',scores:{keys:2,electronic:2,percussion:1}},
    {id:'rebound',title:'Spring and rebound',desc:'I like motion that gives something back to me.',scores:{percussion:3,keys:1}},
    {id:'shape',title:'Continuous control',desc:'I want to shape what happens after the note begins.',scores:{strings:3,air:2,electronic:1}}
  ]},
  {id:'sound',label:'THE SOUND',question:'Which kind of note makes you lean closer?',aside:'Choose the sound you would miss if it disappeared from a record.',options:[
    {id:'wood',title:'Wood and air',desc:'Complex, imperfect, close enough to hear the room around it.',scores:{strings:2,fretted:2,percussion:1}},
    {id:'metal',title:'Brass and projection',desc:'A centered tone that can cross a room without asking permission.',scores:{air:3}},
    {id:'harmonic',title:'Harmonic shimmer',desc:'Overtones, sustain, and the feeling that one note contains several.',scores:{fretted:3,keys:1,electronic:1}},
    {id:'synthetic',title:'A sound nobody has named yet',desc:'I want to design the instrument while I play it.',scores:{electronic:4,keys:1}}
  ]},
  {id:'role',label:'THE ROLE',question:'Where do you naturally sit inside the music?',aside:'There is no hierarchy here—only function and attention.',options:[
    {id:'line',title:'I carry the line',desc:'Melody, phrasing, and the emotional contour usually pull me in.',scores:{strings:2,air:2,fretted:1}},
    {id:'harmony',title:'I build the room underneath',desc:'Harmony, voicing, and structure are where I think.',scores:{keys:3,electronic:1,fretted:1}},
    {id:'pulse',title:'I organize time',desc:'The groove is the architecture; everything else lives inside it.',scores:{percussion:4,fretted:1}},
    {id:'texture',title:'I change the atmosphere',desc:'I notice density, space, layers, and what lives behind the melody.',scores:{electronic:3,keys:1,strings:1}}
  ]},
  {id:'room',label:'THE ROOM',question:'Where will this instrument spend most of its life?',aside:'Context changes what “the right instrument” means.',options:[
    {id:'quiet',title:'A quiet room at home',desc:'Volume control, intimacy, and the urge to play often matter most.',scores:{keys:2,electronic:2,fretted:1},room:'Home / intimate'},
    {id:'stage',title:'Rehearsals and stages',desc:'Projection, reliability, and a clear role in an ensemble.',scores:{air:2,fretted:2,percussion:2},room:'Stage / ensemble'},
    {id:'studio',title:'Recording and production',desc:'Repeatability, detail, and multiple colors from one setup.',scores:{electronic:2,keys:2,fretted:1},room:'Studio / production'},
    {id:'mixed',title:'Everywhere',desc:'It needs to travel between practice, rehearsal, and performance.',scores:{fretted:2,air:1,keys:1},room:'Flexible / mixed'}
  ]},
  {id:'discipline',label:'THE PRACTICE',question:'What relationship do you want with difficulty?',aside:'A good instrument can make practice easier—or make the right things harder.',options:[
    {id:'invite',title:'Invite me in',desc:'Low friction. I want to pick it up and make something immediately.',scores:{keys:2,fretted:2,electronic:1}},
    {id:'craft',title:'Give me a craft to grow into',desc:'I’m happy with a longer learning curve if the expressive ceiling is high.',scores:{strings:3,air:2}},
    {id:'physical',title:'Make it physical',desc:'Coordination, timing, and full-body engagement are part of the appeal.',scores:{percussion:4,air:1}},
    {id:'systems',title:'Let me build systems',desc:'I enjoy routing, layering, mapping, and designing a setup.',scores:{electronic:4,keys:1}}
  ]},
  {id:'tone',label:'THE COLOR',question:'Which word should describe the first five seconds?',aside:'This final choice becomes the tonal modifier on your Soundprint.',options:[
    {id:'warm',title:'Warm',desc:'Rounded edges, slower bloom, generous body.',scores:{strings:1,fretted:1,keys:1},tone:'Warm / rounded'},
    {id:'bright',title:'Bright',desc:'Fast attack, detail, cut, and precision.',scores:{air:1,percussion:1,fretted:1},tone:'Bright / articulate'},
    {id:'deep',title:'Deep',desc:'Weight, long tail, and a low center of gravity.',scores:{keys:1,percussion:1,electronic:1},tone:'Deep / weighted'},
    {id:'air',title:'Air',desc:'Openness, breath, movement, and space around the note.',scores:{air:1,strings:1,electronic:1},tone:'Air / open'}
  ]}
];
const familyCopy={
  strings:{title:'The Shaping Player',summary:'You seem to value a note that keeps changing after it begins. Bowed strings reward pressure, speed, contact point, and patience—continuous control rather than fixed attack.',response:'Continuous / tactile',recs:['Modern violin with moderate tension','Viola with broad upper register','Cello with quick speaking response']},
  keys:{title:'The Architectural Player',summary:'You think in layers, voicings, and immediate access to harmony. A responsive keyboard or piano gives you structure without slowing the idea down.',response:'Immediate / weighted',recs:['88-key weighted stage piano','Compact acoustic upright','Hybrid controller with expressive action']},
  fretted:{title:'The Harmonic Player',summary:'You’re drawn to attack, sustain, and the grain that sits between clean and imperfect. Fretted instruments give you direct contact with tone while staying flexible across rooms.',response:'Direct / harmonic',recs:['Semi-hollow electric guitar','Small-body acoustic','Long-scale electric bass']},
  air:{title:'The Projecting Player',summary:'Breath, resistance, and a focused column of sound appear central to how you want to phrase. Wind and brass instruments turn airflow into a very physical form of expression.',response:'Breath / resistant',recs:['Medium-bore trumpet','Warm tenor saxophone','Open-hole concert flute']},
  percussion:{title:'The Kinetic Player',summary:'You organize sound through motion and time. Percussion turns gesture into pulse and lets rebound, surface, and dynamics become part of the instrument itself.',response:'Rebound / physical',recs:['Compact maple drum kit','Hand percussion set','Mallet instrument with medium-hard response']},
  electronic:{title:'The Systems Player',summary:'You don’t only want to play a sound—you want to design the conditions that create it. Electronic instruments reward curiosity, mapping, layering, and repeatable experimentation.',response:'Programmable / immediate',recs:['Polyphonic performance synth','Semi-modular desktop system','Expressive pad + controller rig']}
};

let step=0; const answers={};
const stage=$('#question-stage'),intro=$('#soundprint-intro'),result=$('#soundprint-result'),status=$('#soundprint-status'),asideCopy=$('#aside-copy');
function persist(){try{localStorage.setItem('nocturneSoundprintDraft',JSON.stringify({answers,step}))}catch{}}
function restore(){try{const raw=localStorage.getItem('nocturneSoundprintDraft');if(!raw)return;const data=JSON.parse(raw);Object.assign(answers,data.answers||{});step=Math.min(data.step||0,questions.length-1);}catch{}}
function updateRail(){ $$('.score-rail span').forEach((el,i)=>el.classList.toggle('is-active',i===step)); status.textContent=`QUESTION ${String(step+1).padStart(2,'0')} / 06`; }
function render(){
  const q=questions[step]; updateRail(); asideCopy.textContent=q.aside;
  stage.innerHTML=`<div class="question-meta"><span>${q.label}</span><span>${String(step+1).padStart(2,'0')} / 06</span></div><h1>${q.question}</h1><div class="answer-grid" role="radiogroup" aria-label="${q.question.replace(/"/g,'')}">${q.options.map((o,i)=>`<button type="button" class="answer-option ${answers[q.id]?.id===o.id?'is-selected':''}" data-index="${i}" role="radio" aria-checked="${answers[q.id]?.id===o.id}"><span>0${i+1}</span><strong>${o.title}</strong><small>${o.desc}</small></button>`).join('')}</div><div class="question-actions"><button type="button" class="text-link" id="back-question" ${step===0?'disabled':''}>← Previous</button><button type="button" class="button button-brass" id="next-question" ${answers[q.id]?'':'disabled'}>${step===questions.length-1?'See my Soundprint':'Continue'} <span>→</span></button></div>`;
  $$('.answer-option',stage).forEach(btn=>btn.addEventListener('click',()=>{const opt=q.options[Number(btn.dataset.index)];answers[q.id]=opt;persist();render();}));
  $('#back-question')?.addEventListener('click',()=>{if(step>0){step--;persist();render();}});
  $('#next-question')?.addEventListener('click',()=>{if(!answers[q.id])return;if(step<questions.length-1){step++;persist();render();}else showResult();});
}
function calculate(){
  const scores={strings:0,keys:0,fretted:0,air:0,percussion:0,electronic:0};
  Object.values(answers).forEach(a=>Object.entries(a.scores||{}).forEach(([k,v])=>scores[k]+=v));
  const family=Object.entries(scores).sort((a,b)=>b[1]-a[1])[0][0];
  const tone=answers.tone?.tone||'Balanced / open'; const room=answers.room?.room||'Flexible / mixed';
  return {family,tone,room,scores};
}
function showResult(){
  const out=calculate(),copy=familyCopy[out.family];
  intro.hidden=true;stage.hidden=true;result.hidden=false;status.textContent='SOUNDPRINT COMPLETE';asideCopy.textContent='Save this profile and bring it to the audition desk. It is a starting point, not a verdict.';
  $('#result-code').textContent=`${out.family.slice(0,1).toUpperCase()}/${String(Math.max(...Object.values(out.scores))).padStart(2,'0')}`;
  $('#result-title').textContent=copy.title;$('#result-summary').textContent=copy.summary;$('#result-family').textContent=out.family.toUpperCase();$('#result-response').textContent=copy.response;$('#result-room').textContent=out.room;
  $('#result-recommendations').innerHTML=copy.recs.map((r,i)=>`<article class="result-rec"><span>SHORTLIST 0${i+1}</span><h3>${r}</h3><p>${i===0?'Start here for the clearest match to your profile.':i===1?'Compare this for a different balance of response and range.':'Keep this as the wildcard—useful if your hands disagree with the questionnaire.'}</p></article>`).join('');
  try{localStorage.setItem('nocturneSoundprint',JSON.stringify({family:out.family,title:copy.title,response:copy.response,room:out.room,tone:out.tone,recs:copy.recs,answers:Object.fromEntries(Object.entries(answers).map(([k,v])=>[k,v.id]))}))}catch{}
}
function start(){intro.hidden=true;stage.hidden=false;result.hidden=true;render();}
restore();
$('#start-soundprint')?.addEventListener('click',start);
$('#restart-soundprint')?.addEventListener('click',()=>{Object.keys(answers).forEach(k=>delete answers[k]);step=0;try{localStorage.removeItem('nocturneSoundprintDraft');localStorage.removeItem('nocturneSoundprint')}catch{};result.hidden=true;intro.hidden=false;status.textContent='QUESTION 01 / 06';asideCopy.textContent='Don’t answer for the player you think you should be. Answer for the player you are when no one is watching.';updateRail();});
