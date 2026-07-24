const todayKey=()=>new Date().toISOString().slice(0,10);
const defaultState={
 northStar:"What deserves my best energy today?",
 values:["Vitality — honor the body","Expansion — allow more of myself to emerge","Stewardship — help others thrive","Restoration — protect the conditions from which everything grows"],
 reminders:["My leadership is my attention.","The observer glides with gentle intention.","I cultivate conditions more than I chase outcomes.","I choose what I pick up."],
 routines:{
  Morning:["Drink water before reaching for the phone","Choose what deserves my best energy","Take three intentional breaths"],
  Midday:["Pause and notice my inner climate","Move, stretch, or step outside","Ask: does this deserve my energy?"],
  Evening:["Drink warm magnesium water if it is appropriate for me","Breathe with a comfortably extended exhale","Take a gentle walk if time permits","Put on red or blue-light-filtering glasses","Lower the lights and reduce stimulation"]
 },
 traps:["Pause before reaching for chocolate. Remember the sleep and comfort you are protecting.","Do not turn stress into a debate with yourself. Create the next helpful condition.","Do not solve tomorrow tonight."],
 days:{}
};
let state=JSON.parse(localStorage.getItem('northstarState')||'null')||defaultState;
let deferredPrompt=null;
const save=()=>localStorage.setItem('northstarState',JSON.stringify(state));
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

