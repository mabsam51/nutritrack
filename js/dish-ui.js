import {sourceBadge,searchBLS} from './bls-ui.js';
import {isBLS,isBLSAdditional} from './bls.js';
import {createProduct} from './foods.js';
import {add,action,field,protect,fmt,photoPicker,vesselOptions} from './kitchen-ui.js';
import {thumbnail,blsPlaceholder} from './thumb.js';
import {favorites,alphabetical,byId,netWeight,requireThat} from './kitchen-data.js';
import {draftKind,newDraft,saveDraft,vesselSnapshot,totals,share,book,fromBooking,recipeNotes,updateBooking,recipeKind,fromRecipe} from './dish-data.js';
import {readDiaryStore,createSnapshot,diaryUnits,standard,parseQuantity} from './diary-data.js';

export function nutrition(host,label,calculated){
 const details=add(host,'details');
 add(details,'summary',label+' · '+(calculated.partial.includes('energy_kcal')?'mind. ':'')+fmt(calculated.values.energy_kcal)+' kcal');
 const list=add(details,'dl');list.className='diary-balance';
 const line=(key,name,value)=>{
  const div=add(list,'div');
  add(div,'dt',name);add(div,'dd',fmt(value)+(calculated.partial.includes(key)?' (unvollständig)':''));
 };
 for(const [key,value] of Object.entries(calculated.values))line(key,standard[key]??key,value);
 for(const a of calculated.additional)if(!isBLSAdditional(a))line(JSON.stringify([a.name.trim().toLowerCase(),a.unit.trim()]),a.name+' ('+a.unit+')',a.value);
}
function ingredientEditor(host,db,row,data,changed){
 add(host,'h3','Zutaten');
 const list=add(host,'div');
 const picker=add(host,'details');add(picker,'summary','Zutat hinzufügen');
 const query=field(picker,'Produkt suchen','','search');
 const filter=field(picker,'Produktauswahl','all',[['all','Alle'],['favorite','Favoriten'],['recent','Zuletzt verwendet']]);
 action(picker,'Im BLS suchen',()=>searchBLS(db,query.value,(direct,food,nutrient)=>{
  if(!picker.isConnected)return;
  if(food){data.foods.push(food);data.nutrients.push(nutrient)}
  select(food,direct);
 }));
 const matches=add(picker,'div');
 action(picker,'+ Neues Produkt erfassen',()=>createProduct(db,(food,nutrient)=>{
  data.foods.push(food);
  data.nutrients.push(nutrient);
  select(food);
 }));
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
   sourceBadge(card,s);
   thumbnail(card,db,s.productImageId,s.name,undefined,{blsVersion:isBLS(s)?s.origin.version:s.blsOrigin?.origin.version});
   add(card,'strong',name(s));
   if(!food&&!isBLS(s)){
    add(card,'p','Produkt nicht mehr in der Datenbank').className='muted';
    const options=data.foods.filter(f=>!f.archived).sort(alphabetical);
    const select=field(card,'Produkt neu zuordnen','',[['','Gespeicherte Werte behalten'],
     ...options.map(f=>[f.id,name(f)+' · '+f.code])]);
    action(card,'Zuordnung prüfen',()=>{
     const next=byId(options,select.value);
     if(!next)return;
     try{
      const replacement=base(next),unit=diaryUnits(replacement)[0];
      if(!unit)throw Error('Keine gültige Einheit.');
      if(!confirm(name(next)+' · '+next.code+' mit seiner Nährwertbasis und seinem Bild für diese Zutat übernehmen? Menge und Einheit bitte neu angeben. Frühere Versionen bleiben erhalten.'))return;
      item.snapshot=replacement;item.amount='';item.unitId=unit.id;item.archivedAccepted=false;
      draw();changed();
     }catch(error){alert(error.message);}
    });
   }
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
  for(const food of items){
   const choice=action(matches,(food.blsOrigin?'BLS / '+food.blsOrigin.origin.version+' · persönlich · ':'')+(food.favorite?'★ ':'')+name(food),()=>select(food));
   if(food.blsOrigin&&!food.productImageId){choice.classList.add('diary-food');blsPlaceholder(choice,food.blsOrigin.origin.version,{prepend:true});}
  }
 }
 function select(food,direct){
  try{
   const snapshot=direct??base(food);
   const unitId=diaryUnits(snapshot)[0].id;
   row.ingredients.push({snapshot,amount:'',unitId,archivedAccepted:false});
   picker.open=false;query.value='';filter.value='all';draw();changed();
   list.lastElementChild.querySelector('[aria-label="Zutatenmenge"]').focus();
  }catch(e){alert(e.message);}
 }
 query.autocomplete='off';
 picker.firstElementChild.addEventListener('click',()=>{
  if(!picker.open){query.value='';filter.value='all';}
 });
 picker.ontoggle=()=>{if(picker.open)search();};
 query.oninput=filter.oninput=search;draw();
}
export function compositionEditor(host,db,nav,data,row,changed,block){
 const recipe=row.kind===recipeKind;
 const meta=recipe?row:row.details;
 const bind=(parent,target,key,label,type='text')=>field(parent,label,target[key],type,v=>{target[key]=v;changed();});
 bind(host,row,'name',recipe?'Bezeichnung':'Gerichtsname');
 if(recipe)bind(host,row,'favorite','Favorit','checkbox');
 ingredientEditor(host,db,row,data,changed);
 const photo=photoPicker(host,db,row,'GER',changed,block);
 const extra=add(host,'details');
 add(extra,'summary','Kategorie, Anleitung und Notizen');
 const groups=data.categories.filter(x=>x.kind==='recipe-category').sort(alphabetical);
 const choices=[['','Ohne Kategorie'],...groups.map(g=>[g.id,g.name])];
 if(meta.categoryId&&!byId(groups,meta.categoryId)){
  choices.push([meta.categoryId,'Frühere Kategorie nicht verfügbar']);
  extra.open=true;
 }
 field(extra,'Kategorie',meta.categoryId??'',choices,v=>{meta.categoryId=v||null;changed();});
 bind(extra,meta,'instructions','Beschreibung oder Zubereitung','textarea');
 bind(extra,meta,'notes','Notizen','textarea');
 const options=vesselOptions(data.categories);
 if(recipe){
  if(row.vesselId&&!options.some(([id])=>id===row.vesselId)){
   add(host,'p','Das frühere Gefäß ist nicht mehr verfügbar.');row.vesselId=null;
  }
  field(host,'Bevorzugtes Gefäß',row.vesselId??'',options,v=>{row.vesselId=v||null;changed();});
  bind(host,row,'net','Gewicht des fertigen Gerichts ohne Gefäß (g)','decimal');
  bind(host,row,'portions','Gesamtportionen','decimal');
  return {photo};
 }
 const stored=row.vessel,legacyKey='snapshot:'+stored?.id;
 if(stored){
  const current=byId(data.categories,stored.id);
  if(current?.kind!=='vessel'||current.tare!==stored.tare||current.name!==stored.name){
   add(host,'p','Früheres Gefäß geändert oder gelöscht. Die gespeicherte Tara bleibt bis zur Neuauswahl erhalten.');
   options.push([legacyKey,stored.name+' · '+fmt(stored.tare)+' g (gespeichert)']);
  }
 }
 let confirmed;
 field(host,'Berechnung',row.mode,[['weight','Gewicht'],['portions','Portionen']],v=>{
  row.mode=v;row.consumed='';amount.value='';resetConfirmation();changed();
 });
 field(host,'Küchengefäß',options.some(([k])=>k===legacyKey)?legacyKey:stored?.id??'',options,id=>{
  row.vessel=id===legacyKey?stored:vesselSnapshot(byId(data.categories,id));
  if(tare){tare.value=row.vessel?.tare??'';tare.parentElement.hidden=!row.vessel;}
  row.weight='';weight.value='';resetConfirmation();changed();
 });
 // A correction applies only to this booking, never to the saved vessel.
 const tare=row.kind===draftKind?null:field(host,'Tara für diese Buchung (g)',row.vessel?.tare,'decimal',v=>{
  let value=null;
  try{value=parseQuantity(v);}catch{ /* Keep the invalid input visible and block saving. */ }
  row.vessel={...row.vessel,tare:value};changed();
 });
 if(tare)tare.parentElement.hidden=!row.vessel;
 const weight=field(host,'Gewicht (g)',row.weight,'decimal',v=>{
  row.weight=v;resetConfirmation();changed();
 });
 const portions=bind(host,row,'portions','Gesamtportionen','decimal');
 const amount=bind(host,row,'consumed','Mein Verzehr','decimal');
 function resetConfirmation(){
  if(confirmed){row.confirmed=false;confirmed.checked=false;}
  layout();
 }
 function layout(){
  const byWeight=row.mode==='weight';
  if(confirmed){confirmed.parentElement.hidden=!byWeight;confirmed.checked=row.confirmed;}
  weight.parentElement.firstChild.data=(row.vessel?'Bruttogewicht':'Nettogewicht')+' (g)'+(byWeight?'':' · optional')+' ';
  portions.parentElement.firstChild.data='Gesamtportionen'+(byWeight?' · optional':'')+' ';
  amount.parentElement.firstChild.data=byWeight?'Mein Verzehr (g) ':'Meine Portionen ';
 }
 if(row.recipeId){
  const source=byId(data.recipeVersions,row.baseId);
  if(source?.net)add(host,'p','Referenzgewicht: '+fmt(source.net)+' g netto. Tatsächliches Endgewicht prüfen.');
  if(source?.vesselId&&!row.vessel)add(host,'p','Kein Gefäß übernommen. Bitte Gewicht und Gefäß prüfen.');
  confirmed=bind(host,row,'confirmed','Endgewicht geprüft und bestätigt','checkbox');
 }
 layout();
 add(host,'small','Der Anteil setzt eine gleichmäßige Verteilung voraus. Getrennte Speisen als eigene Gerichte buchen.');
 return {photo,amount};
}

