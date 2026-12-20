import {flagRecipe,recipeKind} from './dish-data.js';
import {archive} from './foods.js';
import {standard,readDiaryStore} from './diary-data.js';
import {readTargets,changeArchivedProfile,format} from './target-data.js';

function add(parent,tag,text){
 const node=document.createElement(tag);
 if(text!=null)node.textContent=text;
 parent.append(node);
 return node;
}
function button(parent,label,click){
 const node=add(parent,'button',label);
 node.type='button';
 node.onclick=click;
 return node;
}
const kinds={
 archivedRecipes:{
  label:'Archivierte Rezepte',
  load:async db=>(await readDiaryStore(db,'recipes')).filter(r=>r.kind===recipeKind),
  describe:r=>r.name,
  details(db,r,row){row('Zutaten',r.ingredients.map(i=>i.snapshot.name).join(', '));},
  restore:(db,r)=>flagRecipe(db,r,'archived',false),
  resetView:'resetKitchen'
 },
 archivedFoods:{
  label:'Archivierte Lebensmittel',
  load:db=>readDiaryStore(db,'foods'),
  describe:f=>[f.name,f.brand,f.variant,f.category,f.code].filter(Boolean).join(' · '),
  async details(db,f,row){
   const nutrients=await readDiaryStore(db,'nutrients');
   const n=nutrients.find(item=>item.id===f.nutrientId);
   row('Lebensmittel-ID',f.code);
   if(f.pack)row('Packungsgröße',f.pack);
   if(n){
    row('Nährwertbasis',({portion:'Portion','100g':'100 g','100ml':'100 ml'})[n.basis?.type]);
    for(const [key,value] of Object.entries(n.values))if(value!=null)row(standard[key]??key,format(value));
    for(const value of n.additional??[])if(value.value!=null)row(value.name,format(value.value)+' '+value.unit);
   }
   for(const unit of f.units??[])row(unit.name,[unit.grams&&unit.grams+' g',unit.ml&&unit.ml+' ml'].filter(Boolean).join(' · '));
   if(f.notes)row('Notizen',f.notes);
  },
  restore:(db,f)=>archive(db,f,false),
  resetView:'resetFoods'
 },
 archivedProfiles:{
  label:'Archivierte Zielprofile',
  load:async db=>(await readTargets(db)).filter(row=>row.kind==='nz-profile-v1'),
  describe:profile=>profile.name,
  details(db,profile,row){
   const types={min:'Mindestmenge',max:'Höchstmenge',target:'Zielwert'};
   for(const goal of profile.goals)row(goal.name,types[goal.type]+' · '+format(goal.value)+' '+goal.unit);
  },
  restore:(db,profile)=>changeArchivedProfile(db,profile),
  resetView:'resetProfiles'
 }
};

export async function renderArchive(panel,db,route,nav){
 const groups=await Promise.all(Object.entries(kinds).map(async([view,kind])=>{
  const rows=(await kind.load(db)).filter(row=>row.archived);
  return {view,kind,rows};
 }));
 if(!panel.isConnected)return;
 const overview=route.view==='archive';
 add(panel,'h2','Archiv');
 const tabs=add(panel,'div');
 tabs.className=overview?'management':'archive-tabs';
 for(const {view,kind,rows} of groups){
  const btn=button(tabs,kind.label+' ('+rows.length+')',()=>nav.visit({page:'menu',view}));
  if(overview)btn.className='menu-link';
  else btn.setAttribute('aria-pressed',String(route.view===view));
 }
 if(overview){
  if(groups.every(group=>!group.rows.length))add(panel,'p','Das Archiv ist leer.');
  return;
 }
 const {kind,rows}=groups.find(group=>group.view===route.view);
 const list={page:'menu',view:route.view,query:route.query,scroll:route.listScroll};
 const status=add(panel,'p',route.message);
 delete route.message;
 status.setAttribute('role','status');
 if(route.id!=null){
  const record=rows.find(row=>row.id===route.id);
  if(!record)return nav.fallback(list);
  add(panel,'h3',kind.describe(record));
  const fields=add(panel,'dl');
  await kind.details(db,record,(label,value)=>{
   add(fields,'dt',label);add(fields,'dd',value);
  });
  const actions=add(panel,'div');
  actions.className='archive-actions';
  const finish=text=>nav.fallback({...list,message:'„'+record.name+'“ '+text,scroll:0});
  async function reactivate(){
   if(actions.inert)return;
   actions.inert=true;
   status.textContent='';
   try{
    await kind.restore(db,record);
    finish('reaktiviert.');
   }catch(error){status.textContent=error.message||'Änderung fehlgeschlagen.';status.scrollIntoView({block:'nearest'});}
   finally{actions.inert=false;}
  }
  button(actions,'Reaktivieren',reactivate);
  button(actions,'Endgültig löschen',()=>nav.visit({page:'menu',view:kind.resetView,id:record.id})).className='danger-action';
  return;
 }
 const search=add(panel,'input');
 search.type='search';
 search.placeholder='Im Archiv suchen';
 search.setAttribute('aria-label',search.placeholder);
 search.value=route.query??'';
 const results=add(panel,'div');
 results.className='management';
 search.oninput=()=>{
  route.query=search.value;
  const term=route.query.trim().toLocaleLowerCase('de');
  results.replaceChildren();
  for(const record of rows){
   const description=kind.describe(record);
   if(!description.toLocaleLowerCase('de').includes(term))continue;
   button(results,description,()=>nav.visit({...list,query:route.query,id:record.id,listScroll:window.scrollY})).className='menu-link';
  }
  if(!results.childElementCount)add(results,'p',rows.length?'Keine Treffer für diese Suche.':'Dieses Archiv ist leer.');
 };
 search.oninput();
}
