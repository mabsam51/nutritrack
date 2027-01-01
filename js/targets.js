import {isBLSAdditional,isBLSAdditionalKey} from './bls.js';
import {modes,nutrients as main,toleranceRange,assessTolerance} from './tolerance.js';
import {localDate,standard,readDiaryStore,sumEntries} from './diary-data.js';
import {readTargets,targetState,saveProfile,assignDay,assignNutrition,parseGoal,format,macroHint,evaluateGoal} from './target-data.js';

const types={target:'Zielwert',min:'Mindestmenge',max:'Höchstmenge'};
function add(parent,tag,text,cls){
 const node=document.createElement(tag);
 if(text!=null)node.textContent=text;
 if(cls)node.className=cls;
 parent.append(node);
 return node;
}
function button(parent,text,action){
 const b=add(parent,'button',text);
 b.type='button';
 b.onclick=action;
 return b;
}
function select(parent,label){
 const node=add(parent,'select');
 node.setAttribute('aria-label',label);
 return node;
}
function catalog(nutrients,goals){
 const items=new Map();
 for(const [key,label] of Object.entries(standard)){
  const [name,unit]=label.slice(0,-1).split(' (');
  items.set(key,{key,name,unit});
 }
 for(const row of nutrients){
  if(!Array.isArray(row.additional))continue;
  for(const item of row.additional){
   if(isBLSAdditional(item))continue;
   const name=typeof item?.name==='string'&&item.name.trim();
   const unit=typeof item?.unit==='string'&&item.unit.trim();
   if(!name||!unit)continue;
   const key=JSON.stringify([name.toLowerCase(),unit]);
   items.set(key,{key,name,unit});
  }
 }
 for(const goal of goals)items.set(goal.key,goal);
 return items;
}

