import {add,action,field,protect,fmt,photoPicker,vesselOptions} from './kitchen-ui.js';
import {thumbnail} from './thumb.js';
import {favorites,byId,netWeight,requireThat} from './kitchen-data.js';
import {draftKind,newDraft,saveDraft,vesselSnapshot,totals,share,book,corrected,recipeKind,fromRecipe} from './dish-data.js';
import {readDiaryStore,createSnapshot,diaryUnits,standard,parseQuantity,changeDiary} from './diary-data.js';

export function nutrition(host,label,calculated){
 const details=add(host,'details');
 add(details,'summary',label+' · '+fmt(calculated.values.energy_kcal)+' kcal'+
  (calculated.partial.length?' · unvollständig':''));
 const list=add(details,'dl');list.className='diary-balance';
 const line=(key,name,value)=>{
  const div=add(list,'div');
  add(div,'dt',name);add(div,'dd',fmt(value)+(calculated.partial.includes(key)?' (unvollständig)':''));
 };
 for(const [key,value] of Object.entries(calculated.values))line(key,standard[key]??key,value);
 for(const a of calculated.additional)line(JSON.stringify([a.name.trim().toLowerCase(),a.unit.trim()]),a.name+' ('+a.unit+')',a.value);
 if(Object.values(calculated.values).includes(null))add(details,'p','Unbekannte Werte werden nicht als Null gezählt.');
}
export function ingredientEditor(host,db,nav,row,data,changed,canCreate){
 add(host,'h3','Zutaten');
 const list=add(host,'div');
 const picker=add(host,'details');add(picker,'summary','Zutat hinzufügen');
 const query=field(picker,'Produkt suchen','','search');
 const filter=field(picker,'Produktauswahl','all',[['all','Alle'],['favorite','Favoriten'],['recent','Zuletzt verwendet']]);
 const matches=add(picker,'div');
 if(canCreate)action(picker,'Fehlendes Produkt anlegen',()=>nav.visit({page:'foods',view:'product'}));
 const recent=new Map();
 function seen(id,time){if((recent.get(id)??'')<time)recent.set(id,time);}
 for(const day of data.diary)if(day.kind==='diary-day-v1')for(const e of day.entries){
  for(const item of e.snapshot.ingredients??[e])seen(item.snapshot.foodId,e.updatedAt);
 }
 for(const d of data.preparations)if(d.kind===draftKind)for(const i of d.ingredients)seen(i.snapshot.foodId,d.updatedAt);
 const base=f=>createSnapshot(f,byId(data.nutrients,f.nutrientId));
 const name=f=>[f.name,f.brand,f.variant].filter(Boolean).join(' · ');
 function draw(){
  list.replaceChildren();
  for(const item of row.ingredients){
   const s=item.snapshot,food=byId(data.foods,s.foodId);
   const card=add(list,'article');card.className='extra-row';
   thumbnail(card,db,s.productImageId,s.name);
   add(card,'strong',name(s));
   if(!food)add(card,'p','Produkt fehlt. Bitte ersetzen.');
   if(food?.archived)field(card,'Archiviertes Produkt bewusst weiterverwenden',item.archivedAccepted,'checkbox',v=>{item.archivedAccepted=v;changed();});
   if(food&&food.nutrientId!==s.nutrientId){
    add(card,'p','Eine neue Nährwertversion ist verfügbar. Bisherige Werte bleiben bis zur Übernahme erhalten.');
    action(card,'Neue Nährwertversion übernehmen',()=>{
     const next=base(food);
     if(!confirm('Neue Grundlage übernehmen und Menge sowie Einheit neu festlegen?'))return;
     item.snapshot=next;item.amount='';item.unitId=diaryUnits(next)[0].id;
     draw();changed();
    });
   }
   field(card,'Zutatenmenge',item.amount,'decimal',v=>{item.amount=v;changed();});
   field(card,'Zutateneinheit',item.unitId,diaryUnits(s).map(u=>[u.id,u.label]),v=>{item.unitId=v;changed();});
   action(card,'Entfernen',()=>{row.ingredients.splice(row.ingredients.indexOf(item),1);draw();changed();});
  }
 }
 function search(){
  matches.replaceChildren();
  const terms=query.value.trim().toLowerCase().split(/\s+/);
  const items=data.foods.filter(f=>!f.archived&&terms.every(t=>name(f).toLowerCase().includes(t))&&
   (filter.value==='all'||(filter.value==='favorite'?f.favorite:recent.has(f.id))));
  items.sort(filter.value==='recent'?(a,b)=>recent.get(b.id).localeCompare(recent.get(a.id)):favorites);
  if(!items.length)add(matches,'p','Keine passenden Produkte.');
  for(const food of items)action(matches,(food.favorite?'★ ':'')+name(food),()=>{
   try{
    const snapshot=base(food);
    row.ingredients.push({snapshot,amount:'',unitId:diaryUnits(snapshot)[0].id,archivedAccepted:false});
    picker.open=false;draw();changed();list.querySelectorAll('input[inputmode=decimal]')[row.ingredients.length-1].focus();
   }catch(e){alert(e.message);}
  });
 }
 picker.ontoggle=()=>{if(picker.open)search();};
 query.oninput=filter.oninput=search;draw();
}
export async function kitchenData(db){
 const names=['preparations','foods','nutrients','categories','recipes','recipeVersions','diary'];
 return Object.fromEntries(await Promise.all(names.map(async n=>[n,await readDiaryStore(db,n)])));
}
export function draftsList(host,nav,rows,collapsed){
 add(host,'h2','Offene Entwürfe');
 for(const d of rows.filter(r=>r.kind===draftKind).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt))){
  action(host,d.date+' · '+(d.name||'Ohne Titel'),()=>nav.visit({page:'today',date:d.date,mealId:d.mealId,id:d.id,view:'draft',collapsed}));
 }
}
export async function editDraft(host,db,nav,route,day,meal){
 const data=await kitchenData(db);
 if(!host.isConnected)return;
 const row=byId(data.preparations,route.id);
 const back=()=>nav.visit({page:'today',date:day.date,collapsed:route.collapsed});
 if(row?.kind!==draftKind||row.date!==day.date||row.mealId!==meal.id)return nav.fallback({page:'today',date:day.date});
 host.className='kitchen';
 add(host,'h2','Zubereitung · '+day.date+' · '+meal.name);
 const state=add(host,'p','Entwurf gespeichert');state.setAttribute('role','status');
 let dirty=false,saving=false,busy=false,photo,preview,pending;
 const block=value=>{host.inert=busy=value;};
 const clear=protect(nav,host,()=>dirty,()=>saving||busy);
 async function persist(){
  if(saving)return;
  saving=true;
  try{
   while(dirty){
    dirty=false;
    const picture=photo.current();
    state.textContent='Entwurf wird gesichert …';
    const result=await saveDraft(db,structuredClone(row),picture);
    row.revision=result.revision;row.updatedAt=result.updatedAt;photo.accept(picture);
   }
   state.textContent='Entwurf gespeichert';
  }catch(e){dirty=true;state.textContent='Nicht gespeichert. '+e.message;}
  finally{saving=false;}
 }
 function changed(){dirty=true;recalculate();if(!saving)pending=persist();}
 function bind(key,title,type='text'){
  return field(host,title,row[key],type,v=>{row[key]=v;changed();});
 }
 bind('name','Gerichtsname');
 ingredientEditor(host,db,nav,row,data,changed,true);
 photo=photoPicker(host,db,row,'GER',changed,block);
 let confirmed;
 field(host,'Berechnung',row.mode,[['weight','Gewicht'],['portions','Portionen']],v=>{
  row.mode=v;row.consumed='';amount.value='';row.confirmed=false;layout();changed();
 });
 const options=vesselOptions(data.categories);
 if(row.vessel){
  const previous=row.vessel;
  const pair=options.find(([id])=>id===row.vessel.id);
  const caption=row.vessel.name+' · '+fmt(row.vessel.tare)+' g (gespeichert)';
  if(!pair||byId(data.categories,previous.id).tare!==previous.tare){
   add(host,'p','Früheres Gefäß geändert oder gelöscht. Die gespeicherte Tara bleibt bis zur Neuauswahl erhalten.');
   options.push(['snapshot:'+previous.id,caption]);
  }
 }
 const stored=row.vessel,legacyKey='snapshot:'+stored?.id;
 const vessel=field(host,'Küchengefäß',options.some(([k])=>k===legacyKey)?legacyKey:stored?.id??'',options,id=>{
  row.vessel=id===legacyKey?stored:vesselSnapshot(byId(data.categories,id));
  row.weight='';weight.value='';row.confirmed=false;layout();changed();
 });
 const weight=field(host,'Gewicht (g)',row.weight,'decimal',v=>{
  row.weight=v;row.confirmed=false;
  if(confirmed)confirmed.checked=false;
  changed();
 });
 const portions=bind('portions','Gesamtportionen','decimal');
 const amount=bind('consumed','Mein Verzehr','decimal');
 function layout(){
  const byWeight=row.mode==='weight';
  vessel.parentElement.hidden=weight.parentElement.hidden=!byWeight;
  portions.parentElement.hidden=byWeight;
  if(confirmed){confirmed.parentElement.hidden=!byWeight;confirmed.checked=row.confirmed;}
  weight.parentElement.firstChild.data=row.vessel?'Bruttogewicht (g) ':'Nettogewicht (g) ';
  amount.parentElement.firstChild.data=byWeight?'Mein Verzehr (g) ':'Meine Portionen ';
 }
 if(row.recipeId){
  const source=byId(data.recipeVersions,row.baseId);
  if(source?.net)add(host,'p','Referenzgewicht: '+fmt(source.net)+' g netto. Tatsächliches Endgewicht prüfen.');
  if(source?.vesselId&&!row.vessel)add(host,'p','Kein Gefäß übernommen. Bitte Gewicht und Gefäß prüfen.');
  confirmed=bind('confirmed','Endgewicht geprüft und bestätigt','checkbox');
  field(host,'Rezept speichern',row.save,[['once','Nur diese Zubereitung'],['update','Rezept aktualisieren'],['new','Als neue Variante']],v=>{row.save=v;changed();});
 }else field(host,'Als Rezept speichern',row.save==='new','checkbox',v=>{row.save=v?'new':'once';changed();});
 layout();
 add(host,'small','Der Anteil setzt eine gleichmäßige Verteilung voraus. Getrennte Speisen als eigene Gerichte buchen.');
 bind('time','Verzehrzeit','time');bind('note','Notiz','textarea');
 preview=add(host,'section');preview.setAttribute('aria-live','polite');
 function recalculate(){
  preview.replaceChildren();
  try{
   nutrition(preview,'Gesamt',totals(row.ingredients));
   if(row.mode==='weight'){
    const net=netWeight(row.weight,row.vessel);
    add(preview,'p','Fertig: '+fmt(net)+' g netto');
    nutrition(preview,'Je 100 g',totals(row.ingredients,100/net));
   }else nutrition(preview,'Je Portion',totals(row.ingredients,1/parseQuantity(row.portions)));
   const result=share(row);
   nutrition(preview,'Mein Anteil · '+fmt(result.ratio*100)+' %',result.calculated);
  }catch(e){add(preview,'p',e.message);}
 }
 recalculate();
 const error=add(host,'p');error.setAttribute('role','alert');
 action(host,'Verzehr buchen',async()=>{
  if(busy)return;
  block(true);
  try{
   await pending;
   requireThat(!dirty,'Entwurf ist nicht gesichert. Änderungen prüfen.');
   if(row.save==='update'&&!confirm('Aktuelles Rezept als neue Version speichern?'))return;
   await book(db,structuredClone(row),day);
   route.collapsed.set(day.date+':'+meal.id,false);
   clear();back();
  }catch(e){error.textContent=e.message;}finally{block(false);}
 });
 action(host,'Zur Tagesübersicht',back);
 action(host,'Entwurf verwerfen',()=>nav.visit({page:'menu',view:'resetKitchen',id:row.id})).className='danger-action';
}
export async function openDraft(db,nav,day,meal,collapsed){
 const row=await saveDraft(db,newDraft(day.date,meal.id));
 nav.visit({page:'today',date:day.date,view:'draft',id:row.id,mealId:meal.id,collapsed});
}