function servingPreview(preview,row){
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
    const result=await saveDraft(db,structuredClone(row),picture,data);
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
 row.details??=recipeNotes(byId(data.recipeVersions,row.baseId));
 photo=compositionEditor(host,db,nav,data,row,changed,block).photo;
 if(row.recipeId){
  field(host,'Rezept speichern',row.save,[['once','Nur diese Zubereitung'],['update','Rezept aktualisieren'],['new','Als neue Variante']],v=>{row.save=v;changed();});
 }else field(host,'Als Rezept speichern',row.save==='new','checkbox',v=>{row.save=v?'new':'once';changed();});
 bind('time','Verzehrzeit','time');bind('note','Notiz','textarea');
 preview=add(host,'section');preview.setAttribute('aria-live','polite');
 function recalculate(){servingPreview(preview,row);}
 recalculate();
 const error=add(host,'p');error.setAttribute('role','alert');
 action(host,'Verzehr buchen',async()=>{
  if(busy)return;
  block(true);
  try{
   await pending;
   requireThat(!dirty,'Entwurf ist nicht gesichert. Änderungen prüfen.');
   if(row.save==='update'&&!confirm('Aktuelles Rezept als neue Version speichern?'))return;
   await book(db,structuredClone(row),day,data);
   route.collapsed.set(day.date+':'+meal.id,false);
   clear();back();
  }catch(e){error.textContent=e.message;}finally{block(false);}
 });
 action(host,'Zur Tagesübersicht',back);
 action(host,'Entwurf verwerfen',()=>nav.visit({page:'menu',view:'resetKitchen',id:row.id,fromDrafts:route.fromDrafts,draftRevision:row.revision})).className='danger-action';
}
export async function openDraft(db,nav,day,meal,collapsed){
 const row=await saveDraft(db,newDraft(day.date,meal.id));
 nav.visit({page:'today',date:day.date,view:'draft',id:row.id,mealId:meal.id,collapsed});
}