export async function targetMenu(panel,db,route,nav){
 const root=add(panel,'div',null,'nz');
 const guard=nav.guard;
 const list=()=>nav.visit({page:'menu',view:'profiles'});
 const status=add(root,'div');
 const state=targetState(await readTargets(db));
 if(!root.isConnected)return;
 if(route.view==='profile'){
  const source=state.profiles.find(row=>row.id===route.id);
  if(route.id&&!source)return nav.fallback({page:'menu',view:'profiles'});
  return edit(state,source,route.copy);
 }
 const open=(profile,copy)=>nav.visit({page:'menu',view:'profile',id:profile?.id,copy});
 add(root,'h2','Zielprofile verwalten');
 status.setAttribute('role','status');
 button(root,'Neues Zielprofil',()=>open());
 if(!state.profiles.length)add(root,'p','Keine aktiven Profile. Das Tagebuch funktioniert auch ohne Ziele.');
 for(const profile of state.profiles){
  const card=add(root,'section',null,'nz-card');
  add(card,'h3',profile.name+(profile.isDefault?' · Standard':''));
  const actions=add(card,'div',null,'diary-actions');
  const change=async changes=>{
   root.inert=true;
   try{await saveProfile(db,state,profile,changes);nav.refresh();}
   catch(e){status.textContent=e.message;}
   finally{root.inert=false;}
  };
  button(actions,'Bearbeiten',()=>open(profile));
  button(actions,'Duplizieren',()=>open(profile,true));
  button(actions,profile.isDefault?'Standard aufheben':'Als Standard festlegen',()=>change({isDefault:!profile.isDefault}));
  button(actions,'Archivieren',()=>{
   if(confirm('„'+profile.name+'“ archivieren? Gespeicherte Tagesziele bleiben erhalten.'))change({archived:true});
  });
 }

 async function edit(state,source,copy=false){
  root.replaceChildren();
  const status=add(root,'div');
  let nutrients;
  try{nutrients=await readDiaryStore(db,'nutrients');}
  catch(e){status.textContent=e.message;button(root,'Zurück',list);return;}
  if(!root.isConnected)return;
  const original=copy?null:source;
  add(root,'h2',copy?'Zielprofil duplizieren':original?'Zielprofil bearbeiten':'Neues Zielprofil');
  const form=add(root,'form');
  const name=add(add(form,'label','Profilname'),'input');
  name.value=(source?.name??'')+(copy?' (Kopie)':'');
  add(form,'p','Leere Felder bleiben ohne Ziel. Eine 0 zählt als Ziel. Gespeicherte Tage bleiben unverändert.','muted');
  let dirty=false,saving=false;
  const rows=new Map(),items=catalog(nutrients,source?.goals??[]);
  const fields=add(form,'div'),hint=add(form,'p',null,'muted');
  const extra=add(form,'div');
  const picker=select(form,'Nährstoff hinzufügen');
  function options(){
   picker.replaceChildren(new Option('Weitere Nährstoffe hinzufügen …',''));
   for(const [key,item] of items)if(!rows.has(key))picker.add(new Option(item.name+' ('+item.unit+')',key));
  }
  function row(key){
   const item=items.get(key),primary=main.includes(key);
   const block=add(primary?fields:extra,'div',null,'nz-field');
   const label=item.name+' ('+item.unit+')';
   const input=add(add(block,'label',label),'input');
   input.inputMode='decimal';
   input.value=item.value??'';
   const type=select(block,'Zielart '+label);
   for(const [id,title] of Object.entries(types))type.add(new Option(title,id));
   type.value=item.type??'target';
   rows.set(key,{input,type,item});
   if(!primary)button(block,'Entfernen',()=>{dirty=true;rows.delete(key);block.remove();options();});
  }
  for(const key of new Set([...main,...(source?.goals??[]).map(g=>g.key)]))row(key);
  options();
  picker.onchange=()=>{
   if(!picker.value)return;
   row(picker.value);
   options();
   dirty=true;
  };
  const error=add(form,'p');
  error.setAttribute('role','alert');
  const actions=add(form,'div',null,'diary-actions');
  add(actions,'button','Profil speichern','nz-primary').type='submit';
  function refresh(){
   try{hint.textContent=macroHint(main.map(key=>parseGoal(rows.get(key).input.value)));}
   catch{hint.textContent='';}
  }
  refresh();
  form.oninput=()=>{dirty=true;error.textContent='';refresh();};
  form.onchange=()=>{dirty=true;};
  function unload(event){
   if(dirty||saving){event.preventDefault();event.returnValue='';}
  }
  window.addEventListener('beforeunload',unload);
  function clean(){
   window.removeEventListener('beforeunload',unload);
   guard(null);
  }
  function leave(destination){
   if(!saving&&(!dirty||confirm('Ungespeicherte Profiländerungen verwerfen?'))){
    clean();
    destination();
   }
  }
  guard(leave);
  button(actions,'Abbrechen',()=>leave(list));
  form.onsubmit=async event=>{
   event.preventDefault();
   if(saving)return;
   try{
    if(!name.value.trim())throw Error('Bitte einen Profilnamen eingeben.');
    const goals=[];
    for(const {input,type,item} of rows.values()){
     const value=parseGoal(input.value);
     if(value!==null)goals.push({...item,type:type.value,value});
    }
    if(!goals.length)throw Error('Bitte mindestens ein Ziel eingeben.');
    saving=form.inert=true;
    await saveProfile(db,state,original,{name:name.value.trim(),goals});
    clean();
    await list();
   }catch(e){saving=form.inert=false;error.textContent=e.message;}
  };
 }
}

function toleranceMeter(row,text,goal,rule,actual,percent,partial,dayStatus){
 const range=toleranceRange(goal,rule);
 const amount=Number.isFinite(percent)?(partial?'≥ ':'')+format(percent)+' %':null;
 if(!range||(actual!==null&&!amount)){
  if(amount)add(text,'small',amount);
  add(text,'small','Toleranz nicht darstellbar.','nz-warning');
  return;
 }
 const {low,high,scale,stops}=range;
 const ring=goal.key==='energy_kcal';
 const meter=add(ring?row:text,'div',null,ring?'tol-ring':'tol-bar');
 if(ring)row.classList.add('tol-energy');
 const position=value=>Math.min(1,value/scale)*(ring?300:100)+(ring?'deg':'%');
 stops.forEach((value,i)=>meter.style.setProperty('--zone-'+i,position(value)));
 add(meter,'i',null,'tol-target').style.setProperty('--position',position(100));
 if(actual!==null){
  add(meter,'i',null,'tol-intake').style.setProperty('--position',position(percent));
  if(ring&&amount.length<=9&&percent<=scale)add(meter,'span',amount);
  else add(text,'small',amount+(percent>scale?' · über der Skala':''));
 }
 const interval=goal.type==='min'?'ab '+format(low):goal.type==='max'?'bis '+format(high):format(low)+'–'+format(high);
 add(text,'small','Optimal '+interval+' '+goal.unit);
 const {tone,label}=assessTolerance(goal.type,range,actual,partial,dayStatus);
 add(text,'strong','Toleranz · '+label,'tol-result tol-'+tone);
 const scaleText=scale>=1e9?scale.toLocaleString('de-DE',{notation:'scientific',maximumSignificantDigits:17}):format(scale);
 add(text,'small','Skala 0–'+scaleText+' %','tol-scale');
}

