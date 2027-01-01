import {sourceBadge,searchBLS} from './bls-ui.js';
import {isBLS,validBLS,isBLSAdditionalKey} from './bls.js';
import {estimateKind,fraction} from './estimated-meal-data.js';
import {editEstimate} from './estimated-meal-ui.js';
import {helpButton} from './manual.js';
import {createProduct} from './foods.js';
import {draftKind} from './dish-data.js';
import {chooseRecipe,editServing,showIngredients,draftsList,openDraft,editDraft} from './dish-ui.js';
import {thumbnail,blsPlaceholder} from './thumb.js';
import {readDayTargets} from './target-data.js';
import {targetOverview} from './targets.js';
import {calendarDate,localDate,getDiaryDay,readDiaryStore,changeDiary,createSnapshot,diaryUnits,
 calculate,parseQuantity,standard,sumEntries} from './diary-data.js';

const number=new Intl.NumberFormat('de-DE',{maximumFractionDigits:2});
const heading=new Intl.DateTimeFormat('de-DE',{dateStyle:'full'});
const weekday=new Intl.DateTimeFormat('de-DE',{weekday:'long'});
const validTime=time=>/^([01]\d|2[0-3]):[0-5]\d$/.test(time);
const focusKeys=['energy_kcal','protein_g','carbohydrates_g','fat_g','fiber_g','sugar_g','salt_g'];
const add=(parent,tag,text)=>{
 const node=document.createElement(tag);
 if(text!==undefined)node.textContent=text;
 parent.append(node);
 return node;
};
const button=(parent,text,action)=>{
 const node=add(parent,'button',text);
 node.type='button';
 node.onclick=action;
 return node;
};
const field=(parent,label,tag='input',type='text')=>{
 const wrapper=add(parent,'label',label+' ');
 const node=add(wrapper,tag);
 node.setAttribute('aria-label',label);
 if(tag==='input')node.type=type;
 return node;
};
const option=(select,value,text)=>{add(select,'option',text).value=value;};
const valueText=value=>value===null?'unbekannt':number.format(value);
function macros(parent,entries){
 const line=add(parent,'span'),sums=sumEntries(entries);
 line.className='macros';
 ['kcal','E','KH','F'].forEach((label,i)=>{
  const item=sums.get(focusKeys[i]);
  const value=!entries.length?'0':item?.value==null?'–':number.format(item.value);
  const cell=add(line,'span',label+' '+(item?.partial&&item.value!==null?'≥ ':'')+value);
  cell.title=standard[focusKeys[i]];
 });
}
function balances(parent,entries,keys){
 if(!entries.length){add(parent,'p','Keine Lebensmittel erfasst.');return;}
 const sums=sumEntries(entries),list=add(parent,'dl');
 list.className='diary-balance';
 for(const key of keys){
  if(isBLSAdditionalKey(key))continue;
  const item=sums.get(key);
  if(!item)continue;
  const row=add(list,'div');
  add(row,'dt',item.label);
  add(row,'dd',valueText(item.value)+(item.partial?' (unvollständig)':''));
 }
}

