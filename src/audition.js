const $=(s,r=document)=>r.querySelector(s);
let view=new Date();view.setDate(1);let selectedDate=null,selectedTime=null;
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
const TIMES=['10:00 AM','11:30 AM','1:30 PM','3:00 PM','4:30 PM','6:00 PM'];
function loadProfile(){
  try{
    const data=JSON.parse(localStorage.getItem('nocturneSoundprint')||'null');if(!data)return;
    $('#saved-profile').textContent=data.title;$('#saved-detail').textContent=`${data.family.toUpperCase()} · ${data.response} · ${data.tone}. We’ll use this to shape the demo shortlist.`;
  }catch{}
}
function renderCalendar(){
  const title=$('#calendar-title'),grid=$('#calendar-grid');title.textContent=`${MONTHS[view.getMonth()]} ${view.getFullYear()}`;
  const first=new Date(view.getFullYear(),view.getMonth(),1).getDay();const days=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();const today=new Date();today.setHours(0,0,0,0);
  let html='';for(let i=0;i<first;i++)html+='<div class="cal-empty" aria-hidden="true"></div>';
  for(let d=1;d<=days;d++){
    const date=new Date(view.getFullYear(),view.getMonth(),d);const past=date<today;const sunday=date.getDay()===0;const iso=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;const selected=selectedDate===iso;
    html+=`<button type="button" data-date="${iso}" ${past||sunday?'disabled':''} class="${selected?'is-selected':''}" aria-label="${MONTHS[view.getMonth()]} ${d}, ${view.getFullYear()}">${d}</button>`;
  }
  grid.innerHTML=html;grid.querySelectorAll('button:not(:disabled)').forEach(btn=>btn.addEventListener('click',()=>{selectedDate=btn.dataset.date;selectedTime=null;renderCalendar();renderTimes();}));
}
function renderTimes(){
  const grid=$('#time-grid');grid.innerHTML=TIMES.map(t=>`<button type="button" data-time="${t}" ${selectedDate?'':'disabled'} class="${selectedTime===t?'is-selected':''}">${t}</button>`).join('');
  grid.querySelectorAll('button:not(:disabled)').forEach(btn=>btn.addEventListener('click',()=>{selectedTime=btn.dataset.time;renderTimes();}));
}
function shiftMonth(delta){const now=new Date();const next=new Date(view.getFullYear(),view.getMonth()+delta,1);if(next<new Date(now.getFullYear(),now.getMonth(),1))return;view=next;selectedDate=null;selectedTime=null;renderCalendar();renderTimes();}
$('#month-prev')?.addEventListener('click',()=>shiftMonth(-1));$('#month-next')?.addEventListener('click',()=>shiftMonth(1));
$('#timezone-label').textContent=Intl.DateTimeFormat().resolvedOptions().timeZone||'Local time';
$('#audition-form')?.addEventListener('submit',e=>{
  e.preventDefault();const name=$('#guest-name').value.trim(),email=$('#guest-email').value.trim(),error=$('#form-error');
  if(!selectedDate||!selectedTime){error.textContent='Choose a date and time before reserving.';return;}
  if(!name){error.textContent='Add your name.';return;}
  if(!/^\S+@\S+\.\S+$/.test(email)){error.textContent='Enter a valid email address.';return;}
  error.textContent='';const date=new Date(`${selectedDate}T12:00:00`);const pretty=date.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric',year:'numeric'});
  $('#confirmation-title').textContent=`${pretty} · ${selectedTime}`;$('#confirmation-copy').textContent=`Reserved locally for ${name}. This is a portfolio demo: nothing was sent, charged, or added to a real calendar.`;$('#booking-confirmation').hidden=false;$('#audition-form').hidden=true;$('#booking-confirmation').scrollIntoView({behavior:'smooth',block:'center'});
});
loadProfile();renderCalendar();renderTimes();
