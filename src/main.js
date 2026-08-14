const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

function initMenu(){
  const button = $('#menu-button');
  const panel = $('#menu-panel');
  if(!button || !panel) return;
  const close = () => { panel.classList.remove('is-open'); button.setAttribute('aria-expanded','false'); };
  button.addEventListener('click',()=>{
    const open = panel.classList.toggle('is-open');
    button.setAttribute('aria-expanded',String(open));
  });
  panel.addEventListener('click',e=>{ if(e.target.closest('a')) close(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') close(); });
}

function initCursorAura(){
  const aura = $('#cursor-aura');
  if(!aura || matchMedia('(pointer:coarse)').matches) return;
  window.addEventListener('pointermove',e=>{ aura.style.left=`${e.clientX}px`; aura.style.top=`${e.clientY}px`; });
}

function initReveal(){
  const els = $$('.section-heading,.manifesto-copy,.tone-lab-copy,.tone-console,.atelier-copy,.atelier-principles,.collection-intro,.collection-piece,.soundprint-cta').map(el=>{el.classList.add('reveal');return el});
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){ els.forEach(el=>el.classList.add('is-visible')); return; }
  const io = new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');io.unobserve(entry.target)}}),{threshold:.12,rootMargin:'0px 0px -40px'});
  els.forEach(el=>io.observe(el));
}

function initRooms(){
  $$('.room-card').forEach(card=>{
    const toggle=()=>card.classList.toggle('is-open');
    card.addEventListener('click',toggle);
    card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
  });
}

const noteFreq={C4:261.63,E4:329.63,G4:392.00,B4:493.88};
const profiles={
  warm:{wave:'sine',attack:.03,decay:1.25,filter:1450,label:'WARM / ROUNDED'},
  bright:{wave:'sawtooth',attack:.008,decay:.55,filter:4200,label:'BRIGHT / ARTICULATE'},
  deep:{wave:'triangle',attack:.02,decay:1.7,filter:900,label:'DEEP / WEIGHTED'},
  air:{wave:'sine',attack:.08,decay:1.05,filter:2600,label:'AIR / OPEN'}
};
let selectedProfile='warm';
let audioContext;
function getAudio(){ if(!audioContext) audioContext=new (window.AudioContext||window.webkitAudioContext)(); return audioContext; }
function playTone(note,button){
  const ctx=getAudio();
  if(ctx.state==='suspended') ctx.resume();
  const p=profiles[selectedProfile];
  const now=ctx.currentTime;
  const osc=ctx.createOscillator();
  const gain=ctx.createGain();
  const filter=ctx.createBiquadFilter();
  filter.type='lowpass'; filter.frequency.setValueAtTime(p.filter,now);
  osc.type=p.wave; osc.frequency.setValueAtTime(noteFreq[note],now);
  if(selectedProfile==='air'){
    const second=ctx.createOscillator(); const secondGain=ctx.createGain();
    second.type='sine'; second.frequency.setValueAtTime(noteFreq[note]*2.01,now); secondGain.gain.setValueAtTime(.035,now); second.connect(secondGain).connect(filter); second.start(now); second.stop(now+p.decay+0.3);
  }
  gain.gain.setValueAtTime(.0001,now);
  gain.gain.exponentialRampToValueAtTime(.22,now+p.attack);
  gain.gain.exponentialRampToValueAtTime(.0001,now+p.attack+p.decay);
  osc.connect(filter).connect(gain).connect(ctx.destination);
  osc.start(now); osc.stop(now+p.attack+p.decay+.05);
  const signal=$('.signal'); signal?.classList.add('is-playing'); button?.classList.add('is-playing');
  setTimeout(()=>{signal?.classList.remove('is-playing');button?.classList.remove('is-playing')},Math.min(900,(p.attack+p.decay)*700));
}
function initToneLab(){
  const readout=$('#tone-readout');
  $$('.tone-profile').forEach(btn=>btn.addEventListener('click',()=>{
    selectedProfile=btn.dataset.profile;
    $$('.tone-profile').forEach(b=>{const on=b===btn;b.classList.toggle('is-active',on);b.setAttribute('aria-pressed',String(on));});
    if(readout) readout.textContent=profiles[selectedProfile].label;
    try{localStorage.setItem('nocturneTone',selectedProfile)}catch{}
  }));
  const saved=(()=>{try{return localStorage.getItem('nocturneTone')}catch{return null}})();
  if(saved&&profiles[saved]) $(`.tone-profile[data-profile="${saved}"]`)?.click();
  $$('.note-key').forEach(btn=>btn.addEventListener('click',()=>playTone(btn.dataset.note,btn)));
  document.addEventListener('keydown',e=>{
    if(['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)) return;
    const map={a:'C4',s:'E4',d:'G4',f:'B4'};
    if(map[e.key.toLowerCase()]) playTone(map[e.key.toLowerCase()],$(`.note-key[data-note="${map[e.key.toLowerCase()]}" ]`));
  });
}

function initRail(){
  const track=$('#collection-track'), prev=$('#rail-prev'), next=$('#rail-next'), progress=$('#rail-progress');
  if(!track) return;
  const pieces=$$('.collection-piece',track);
  const step=()=>Math.min(track.clientWidth*.72,560);
  prev?.addEventListener('click',()=>track.scrollBy({left:-step(),behavior:'smooth'}));
  next?.addEventListener('click',()=>track.scrollBy({left:step(),behavior:'smooth'}));
  const update=()=>{
    const max=track.scrollWidth-track.clientWidth;
    const ratio=max>0?track.scrollLeft/max:0;
    if(progress){progress.style.width=`${Math.max(20,100/pieces.length)}%`;progress.style.transform=`translateX(${ratio*(pieces.length-1)*100}%)`;}
  };
  track.addEventListener('scroll',update,{passive:true}); update();
}

initMenu();initCursorAura();initReveal();initRooms();initToneLab();initRail();