function nutritionPicker(root,db,nutrition,reload,guard){
 const {date,goal}=nutrition;
 const details=add(root,'details');
 add(details,'summary','Ernährungsziel zuordnen');
 const picker=select(details,'Ernährungsziel für diesen Tag');
 if(!goal)picker.add(new Option('Ziel auswählen …',''));
 for(const [id,label] of Object.entries(modes))picker.add(new Option(label,id));
 const initial=goal?.mode??'';
 picker.value=initial;
 const note=add(details,'small');
 const status=add(details,'div');
 status.setAttribute('role','alert');
 const dialog=add(details,'dialog',null,'nutrition-confirm');
 dialog.setAttribute('aria-labelledby','confirm-goal');
 add(dialog,'h2','Ernährungsziel ändern?').id='confirm-goal';
 const message=add(dialog,'p');
 add(dialog,'p','Nur dieser Tag wird neu bewertet. Andere Tage, zentrale Einstellungen, Nährwertzielprofil und Einträge bleiben unverändert.');
 const cancel=button(dialog,'Abbrechen',()=>dialog.close());
 cancel.autofocus=true;
 const confirmChoice=button(dialog,'Übernehmen');
 confirmChoice.className='nz-primary';
 const apply=button(details,'Für diesen Tag übernehmen',()=>{
  const mode=picker.value;
  if(!mode||!details.isConnected||dialog.open)return;
  message.textContent=date.split('-').reverse().join('.')+' · '+modes[mode]+
   (mode==='custom'?' mit den aktuell gespeicherten individuellen Grenzen':'');
  confirmChoice.onclick=async()=>{
   if(!dialog.open||!details.isConnected||confirmChoice.disabled)return;
   cancel.disabled=confirmChoice.disabled=true;
   guard(()=>{});
   try{
    await assignNutrition(db,date,nutrition,mode);
    dialog.close();
    details.open=false;
    guard(null);
    reload();
   }catch(error){
    dialog.close();
    status.textContent=error instanceof DOMException?'Das Ernährungsziel konnte nicht gespeichert werden.':error.message;
    cancel.disabled=confirmChoice.disabled=false;
    protect();
   }
  };
  dialog.showModal();
 });
 dialog.oncancel=event=>{if(confirmChoice.disabled)event.preventDefault();};
 function protect(){
  guard(picker.value===initial?null:proceed=>{
   if(confirm('Nicht übernommene Auswahl des Ernährungsziels verwerfen?'))proceed();
  });
 }
 function describe(){
  apply.disabled=!picker.value;
  note.textContent=picker.value==='custom'?'Übernimmt eine Kopie der zentral gespeicherten individuellen Grenzen.':'';
 }
 picker.onchange=()=>{status.textContent='';describe();protect();};
 describe();
}