function ensureDay(){const k=todayKey();if(!state.days[k])state.days[k]={checks:{},note:"",saved:false};return state.days[k]}
function esc(s){return s.replace(/[&<>'"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[c]))}
function renderValues(){
 $('#northStarText').textContent=state.northStar;
 $('#valuesList').innerHTML=state.values.map((v,i)=>`<article class="value-card"><span>${esc(v)}</span><button data-delete="value" data-index="${i}">×</button></article>`).join('');
 $('#remindersList').innerHTML=state.reminders.map((v,i)=>`<article class="quote-card">“${esc(v)}”<button data-delete="reminder" data-index="${i}">×</button></article>`).join('');
}
function period(){const h=new Date().getHours();return h<11?'Morning':h<17?'Midday':'Evening'}
function renderDay(){
 const d=ensureDay(); const now=new Date();
 $('#todayLabel').textContent=now.toLocaleDateString(undefined,{weekday:'long',month:'long',day:'numeric'});
 const p=period(); const cue={Morning:'Begin by choosing, not reacting.',Midday:'Pause. Let the observer gently guide attention.',Evening:'Your task now is to create the inner climate for rest.'}[p];
 $('#currentCue').innerHTML=`<span class="eyebrow">${p} cue</span>${cue}`;
 $('#routineSections').innerHTML=Object.entries(state.routines).map(([group,items])=>`<section class="routine-group"><div class="routine-group-title"><h3>${group}</h3><button class="small-button" data-add="routine" data-group="${group}">Add</button></div><div class="card-list">${items.map((item,i)=>{const key=`${group}:${i}`,done=!!d.checks[key];return `<article class="routine-card routine-item ${done?'done':''}"><input type="checkbox" data-check="${key}" ${done?'checked':''}><label>${esc(item)}</label><button data-delete="routine" data-group="${group}" data-index="${i}">×</button></article>`}).join('')}</div></section>`).join('');
 $('#trapsList').innerHTML=state.traps.map((t,i)=>`<article class="trap-card"><strong>Gentle interruption</strong><span>${esc(t)}</span><button data-delete="trap" data-index="${i}">×</button></article>`).join('');
 $('#dayNote').value=d.note||''; updateProgress();
}
function updateProgress(){const d=ensureDay(),total=Object.values(state.routines).flat().length,done=Object.values(d.checks).filter(Boolean).length,pct=total?Math.round(done/total*100):0;$('#progressText').textContent=`${pct}%`;$('#progressRing').style.background=`conic-gradient(var(--ink) ${pct*3.6}deg,var(--sage) 0deg)`}
function renderWeek(){
 const dates=[...Array(7)].map((_,i)=>{const x=new Date();x.setDate(x.getDate()-(6-i));return x.toISOString().slice(0,10)});
 const totalItems=Object.values(state.routines).flat().length;
 const rows=dates.map(k=>{const d=state.days[k]||{checks:{},note:''};const complete=Object.values(d.checks||{}).filter(Boolean).length;return {k,pct:totalItems?Math.round(complete/totalItems*100):0,note:d.note||''}});
 $('#weeklyCompletion').textContent=`${Math.round(rows.reduce((a,b)=>a+b.pct,0)/7)}%`;
 $('#daysLogged').textContent=rows.filter(r=>r.note).length;
 const periods=Object.keys(state.routines).map(g=>({g,count:dates.reduce((sum,k)=>sum+Object.entries((state.days[k]||{}).checks||{}).filter(([key,v])=>v&&key.startsWith(g+':')).length,0),total:state.routines[g].length*7}));
 periods.sort((a,b)=>(b.count/b.total)-(a.count/a.total)); $('#bestPeriod').textContent=periods[0]?.count?periods[0].g:'—';
 $('#weekBars').innerHTML=rows.map(r=>`<div class="bar-col"><div class="bar" style="height:${Math.max(4,r.pct)}%"></div><small>${new Date(r.k+'T12:00').toLocaleDateString(undefined,{weekday:'narrow'})}</small></div>`).join('');
 const notes=rows.filter(r=>r.note).reverse(); $('#insightsList').innerHTML=notes.length?notes.map(r=>`<article class="insight-card"><p>${esc(r.note)}</p><small>${new Date(r.k+'T12:00').toLocaleDateString(undefined,{month:'short',day:'numeric'})}</small></article>`).join(''):'<article class="insight-card">Your saved reflections will appear here.</article>';
}
function renderAll(){renderValues();renderDay();renderWeek();save()}

$$('.nav-item').forEach(b=>b.onclick=()=>{$$('.nav-item').forEach(x=>x.classList.toggle('active',x===b));$$('.view').forEach(v=>v.classList.toggle('active',v.dataset.view===b.dataset.target));if(b.dataset.target==='week')renderWeek()});
document.addEventListener('change',e=>{if(e.target.dataset.check){ensureDay().checks[e.target.dataset.check]=e.target.checked;save();renderDay()}});
$('#saveDay').onclick=()=>{const d=ensureDay();d.note=$('#dayNote').value.trim();d.saved=true;save();renderWeek();$('#saveDay').textContent='Saved ✓';setTimeout(()=>$('#saveDay').textContent='Save today',1200)};

let editContext=null; const dialog=$('#editorDialog');
function openEditor(type,group){editContext={type,group};$('#dialogEyebrow').textContent=type==='northstar'?'INTENTION':'ADD';$('#dialogTitle').textContent=type==='northstar'?'Edit today’s north star':`Add ${type}`;$('#editorInput').value=type==='northstar'?state.northStar:'';dialog.showModal();setTimeout(()=>$('#editorInput').focus(),50)}
$('#editNorthStar').onclick=()=>openEditor('northstar');
document.addEventListener('click',e=>{const add=e.target.dataset.add;if(add)openEditor(add,e.target.dataset.group);const del=e.target.dataset.delete;if(del){const i=+e.target.dataset.index;if(del==='value')state.values.splice(i,1);if(del==='reminder')state.reminders.splice(i,1);if(del==='trap')state.traps.splice(i,1);if(del==='routine')state.routines[e.target.dataset.group].splice(i,1);renderAll()}});
$('#editorForm').addEventListener('submit',e=>{e.preventDefault();const v=$('#editorInput').value.trim();if(!v)return;if(editContext.type==='northstar')state.northStar=v;else if(editContext.type==='value')state.values.push(v);else if(editContext.type==='reminder')state.reminders.push(v);else if(editContext.type==='trap')state.traps.push(v);else if(editContext.type==='routine')state.routines[editContext.group].push(v);dialog.close();renderAll()});
$('#exportData').onclick=()=>{const blob=new Blob([JSON.stringify(state,null,2)],{type:'application/json'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`northstar-${todayKey()}.json`;a.click();URL.revokeObjectURL(a.href)};
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredPrompt=e;$('#installBtn').hidden=false});
$('#installBtn').onclick=async()=>{if(!deferredPrompt)return;deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;$('#installBtn').hidden=true};
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js');
renderAll();