export function showIngredients(host,db,s,foods){
 const list=add(host,'details');add(list,'summary','Zutaten ('+s.ingredients.length+')');
 for(const item of s.ingredients){
  const card=add(list,'div');
  sourceBadge(card,item.snapshot);
  thumbnail(card,db,item.snapshot.productImageId,item.snapshot.name,undefined,{blsVersion:isBLS(item.snapshot)?item.snapshot.origin.version:item.snapshot.blsOrigin?.origin.version});
  if(foods&&!isBLS(item.snapshot)&&!byId(foods,item.snapshot.foodId))add(card,'small','Produkt nicht mehr in der Datenbank').className='muted';
  add(card,'span',item.snapshot.name+' · '+item.amount+' '+diaryUnits(item.snapshot).find(u=>u.id===item.unitId)?.label);
 }
}
export async function chooseRecipe(host,db,nav,day,meal,collapsed){
 add(host,'h2','Gespeichertes Gericht/Rezept auswählen');
 const data=await kitchenData(db);
 const query=field(host,'Gerichte & Rezepte suchen','','search'),list=add(host,'div');
 query.oninput=()=>{
  list.replaceChildren();
  for(const r of data.recipes.filter(r=>r.kind===recipeKind&&!r.archived&&r.name.toLowerCase().includes(query.value.toLowerCase())).sort(favorites)){
   const box=add(list,'article');
   thumbnail(box,db,r.photoId,r.name);
   action(box,(r.favorite?'★ ':'')+r.name,async()=>{
    host.inert=true;
    try{
     const row=await saveDraft(db,fromRecipe(day.date,meal.id,r,data.categories),null,data);
     nav.visit({page:'today',date:day.date,mealId:meal.id,view:'draft',id:row.id,collapsed});
    }catch(e){alert(e.message);}finally{host.inert=false;}
   });
  }
  if(!list.children.length)add(list,'p','Keine passenden aktiven Gerichte oder Rezepte.');
 };
 query.oninput();
 action(host,'Zur Tagesübersicht',()=>nav.visit({page:'today',date:day.date,collapsed}));
}
export async function editServing(host,db,nav,day,entry,back){
 const data=await kitchenData(db);
 if(!host.isConnected)return;
 host.className='kitchen';
 const row=fromBooking(entry,data);
 let dirty=false,busy=false;
 const clear=protect(nav,host,()=>dirty,()=>busy);
 const block=value=>{host.inert=busy=value;};
 add(host,'h2','Gericht bearbeiten');
 add(host,'small','Nur diese Buchung wird geändert. Gespeicherte Rezepte bleiben unverändert.');
 let mode=row.mode;
 function changed(){
  if(mode!==row.mode){extra.value='';mode=row.mode;}
  dirty=true;message.textContent='';servingPreview(preview,row);
 }
 const {photo,amount}=compositionEditor(host,db,nav,data,row,changed,block);
 const extra=field(host,'Nachschlag','','decimal',changed);
 action(host,'Nachschlag addieren',()=>{
  try{
   const total=Number((parseQuantity(row.consumed)+parseQuantity(extra.value)).toPrecision(15));
   share(row,String(total));
   amount.value=row.consumed=String(total);
   extra.value='';changed();
  }catch(e){message.textContent=e.message;}
 });
 field(host,'Verzehrzeit',row.time,'time',v=>{row.time=v;changed();});
 field(host,'Notiz',row.note,'textarea',v=>{row.note=v;changed();});
 const preview=add(host,'section');preview.setAttribute('aria-live','polite');
 const message=add(host,'p');message.setAttribute('role','alert');
 servingPreview(preview,row);
 action(host,'Änderungen speichern',async()=>{
  if(busy)return;
  block(true);
  try{
   requireThat(!extra.value,'Nachschlag zuerst addieren oder Feld leeren.');
   await updateBooking(db,day,entry,row,photo.current(),data);
   clear();back();
  }catch(e){message.textContent=e.message;}finally{block(false);}
 });
 action(host,'Abbrechen',back);
}