export async function renderDiary(panel,db,route,nav){
 const setEditorGuard=nav.guard;
 if(!db){add(panel,'p','Lokale Datenbank noch nicht bereit.');return;}
 const content=add(panel,'div');
 const selected=route.date;
 const expanded=route.expanded??=new Map();
 function remember(detail,key){
  detail.open=expanded.get(key)??false;
  detail.ontoggle=()=>{if(detail.isConnected)expanded.set(key,detail.open);};
 }
 const collapsed=route.collapsed??=new Map();
 const visit=(view,meal,params={})=>nav.visit({page:'today',date:selected,view,mealId:meal?.id,collapsed,...params});
 let view=0;

 function showError(host,error){host.textContent=error.message||'Die Änderung konnte nicht gespeichert werden.';}
 function mealAnchor(detail){
  return {id:detail.dataset.mealId,top:detail.getBoundingClientRect().top,scroll:window.scrollY};
 }
 function restorePosition(anchor){
  if(!anchor)return;
  const detail=[...content.querySelectorAll('.diary-meal')].find(node=>node.dataset.mealId===anchor.id);
  if(!detail){window.scrollTo(0,anchor.scroll);return;}
  const navTop=document.querySelector('nav').getBoundingClientRect().top;
  const rect=detail.getBoundingClientRect();
  const actions=detail.querySelector('.diary-actions').getBoundingClientRect();
  const controlsBottom=detail.open?actions.bottom-rect.top:detail.querySelector('summary').offsetHeight;
  const top=Math.max(document.querySelector('.travel').offsetHeight,Math.min(anchor.top,navTop-controlsBottom-8));
  window.scrollBy(0,rect.top-top);
 }
 async function showDay(date=selected,anchor){
  if(date!==selected||route.view){
   return nav.visit({page:'today',date,anchor,collapsed:date===selected?collapsed:new Map()});
  }
  const current=++view;
  setEditorGuard(null);
  if(!anchor){content.replaceChildren();add(content,'p','Tagebuch wird geladen …');}
  try{
   const targets=await readDayTargets(db,date,localDate());
   if(current!==view||!panel.isConnected)return;
   const drafts=(await readDiaryStore(db,'preparations')).filter(d=>d.kind===draftKind);
   if(current!==view||!panel.isConnected)return;
   const day=getDiaryDay(targets.diary?[targets.diary]:[],date);
   const recipes=day.entries.some(e=>e.snapshot.kind==='dish-v1')?await readDiaryStore(db,'recipes'):[];
   if(current!==view||!panel.isConnected)return;
   const foods=day.entries.some(e=>!e.snapshot.kind||e.snapshot.kind==='dish-v1')?await readDiaryStore(db,'foods'):[];
   if(current!==view||!panel.isConnected)return;
   renderDay(day,targets,drafts,recipes,foods);
   restorePosition(anchor);
  }catch(e){if(current===view&&panel.isConnected)showError(content,e);}
 }
 function renderDay(day,targets,drafts,recipes,foods){
  content.replaceChildren();
  const dates=add(content,'div');
  dates.className='diary-date';
  add(dates,'h1',weekday.format(calendarDate(day.date)));
  const picker=add(dates,'input');
  picker.type='date';
  picker.setAttribute('aria-label','Datum');
  picker.value=day.date;
  picker.onchange=()=>{
   const next=picker.value;
   picker.value=day.date;
   if(calendarDate(next))showDay(next);
  };
  const dateActions=add(content,'div');
  dateActions.className='diary-date-actions';
  dateActions.setAttribute('role','group');
  dateActions.setAttribute('aria-label','Datum wechseln');
  button(dateActions,'Vorheriger Tag',()=>showDay(localDate(calendarDate(day.date,-1))));
  button(dateActions,'Heute',()=>showDay(localDate()));
  button(dateActions,'Nächster Tag',()=>showDay(localDate(calendarDate(day.date,1))));
  add(content,'h2','Tagesbilanz');
  targetOverview(content,db,day,targets,()=>{if(dates.isConnected)showDay(day.date);},setEditorGuard);
  for(const detail of content.querySelectorAll('.nz-overview > details')){
   remember(detail,detail.querySelector('summary').textContent);
  }
  const status=add(content,'p');status.setAttribute('role','status');
  if(drafts.length){
   const list=add(content,'details');add(list,'summary','Alle offenen Entwürfe ('+drafts.length+')');
   draftsList(list,nav,drafts,collapsed);
  }
  const timed=[],untimed=[],empty=[];
  for(const meal of day.meals){
   const entries=day.entries.filter(entry=>entry.mealId===meal.id);
   const ordered=entries.filter(entry=>validTime(entry.time)).sort((a,b)=>a.time.localeCompare(b.time));
   const item={meal,entries:[...ordered,...entries.filter(entry=>!validTime(entry.time))],firstTime:ordered[0]?.time};
   (ordered.length?timed:entries.length?untimed:empty).push(item);
  }
  timed.sort((a,b)=>a.firstTime.localeCompare(b.firstTime));
  const group=add(content,'div');group.className='diary-actions';
  for(const open of [true,false])button(group,open?'Alle öffnen':'Alle schließen',()=>{
   for(const node of content.querySelectorAll('.diary-meal')){
    node.open=open;collapsed.set(day.date+':'+node.dataset.mealId,!open);
   }
  });
  for(const {meal,entries} of [...timed,...untimed,...empty]){
   const detail=add(content,'details');detail.className='diary-meal';detail.dataset.mealId=meal.id;
   const key=day.date+':'+meal.id;
   detail.open=collapsed.get(key)===false;
   detail.ontoggle=()=>{if(detail.isConnected)collapsed.set(key,!detail.open);};
   const summary=add(detail,'summary');
   const plus=button(summary,'+',event=>{
    event.preventDefault();
    const dialog=add(content,'dialog');
    helpButton(dialog,'diary');
    add(dialog,'h3',meal.name);
    dialog.onclose=()=>dialog.remove();
    button(dialog,'Einzelnes Produkt hinzufügen',()=>{dialog.close();visit('pick',meal,{anchor:mealAnchor(detail)});});
    button(dialog,'Gespeichertes Gericht/Rezept auswählen',()=>{dialog.close();visit('recipe',meal);});
    button(dialog,'Mahlzeit durch KI schätzen',()=>{dialog.close();visit('estimate',meal,{anchor:mealAnchor(detail)});});
    button(dialog,'Neues Gericht anlegen',async()=>{
     dialog.inert=true;
     try{dialog.close();await openDraft(db,nav,day,meal,collapsed);}catch(e){showError(status,e);}
    });
    button(dialog,'Abbrechen',()=>dialog.close());
    dialog.showModal();
   });
   plus.className='meal-add';
   plus.setAttribute('aria-label',meal.name+' hinzufügen');
   add(summary,'span',meal.name);
   macros(summary,entries);
   const open=drafts.filter(d=>d.date===day.date&&d.mealId===meal.id);
   if(open.length)add(summary,'small','Offene Entwürfe: '+open.length);
   for(const d of open)button(detail,'Fortsetzen · '+(d.name||'Ohne Titel'),()=>visit('draft',meal,{id:d.id}));
   const actions=add(detail,'div');actions.className='diary-actions';
   button(actions,'Umbenennen',()=>visit('meal',meal));
   if(!entries.length){
    const index=empty.findIndex(item=>item.meal.id===meal.id);
    const move=direction=>changeDay(status,day,row=>{
     const neighbor=empty[index+direction].meal.id;
     const from=row.meals.findIndex(item=>item.id===meal.id);
     const to=row.meals.findIndex(item=>item.id===neighbor);
     [row.meals[from],row.meals[to]]=[row.meals[to],row.meals[from]];
    },mealAnchor(detail));
    button(actions,'Nach oben',()=>move(-1)).disabled=index===0;
    button(actions,'Nach unten',()=>move(1)).disabled=index===empty.length-1;
   }
   const remove=button(actions,'Mahlzeit löschen',()=>{
    if(!confirm('Diese leere Mahlzeit löschen?'))return;
    changeDay(status,day,row=>{
     if(row.entries.some(entry=>entry.mealId===meal.id))throw Error('Eine gefüllte Mahlzeit kann nicht gelöscht werden.');
     row.meals=row.meals.filter(item=>item.id!==meal.id);
    });
   });
   remove.disabled=entries.length>0||open.length>0;
   if(open.length)add(detail,'p','Bitte offene Entwürfe zuerst buchen oder verwerfen.');
   if(entries.length)add(detail,'p','Löschen gesperrt: Einträge zuerst einzeln löschen oder verschieben.');
   for(const entry of entries){
    const card=add(detail,'article');card.className='diary-entry';
    const dish=entry.snapshot.kind==='dish-v1';
    const snapshot=entry.snapshot;
    const estimated=snapshot.kind===estimateKind;
    const currentFoodId=!dish&&!Object.hasOwn(snapshot,'productImageId')?snapshot.foodId:undefined;
    sourceBadge(card,snapshot);
    if(!estimated||snapshot.photoId)thumbnail(card,db,dish||estimated?snapshot.photoId:snapshot.productImageId,snapshot.name,undefined,{currentFoodId,blsVersion:isBLS(snapshot)?snapshot.origin.version:snapshot.blsOrigin?.origin.version});
    add(card,'strong',(estimated?'KI-Schätzung · ':dish?'Gericht · ':isBLS(snapshot)?'':'Produkt · ')+productName(entry.snapshot));
    if(dish)showIngredients(card,db,entry.snapshot,foods);
    if(!isBLS(snapshot)&&!dish&&!estimated&&!foods.some(f=>f.id===snapshot.foodId))add(card,'small','Produkt nicht mehr in der Datenbank').className='muted';
    if(estimated){
     const parts=add(card,'details');
     add(parts,'summary','Bestandteile und Verzehranteile');
     const list=add(parts,'ul');
     for(const item of snapshot.items){
      const amount=item.share.unit==='g'?number.format(item.share.value)+' g':
       number.format(fraction(item)*100)+' %';
      add(list,'li',item.name+' · '+amount+(item.notes?' · '+item.notes:''));
     }
     if(snapshot.notes)add(parts,'p',snapshot.notes);
    }
    add(card,'p',(validTime(entry.time)?entry.time:'Keine gültige Uhrzeit')+' · '+number.format(entry.amount)+' '+entry.unitLabel);
    macros(card,[entry]);
    if(entry.note)add(card,'p',entry.note);
    const controls=add(card,'div');controls.className='diary-actions';
    button(controls,estimated?'Schätzung bearbeiten':dish?'Gericht bearbeiten':'Eintrag bearbeiten',()=>visit('entry',meal,{id:entry.id,anchor:mealAnchor(detail)}));
    if(dish){
     const saved=recipes.find(r=>r.kind==='recipe-v1'&&r.sourceDishId===entry.id);
     const linked=recipes.find(r=>r.kind==='recipe-v1'&&r.id===snapshot.recipeId);
     if(saved||linked){
      const recipe=saved??linked;
      button(controls,recipe.archived?'Rezept im Archiv':'Rezept öffnen',()=>nav.visit(recipe.archived?
       {page:'menu',view:'archivedRecipes'}:{page:'recipes',view:'detail',id:recipe.id}));
     }
     if(!saved)button(controls,snapshot.recipeId?'Als neue Variante speichern':'Als Rezept speichern',()=>
      nav.visit({page:'recipes',view:'fromDish',date:day.date,id:entry.id,revision:day.revision,collapsed}));
    }
    button(controls,'Eintrag löschen',()=>{
     if(confirm('Diesen Tagebucheintrag löschen?'))changeDay(status,day,row=>{
      row.entries=row.entries.filter(item=>item.id!==entry.id);
     },mealAnchor(detail),estimated&&snapshot.photoId?{mealPhoto:{previous:snapshot.photoId}}:undefined);
    });
   }
   if(entries.length){
    const more=add(detail,'details');add(more,'summary','Mahlzeitenbilanz');remember(more,meal.id);
    balances(more,entries,[...sumEntries(entries).keys()]);
   }
  }
  button(content,'Weitere Mahlzeit hinzufügen',()=>visit('meal'));
 }
 async function changeDay(status,day,mutate,anchor,options){
  if(content.inert)return;
  content.inert=true;
  try{
   await changeDiary(db,[day],days=>mutate(days.get(day.date)),options);
   if(panel.isConnected)await showDay(day.date,anchor);
  }catch(e){showError(status,e);}
  finally{content.inert=false;}
 }
 function guardForm(form,onDiscard,isDirty,isBusy){
  const unload=event=>{if(isDirty()||isBusy()){event.preventDefault();event.returnValue='';}};
  window.addEventListener('beforeunload',unload);
  function clean(){
   window.removeEventListener('beforeunload',unload);
   setEditorGuard(null);
  }
  setEditorGuard(destination=>{
   if(isBusy()||(isDirty()&&!confirm('Ungespeicherte Änderungen verwerfen?')))return;
   clean();
   if(destination)destination();
   else onDiscard();
  });
  button(form,'Abbrechen',()=>{
   if(isBusy()||(isDirty()&&!confirm('Ungespeicherte Änderungen verwerfen?')))return;
   clean();onDiscard();
  });
  return clean;
 }
 function estimateEditor(day,meal,entry){
  content.replaceChildren();
  const id=entry?.id??crypto.randomUUID();
  const close=()=>showDay(day.date,route.anchor);
  editEstimate(content,db,entry,id,meal.name+' · '+heading.format(calendarDate(day.date)),(form,dirty,busy)=>guardForm(form,close,dirty,busy),
   async(snapshot,calculated,time,photo,clean)=>{
    const stamp=new Date().toISOString();
    await changeDiary(db,[day],days=>{
     const row=days.get(day.date);
     if(!row.meals.some(m=>m.id===meal.id))throw Error('Diese Mahlzeit ist nicht mehr verfügbar.');
     const index=row.entries.findIndex(item=>item.id===id);
     if(entry?index<0||row.entries[index].snapshot.kind!==estimateKind:index>=0)
      throw Error('Dieser Eintrag wurde inzwischen geändert. Bitte erneut öffnen.');
     const estimate={id,mealId:meal.id,time,note:'',
      unitId:'meal',unitLabel:'Mahlzeit',amount:1,snapshot,calculated,
      createdAt:entry?.createdAt??stamp,updatedAt:stamp};
     if(entry)row.entries[index]=estimate;
     else row.entries.push(estimate);
    },entry?.snapshot.photoId!==snapshot.photoId||photo?{
     mealPhoto:{previous:entry?.snapshot.photoId,replacement:photo}}:undefined);
    clean();
    if(panel.isConnected)await close();
   });
 }
 function editMeal(day,meal){
  content.replaceChildren();
  add(content,'h2',meal?'Mahlzeit umbenennen':'Weitere Mahlzeit');
  const form=add(content,'form'),name=field(form,'Name');
  name.required=true;name.value=meal?.name??'';
  const save=add(form,'button','Mahlzeit speichern');save.type='submit';
  const status=add(form,'p');status.setAttribute('role','alert');
  let busy=false;
  const clean=guardForm(form,()=>showDay(day.date),()=>name.value!==(meal?.name??''),()=>busy);
  form.onsubmit=async event=>{
   event.preventDefault();
   const value=name.value.trim();
   if(!value){status.textContent='Bitte einen Namen eingeben.';return;}
   if(busy)return;
   busy=true;form.inert=true;
   try{
    await changeDiary(db,[day],days=>{
     const row=days.get(day.date);
     if(meal)row.meals.find(item=>item.id===meal.id).name=value;
     else row.meals.push({id:crypto.randomUUID(),name:value});
    });
    clean();await showDay(day.date);
   }catch(e){showError(status,e);}
   finally{busy=false;form.inert=false;}
  };
 }
 function productName(food){return [food.name,food.brand,food.variant].filter(Boolean).join(' · ');}
 async function chooseFood(day,meal,anchor){
  const current=++view;
  content.replaceChildren();
  button(content,'Zur Tagesübersicht',()=>showDay(day.date,anchor));
  add(content,'h2',meal.name+' · Lebensmittel auswählen');
  add(content,'p',heading.format(calendarDate(day.date)));
  const search=field(content,'Lebensmittel suchen','input','search');
  const favorites=field(content,'Nur Favoriten','input','checkbox');
  button(content,'Im BLS suchen',()=>searchBLS(db,search.value,(bls,food)=>{
   if(current===view&&content.isConnected)visit('entry',meal,{bls,foodId:food?.id,anchor,query:search.value,favorites:favorites.checked});
  }));
  button(content,'+ Neues Produkt erfassen',()=>createProduct(db,food=>{
   search.value='';favorites.checked=false;
   visit('entry',meal,{foodId:food.id,anchor});
  }));
  const list=add(content,'div');
  add(list,'p','Lebensmittel werden geladen …');
  try{
   const [foods,nutrients]=await Promise.all([readDiaryStore(db,'foods'),readDiaryStore(db,'nutrients')]);
   if(current!==view||!list.isConnected)return;
   const byId=new Map(nutrients.map(item=>[item.id,item]));
   const active=foods.filter(food=>!food.archived).sort((a,b)=>a.name.localeCompare(b.name,'de'));
   function draw(){
    list.replaceChildren();
    const terms=search.value.trim().toLocaleLowerCase('de').split(/\s+/);
    const matches=active.filter(food=>(!favorites.checked||food.favorite)&&
     terms.every(term=>productName(food).toLocaleLowerCase('de').includes(term)));
    if(!matches.length)add(list,'p','Keine passenden Lebensmittel.');
    for(const food of matches){
     const choice=button(list,(food.favorite?'★ ':'')+productName(food),()=>{
      try{
       createSnapshot(food,byId.get(food.nutrientId));
       visit('entry',meal,{foodId:food.id,anchor,query:search.value,favorites:favorites.checked});
      }
      catch(error){choice.title=error.message;alert(error.message);}
     });
     choice.className='diary-food';
     if(food.blsOrigin)choice.append(' · BLS / '+food.blsOrigin.origin.version+' · persönlich');
     if(food.productImageId)loadPreview(choice,food.productImageId);
     else if(food.blsOrigin)blsPlaceholder(choice,food.blsOrigin.origin.version,{prepend:true});
    }
   }
   search.value=route.query??'';
   favorites.checked=route.favorites??false;
   search.oninput=()=>{route.query=search.value;draw();};
   favorites.onchange=()=>{route.favorites=favorites.checked;draw();};
   draw();
  }catch(e){if(list.isConnected)showError(list,e);}
 }
 function loadPreview(choice,id){
  const request=db.transaction('images').objectStore('images').get(id);
  request.onsuccess=()=>{
   if(!choice.isConnected||!(request.result?.blob instanceof Blob))return;
   const image=document.createElement('img'),url=URL.createObjectURL(request.result.blob);
   image.alt='';image.loading='eager';
   image.onload=image.onerror=()=>URL.revokeObjectURL(url);
   image.src=url;choice.prepend(image);
  };
 }
 function editEntry(day,meal,snapshot,entry,food,anchor){
  view++;
  content.replaceChildren();
  add(content,'h2',entry?'Tagebucheintrag bearbeiten':'Lebensmittel hinzufügen');
  add(content,'p',productName(snapshot)+' · '+meal.name+' · '+heading.format(calendarDate(day.date)));
  const form=add(content,'form');
  sourceBadge(content,snapshot);
  if(isBLS(snapshot)||snapshot.blsOrigin)thumbnail(content,db,snapshot.productImageId,snapshot.name,undefined,{blsVersion:isBLS(snapshot)?snapshot.origin.version:snapshot.blsOrigin.origin.version});
  const amount=field(form,'Menge');amount.inputMode='decimal';amount.value=entry?String(entry.amount).replace('.',','):'1';
  const unit=field(form,'Einheit','select');
  const unavailable=[];
  for(const item of diaryUnits(snapshot,unavailable))option(unit,item.id,item.label);
  if(unavailable.length){
   const names=unavailable.map(index=>'„'+snapshot.units[index].name+'“').join(', ');
   add(form,'p','Ohne passende Berechnungsgrundlage nicht verfügbar: '+names+
    '. Bitte prüfe die Gramm- und Milliliterangaben in den Produktdaten.').className='muted';
  }
  if(entry)unit.value=entry.unitId;
  const clock=field(form,'Uhrzeit','input','time');
  const now=new Date();
  clock.value=entry?(validTime(entry.time)?entry.time:''):[now.getHours(),now.getMinutes()].map(x=>String(x).padStart(2,'0')).join(':');
  clock.required=true;
  const date=entry&&field(form,'Verzehrdatum','input','date');
  const targetMeal=entry&&field(form,'Mahlzeit','select');
  let destination=day,loading=false,busy=false,dateGeneration=0;
  function choices(preferred){
   targetMeal.replaceChildren();
   for(const value of destination.meals)option(targetMeal,value.id,value.name);
   if(destination.meals.some(m=>m.id===preferred))targetMeal.value=preferred;
  }
  if(entry){date.value=day.date;date.required=true;choices(meal.id);}
  const noteRow=add(form,'div');noteRow.className='diary-save';
  const note=field(noteRow,'Notiz','textarea');note.value=entry?.note??'';
  const save=add(noteRow,'button','Speichern');save.type='submit';
  let more;
  if(!entry){more=add(noteRow,'button','Hinzufügen & weiteres Lebensmittel');more.type='submit';}
  const preview=add(form,'section');preview.setAttribute('aria-live','polite');
  const message=add(form,'p');message.setAttribute('role','alert');
  const fingerprint=()=>JSON.stringify([amount.value,unit.value,clock.value,note.value,date?.value,targetMeal?.value]);
  const initial=fingerprint();
  const pickAgain=()=>visit('pick',meal,{anchor,query:route.query,favorites:route.favorites});
  const discard=()=>entry?showDay(day.date,anchor):pickAgain();
  const clean=guardForm(form,discard,()=>fingerprint()!==initial,()=>busy);
  function redraw(){
   preview.replaceChildren();
   try{
    const result=calculate(snapshot,parseQuantity(amount.value),unit.value);
    balances(preview,[result],[...sumEntries([result]).keys()]);
   }catch(e){add(preview,'p',e.message);}
  }
  if(entry)date.onchange=async()=>{
   const generation=++dateGeneration;
   loading=true;save.disabled=true;targetMeal.disabled=true;
   try{
    const rows=await readDiaryStore(db,'diary');
    if(!form.isConnected||generation!==dateGeneration)return;
    destination=date.value===day.date?day:getDiaryDay(rows,date.value);
    choices(meal.id);message.textContent='';
   }catch(e){if(generation===dateGeneration)showError(message,e);}
   finally{if(generation===dateGeneration){loading=false;save.disabled=false;targetMeal.disabled=false;}}
  };
  amount.oninput=unit.onchange=redraw;redraw();
  form.onsubmit=async event=>{
   event.preventDefault();
   if(busy||loading||!form.isConnected)return;
   busy=true;form.inert=true;
   try{
    const quantity=parseQuantity(amount.value);
    const computed=calculate(snapshot,quantity,unit.value);
    const mealId=entry?targetMeal.value:meal.id;
    if((entry&&date.value!==destination.date)||!destination.meals.some(item=>item.id===mealId)){
     throw Error('Bitte eine gültige Mahlzeit des Zieltages auswählen.');
    }
    const timestamp=new Date().toISOString();
    const row={...entry,id:entry?.id??crypto.randomUUID(),mealId,amount:quantity,unitId:unit.value,
     ...computed,time:clock.value,note:note.value.trim(),snapshot,createdAt:entry?.createdAt??timestamp,updatedAt:timestamp};
    const expected=day.date===destination.date?[day]:[day,destination];
    await changeDiary(db,expected,days=>{
     const source=days.get(day.date),target=days.get(destination.date);
     if(entry){
      const index=source.entries.findIndex(item=>item.id===entry.id);
      if(source===target){source.entries[index]=row;return;}
      source.entries.splice(index,1);
     }
     target.entries.push(row);
    },{food,snapshot});
    clean();
    if(!entry||mealId!==meal.id||day!==destination)collapsed.set(destination.date+':'+mealId,false);
    if(!entry&&event.submitter===more){
     pickAgain();
    }else await showDay(destination.date,destination.date===day.date?{...anchor,id:mealId}:undefined);
   }catch(e){showError(message,e);}
   finally{busy=false;form.inert=false;}
  };
 }
 if(!route.view){
  await showDay(selected,route.scroll==null?route.anchor:null);
  if(route.scroll!=null)nav.restore();
  return;
 }
 const day=getDiaryDay(await readDiaryStore(db,'diary'),selected);
 if(!panel.isConnected)return;
 const fallback=()=>nav.fallback({page:'today',date:selected,collapsed});
 const meal=day.meals.find(item=>item.id===route.mealId);
 if(route.mealId&&!meal)return fallback();
 if(route.view==='recipe')await chooseRecipe(content,db,nav,day,meal,collapsed);
 else if(route.view==='draft')await editDraft(content,db,nav,route,day,meal);
 else if(route.view==='estimate')estimateEditor(day,meal);
 else if(route.view==='meal')editMeal(day,meal);
 else if(route.view==='pick')await chooseFood(day,meal,route.anchor);
 else if(route.id){
  const entry=day.entries.find(item=>item.id===route.id&&item.mealId===meal.id);
  if(!entry)return fallback();
  if(entry.snapshot.kind==='dish-v1')await editServing(content,db,nav,day,entry,()=>showDay(day.date,route.anchor));
  else if(entry.snapshot.kind===estimateKind)estimateEditor(day,meal,entry);
  else editEntry(day,meal,entry.snapshot,entry,null,route.anchor);
 }else if(route.bls){
  if(!validBLS(route.bls))return fallback();
  editEntry(day,meal,route.bls,null,null,route.anchor);
 }else{
  const [foods,nutrients]=await Promise.all(['foods','nutrients'].map(store=>readDiaryStore(db,store)));
  if(!panel.isConnected)return;
  const food=foods.find(item=>item.id===route.foodId&&!item.archived);
  const nutrient=nutrients.find(item=>item.id===food?.nutrientId);
  if(!food||!nutrient)return fallback();
  editEntry(day,meal,createSnapshot(food,nutrient),null,food,route.anchor);
 }
 nav.restore();
}
