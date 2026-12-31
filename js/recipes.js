import {isBLS} from './bls.js';
import {add,action,field,protect,fmt,categories} from './kitchen-ui.js';
import {favorites,alphabetical,byId,requireThat} from './kitchen-data.js';
import {blankRecipe,recipeKind,flagRecipe,saveRecipe,totals,recipeFromBooking} from './dish-data.js';
import {compositionEditor,nutrition,showIngredients,kitchenData} from './dish-ui.js';
import {parseQuantity} from './diary-data.js';
import {thumbnail} from './thumb.js';

const optional=v=>String(v??'').trim()?parseQuantity(v):null;
function quantities(host,row){
 host.replaceChildren();
 try{
  nutrition(host,'Gesamt',totals(row.ingredients));
  for(const [key,label,scale] of [['net','Je 100 g',100],['portions','Je Portion',1]]){
   const value=optional(row[key]);
   if(value)nutrition(host,label,totals(row.ingredients,scale/value));
   else add(host,'small',label+' · '+(key==='net'?'Endgewicht':'Portionszahl')+' fehlt. ');
  }
 }catch(e){add(host,'p',e.message);}
}
function edit(host,db,nav,data,row,done,origin){
 let busy=false,dirty=false;
 const clear=protect(nav,host,()=>dirty,()=>busy);
 const mark=()=>{dirty=true;};
 const block=v=>{busy=host.inert=v;};
 add(host,'h2',origin?(origin.entry.snapshot.recipeId?'Als neue Variante speichern':'Als Rezept speichern'):row.revision?'Rezept bearbeiten':'Neues Gericht oder Rezept');
 if(origin)add(host,'p','Die gesamte Zubereitung wird als eigene Vorlage gespeichert. Der Verzehr bleibt unverändert.');
 for(const i of row.ingredients)i.archivedAccepted=false;
 const {photo}=compositionEditor(host,db,nav,data,row,()=>{mark();quantities(preview,row);},block);
 const preview=add(host,'section');quantities(preview,row);
 const error=add(host,'p');error.setAttribute('role','alert');
 action(host,'Rezept speichern',async()=>{
  if(busy)return;
  block(true);
  try{
   const saved=await saveRecipe(db,{...row,net:optional(row.net),portions:optional(row.portions)},photo.current(),data,origin);
   clear();done(saved);
  }catch(e){error.textContent=e.message;}finally{block(false);}
 });
 action(host,'Abbrechen',()=>nav.visit(origin?{page:'today',date:origin.day.date,collapsed:origin.collapsed}:{page:'recipes'}));
}