export function showIngredients(host,db,s){
 const list=add(host,'details');add(list,'summary','Zutaten ('+s.ingredients.length+')');
 for(const item of s.ingredients){
  const card=add(list,'div');
  thumbnail(card,db,item.snapshot.productImageId,item.snapshot.name);
  add(card,'span',item.snapshot.name+' · '+item.amount+' '+diaryUnits(item.snapshot).find(u=>u.id===item.unitId)?.label);
 }
}
export async function chooseRecipe(host,db,nav,day,meal,collapsed){
 add(host,'h2','Gespeichertes Gericht/Rezept auswählen');
 const data=await kitchenData(db);
 const query=field(host,'Rezepte suchen','','search'),list=add(host,'div');
 query.oninput=()=>{
  list.replaceChildren();
  for(const r of data.recipes.filter(r=>r.kind===recipeKind&&!r.archived&&r.name.toLowerCase().includes(query.value.toLowerCase())).sort(favorites)){
   const box=add(list,'article');
   thumbnail(box,db,r.photoId,r.name);
   action(box,(r.favorite?'★ ':'')+r.name,async()=>{
    host.inert=true;
    try{
     const row=await saveDraft(db,fromRecipe(day.date,meal.id,r,data.categories));
     nav.visit({page:'today',date:day.date,mealId:meal.id,view:'draft',id:row.id,collapsed});
    }catch(e){alert(e.message);}finally{host.inert=false;}
   });
  }
  if(!list.children.length)add(list,'p','Keine passenden aktiven Rezepte.');
 };
 query.oninput();
 action(host,'Zur Tagesübersicht',()=>nav.visit({page:'today',date:day.date,collapsed}));
}
export function editServing(host,db,nav,day,entry,back){
 host.className='kitchen';
 const s=entry.snapshot;
 add(host,'h2',s.name);showIngredients(host,db,s);
 add(host,'p','Gesamt: '+fmt(s.total)+' '+entry.unitLabel+(s.vessel?' · '+s.vessel.name+' · Tara '+fmt(s.vessel.tare)+' g':''));
 const amount=field(host,'Verzehr ('+entry.unitLabel+')',entry.amount,'decimal');
 const extra=field(host,'Nachschlag','','decimal');
 const message=add(host,'p');message.setAttribute('role','alert');
 action(host,'Nachschlag addieren',()=>{
  try{
   const total=Number((parseQuantity(amount.value)+parseQuantity(extra.value)).toPrecision(15));
   corrected(entry,total);amount.value=String(total);extra.value='';redraw();
  }catch(e){message.textContent=e.message;}
 });
 const time=field(host,'Verzehrzeit',entry.time,'time'),note=field(host,'Notiz',entry.note,'textarea');
 const preview=add(host,'div');
 let dirty=false,busy=false;
 const clear=protect(nav,host,()=>dirty,()=>busy);
 function redraw(){
  dirty=true;preview.replaceChildren();message.textContent='';
  try{
   const next=corrected(entry,parseQuantity(amount.value));
   nutrition(preview,'Mein Anteil · '+fmt(next.amount/s.total*100)+' %',next.calculated);
  }catch(e){message.textContent=e.message;}
 }
 host.oninput=redraw;redraw();dirty=false;
 action(host,'Änderungen speichern',async()=>{
  if(busy)return;
  host.inert=busy=true;
  try{
   requireThat(!extra.value,'Nachschlag zuerst addieren oder Feld leeren.');
   requireThat(time.value,'Bitte Verzehrzeit eingeben.');
   const next={...corrected(entry,parseQuantity(amount.value)),time:time.value,note:note.value};
   await changeDiary(db,[day],days=>{
    const row=days.get(day.date);
    row.entries=row.entries.map(e=>e.id===entry.id?next:e);
   });
   clear();back();
  }catch(e){message.textContent=e.message;}finally{host.inert=busy=false;}
 });
 action(host,'Abbrechen',back);
}