export function targetOverview(parent,db,day,{state,nutrition},reload,guard){
 const today=localDate();
 const dayStatus=!day.entries.length?'empty':day.date<today?'past':day.date>today?'future':'today';
 const dailyGoal=nutrition.goal;
 const {saved,profiles}=state;
 const preview=!saved&&!day.entries.length?state.standard:null;
 const profile=saved??preview;
 const root=add(parent,'section',null,'nz nz-overview');
 const name=dailyGoal?modes[dailyGoal.mode]:nutrition.legacy?'Kein gespeichertes Ziel':'Ungültige Zieldaten · keine Bewertung';
 add(root,'small','Ernährungs- und Trainingsziel'+(nutrition.preview?' · Vorschau':''),'tol-caption');
 add(root,'strong',name,'tol-name');
 nutritionPicker(root,db,nutrition,reload,guard);
 add(root,'small','Nährwertzielprofil','tol-caption');
 add(root,'strong',profile?.name?(preview?'Vorschau · ':'')+profile.name:'Ohne Zielprofil');
 if(saved&&!saved.profileId)add(root,'small',' · für diesen Tag festgelegt');
 const details=add(root,'details');
 add(details,'summary','Profil zuordnen');
 const picker=select(details,'Tagesprofil');
 picker.add(new Option('Ohne Zielprofil',''));
 for(const p of profiles)picker.add(new Option(p.name+(p.isDefault?' · Standard':''),p.id));
 picker.value=profile?.profileId??preview?.id??'';
 if(picker.selectedIndex<0)picker.selectedIndex=0;
 const status=add(details,'div');
 status.setAttribute('role','status');
 button(details,'Für diesen Tag übernehmen',async event=>{
  const choice=profiles.find(p=>p.id===picker.value);
  if(saved&&!confirm('Tagesziel für '+day.date+' ersetzen? Neue Auswahl: '+(choice?.name??'Ohne Zielprofil')))return;
  const b=event.currentTarget;
  b.disabled=true;
  try{await assignDay(db,day.date,state,choice,localDate());reload();}
  catch(e){status.textContent=e.message;b.disabled=false;}
 });
 const sums=sumEntries(day.entries),goals=new Map((profile?.goals??[]).map(g=>[g.key,g]));
 function display(host,key){
  const goal=goals.get(key),sum=sums.get(key);
  const actual=day.entries.length?sum?.value??null:0;
  const row=add(host,'div',null,'nz-row');
  const text=add(row,'div',null,'nz-text');
  const title=goal?goal.name+' ('+goal.unit+')':sum?.label??standard[key];
  const short={energy_kcal:'kcal',protein_g:'E',carbohydrates_g:'KH',fat_g:'F'};
  const heading=add(text,'strong',short[key]??title);
  heading.title=title;heading.setAttribute('aria-label',title);
  add(text,'span',(actual===null?'unbekannt':format(actual)+(sum?.partial?' (Teilsumme)':''))+(goal?' / '+format(goal.value):''));
  if(goal){
   const {percent,message,warning}=evaluateGoal(goal,actual,sum?.partial);
   if(main.includes(key)&&dailyGoal?.matrix&&goal.value>0){
    row.classList.add('tol-row');
    toleranceMeter(row,text,goal,dailyGoal.matrix[key],actual,percent,sum?.partial,dayStatus);
   }else if(Number.isFinite(percent)){
    const ring=key==='energy_kcal';
    const meter=add(ring?row:text,'div',null,ring?'nz-ring':'nz-bar');
    meter.style.setProperty('--progress',Math.min(100,percent)+'%');
    for(const [kind,value] of [['target',100],['intake',Math.min(100,percent)]]){
     add(meter,'i',null,'tol-'+kind).style.setProperty('--position',ring?value*3.6+'deg':value+'%');
    }
    const label=(sum?.partial?'≥ ':'')+format(percent)+' %';
    add(ring?meter:text,ring?'span':'small',label);
   }
   add(text,'small',types[goal.type]+' · '+message,warning?'nz-warning':'');
  }
 }
 for(const key of main)display(root,key);
 const rest=[...new Set([...goals.keys(),...sums.keys()])].filter(key=>!main.includes(key)&&!isBLSAdditionalKey(key));
 if(rest.length){
  const more=add(root,'details');
  add(more,'summary','Weitere Nährwerte');
  for(const key of rest)display(more,key);
 }
 if(root.querySelector('.tol-intake,.tol-target')){
  const legend=add(root,'small','','tol-key');
  for(const [kind,label] of [['intake','Aufnahme'],['target','Ziel']]){
   const item=add(legend,'span');
   add(item,'i',null,'tol-'+kind).setAttribute('aria-hidden','true');
   item.append(label);
  }
  details.after(legend);
 }

}