export async function renderRecipes(panel,db,route,nav){
 if(route.view==='categories')return categories(panel,db,nav,'recipe-category');
 const data=await kitchenData(db);
 if(!panel.isConnected)return;
 const host=add(panel,'div');host.className='kitchen';
 const active=data.recipes.filter(r=>r.kind===recipeKind&&!r.archived);
 if(route.view==='fromDish'){
  const day=data.diary.find(d=>d.kind==='diary-day-v1'&&d.date===route.date);
  const entry=day&&byId(day.entries,route.id);
  if(!entry||entry.snapshot.kind!=='dish-v1'||day.revision!==route.revision){
   add(host,'p','Die Buchung wurde geändert. Bitte im Tagebuch erneut auswählen.');
   return;
  }
  const saved=data.recipes.find(r=>r.kind===recipeKind&&r.sourceDishId===entry.id);
  if(saved){
   if(saved.archived){
    add(host,'p','Dieses Gericht ist bereits als Rezept archiviert.');
    action(host,'Zum Archiv',()=>nav.visit({page:'menu',view:'archivedRecipes'}));
    return;
   }
   return nav.fallback({page:'recipes',view:'detail',id:saved.id});
  }
  const form=recipeFromBooking(entry,data);
  return edit(host,db,nav,data,form,r=>nav.fallback({page:'recipes',view:'detail',id:r.id}),
   {day,entry,collapsed:route.collapsed});
 }
 const row=byId(active,route.id);
 const list=()=>nav.visit({page:'recipes'});
 if(route.id&&!row)return nav.fallback({page:'recipes'});
 const go=(view,r)=>nav.visit({page:'recipes',view,id:r?.id});
 if(['new','edit','duplicate'].includes(route.view)){
  let form=blankRecipe();
  if(row)form=route.view==='duplicate'?{...row,id:form.id,revision:null,name:row.name+' (Variante)',lastUsed:'',favorite:false}:row;
  if(route.view==='duplicate')delete form.sourceDishId;
  return edit(host,db,nav,data,form,r=>nav.fallback({page:'recipes',view:'detail',id:r.id}));
 }
 async function flag(r,key){
  if(host.inert)return;
  if(key==='archived'&&!confirm('Rezept archivieren? Es kann im Archiv wiederhergestellt werden.'))return;
  host.inert=true;
  try{await flagRecipe(db,r,key,!r[key]);nav.refresh();}
  catch(e){alert(e.message);}finally{host.inert=false;}
 }
 if(row){
  action(host,'Zurück zur Liste',list);
  add(host,'h2',row.name);thumbnail(host,db,row.photoId,row.name);
  const version=byId(data.recipeVersions,row.versionId);
  add(host,'p','Version '+version.number+' · '+(byId(data.categories,row.categoryId)?.name??'Ohne Kategorie'));
  if(row.vesselId)add(host,'p','Gefäß: '+(byId(data.categories,row.vesselId)?.name??'nicht mehr vorhanden'));
  showIngredients(host,db,row);
  for(const i of row.ingredients){
   const f=byId(data.foods,i.snapshot.foodId);
   if(!isBLS(i.snapshot)&&(!f||f.archived))add(host,'p',i.snapshot.name+(f?' ist archiviert.':' · Produkt nicht mehr in der Datenbank'));
   if(f&&f.nutrientId!==i.snapshot.nutrientId)add(host,'p',f.name+': Neue Nährwertversion verfügbar. Übernahme unter Bearbeiten.');
  }
  quantities(add(host,'section'),row);
  for(const [title,content] of [['Anleitung',row.instructions],['Notizen',row.notes]])if(content){
   const detail=add(host,'details');add(detail,'summary',title);add(detail,'p',content);
  }
  action(host,'Bearbeiten',()=>go('edit',row));
  action(host,'Als Variante duplizieren',()=>go('duplicate',row));
  action(host,'Archivieren',()=>flag(row,'archived'));
  action(host,'Löschen',()=>nav.visit({page:'menu',view:'resetKitchen',id:row.id})).className='danger-action';
 }else{
  action(host,'+ Gericht oder Rezept',()=>go('new'));
  action(host,'Kategorien verwalten',()=>go('categories'));
  action(host,'Zum Archiv',()=>nav.visit({page:'menu',view:'archivedRecipes'}));
  add(host,'p','Zum Zubereiten im Tagebuch das Plus der gewünschten Mahlzeit wählen.').className='muted';
  const query=field(host,'Gerichte & Rezepte suchen',route.query,'search');
  const star=field(host,'Nur Favoriten',!!route.star,'checkbox');
  const group=field(host,'Kategorie',route.group,[['','Alle'],...data.categories.filter(r=>r.kind==='recipe-category').sort(alphabetical).map(r=>[r.id,r.name])]);
  const order=field(host,'Sortierung',route.order??'favorite',[['favorite','Favoriten zuerst'],['name','Alphabetisch'],['updatedAt','Zuletzt geändert'],['lastUsed','Zuletzt verwendet']]);
  const results=add(host,'div');
  function draw(){
   Object.assign(route,{query:query.value,star:star.checked,group:group.value,order:order.value});
   results.replaceChildren();
   const rows=active.filter(r=>(!route.star||r.favorite)&&(!route.group||route.group===r.categoryId)&&
    r.name.toLowerCase().includes(route.query.trim().toLowerCase()));
   rows.sort(route.order==='favorite'?favorites:route.order==='name'?alphabetical:
    (a,b)=>b[route.order].localeCompare(a[route.order])||alphabetical(a,b));
   for(const r of rows){
    const card=add(results,'article');card.className='food-card';
    thumbnail(card,db,r.photoId,r.name);
    action(card,r.name,()=>go('detail',r));
    const favorite=action(card,r.favorite?'★':'☆',()=>flag(r,'favorite'));
    favorite.setAttribute('aria-label',r.name+' als Favorit');
    favorite.setAttribute('aria-pressed',String(r.favorite));
   }
   if(!rows.length)add(results,'p','Keine passenden Gerichte oder Rezepte.');
  }
  draw();query.oninput=group.oninput=order.oninput=star.oninput=draw;
 }
 nav.restore();
}
