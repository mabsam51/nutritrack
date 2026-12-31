import {verifyTree} from './bls.js';
import {guardedWrite} from './database.js';
import {equal} from './snapshot-equality.js';
import {add,action,field} from './kitchen-ui.js';
import {helpButton} from './manual.js';

export function changeCategories(db,originals,category){
 return new Promise((resolve,reject)=>{
  if(!originals.length||new Set(originals.map(f=>f.id)).size!==originals.length||
    typeof category!=='string'||category!==category.trim())return reject(Error('Auswahl oder Kategorie ungültig.'));
  guardedWrite(db,'foods',tx=>{
   let reason;
   const store=tx.objectStore('foods'),stamp=new Date().toISOString();
   tx.oncomplete=resolve;
   tx.onabort=()=>reject(reason||tx.error||Error('Keine Kategorie geändert.'));
   for(const expected of originals){
    const read=store.get(expected.id);
    read.onsuccess=()=>{
     try{
      verifyTree(expected);
      if(!equal(read.result,expected))throw Error('Produkt inzwischen geändert: '+expected.code+'. Bitte erneut prüfen.');
      if((expected.category??'')!==category)store.put({...expected,category,updatedAt:stamp});
     }catch(error){reason=error;tx.abort();}
    };
   }
  },reject);
 });
}

// A connected component is a review group, never proof of identity.
export function duplicateGroups(foods,similar){
 const visited=new Set(),groups=[];
 for(const food of foods){
  if(food.archived||visited.has(food.id))continue;
  const group=[food];
  visited.add(food.id);
  for(const item of group)for(const match of similar(item)){
   if(!visited.has(match.id)){visited.add(match.id);group.push(match);}
  }
  if(group.length>1)groups.push(group);
 }
 return groups;
}
const title=f=>[f.code,f.name,f.brand,f.variant].filter(Boolean).join(' · ');
export function management(panel,toolbar,foods,listState,db,nav,redraw,groups){
 const categories=[...new Set(foods.map(f=>f.category).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'de'));
 const category=field(toolbar,'Produktkategorie',listState.category??'',[['','Alle Kategorien'],...categories.map(c=>[c,c])],v=>{
  listState.category=v;redraw();
 });
 if(!category.value)listState.category='';
 const selected=new Set(listState.selected?.filter(id=>foods.some(f=>f.id===id)));
 let visible=[];
 const bar=add(panel,'div');bar.className='product-tools';
 const toggle=action(bar,'Verwalten',()=>{
  listState.manage=!listState.manage;
  if(!listState.manage)selected.clear();
  redraw();
 });
 const count=add(bar,'span');count.setAttribute('role','status');
 const tools=add(panel,'div');tools.className='product-choices';
 const all=action(tools,'Alle sichtbaren Treffer auswählen',()=>{
  for(const f of visible)selected.add(f.id);
  redraw();
 });
 const clear=action(tools,'Auswahl aufheben',()=>{selected.clear();redraw();});
 const edit=action(bar,'Kategorie',editCategories);
 const remove=action(bar,'Löschen',()=>reviewDeletion(chosen()));
 remove.className='danger-action';
 const chosen=()=>foods.filter(f=>selected.has(f.id));
 function sync(){
  listState.selected=[...selected];
  const hidden=selected.size-visible.filter(f=>selected.has(f.id)).length;
  count.textContent=listState.manage?selected.size+' ausgewählt'+(hidden?' · '+hidden+' ausgeblendet':''):'';
  toggle.textContent=listState.manage?'Fertig':'Verwalten';
  toggle.setAttribute('aria-pressed',String(!!listState.manage));
  tools.hidden=edit.hidden=remove.hidden=!listState.manage;
  edit.disabled=remove.disabled=clear.disabled=!selected.size;
  all.disabled=!visible.length;
 }
 function reviewDeletion(rows){
  const ids=new Set(rows.map(f=>f.id));
  const warnings=groups().filter(g=>g.every(f=>ids.has(f.id))).map(g=>g.map(f=>f.code).join(', '));
  nav.visit({page:'menu',view:'resetFoods',selection:rows,warnings,list:{...listState,scroll:window.scrollY}});
 }
 function editCategories(){
  const rows=chosen(),dialog=add(panel,'dialog');
  dialog.className='category-review';
  const y=window.scrollY;
  const close=()=>{dialog.close();dialog.remove();window.scrollTo(0,y);};
  dialog.oncancel=e=>{e.preventDefault();close();};
  helpButton(dialog,'foods');
  add(dialog,'h2','Kategorie ändern');
  const mode=field(dialog,'Zuordnung','set',[['set','Zuweisen oder ändern'],['remove','Kategorie entfernen']]);
  const existing=field(dialog,'Vorhandene Kategorie','',[['','Eigene Eingabe'],...categories.map(c=>[c,c])]);
  const name=field(dialog,'Neue Kategorie');
  const review=add(dialog,'section');
  const status=add(dialog,'p');status.setAttribute('role','alert');
  const submit=action(dialog,'Änderung bestätigen',async()=>{
   if(submit.disabled)return;
   const value=next();
   if(!value&&mode.value!=='remove')return;
   dialog.inert=true;submit.disabled=true;
   dialog.oncancel=e=>e.preventDefault();
   nav.guard(()=>{});
   try{
    await changeCategories(db,rows,value);
    nav.guard(null);close();selected.clear();sync();nav.refresh();
   }catch(error){
    nav.guard(null);dialog.inert=false;
    dialog.oncancel=e=>{e.preventDefault();close();};
    status.textContent=error.message+' Auswahl bleibt erhalten. Liste neu laden.';
   }
  });
  action(dialog,'Abbrechen',close);
  const next=()=>mode.value==='remove'?'':existing.value||name.value.trim();
  function preview(){
   existing.parentElement.hidden=mode.value==='remove';
   name.parentElement.hidden=!!existing.value||mode.value==='remove';
   const value=next();
   review.replaceChildren();
   add(review,'h3','Vorschau · '+rows.length+' ausgewählt');
   for(const f of rows){
    const row=add(review,'p');
    add(row,'strong',title(f));
    add(row,'div',(f.category||'Ohne Kategorie')+' → '+(value||(mode.value==='remove'?'Ohne Kategorie':'Bitte eingeben')));
   }
   submit.disabled=(!value&&mode.value!=='remove')||rows.every(f=>(f.category??'')===value);
  }
  name.oninput=mode.onchange=existing.onchange=preview;
  preview();dialog.showModal();
 }
 return {
  update(rows){visible=rows;sync();},
  decorate(card,head,f){
   if(!listState.manage){
    action(card,'Löschen',()=>reviewDeletion([f])).className='danger-action';
    return;
   }
   const checkbox=add(head,'input');checkbox.type='checkbox';head.prepend(checkbox);
   checkbox.setAttribute('aria-label',title(f)+' auswählen');
   checkbox.checked=selected.has(f.id);
   card.classList.toggle('chosen',checkbox.checked);
   checkbox.onchange=()=>{
    if(checkbox.checked)selected.add(f.id);else selected.delete(f.id);
    card.classList.toggle('chosen',checkbox.checked);sync();
   };
   card.onclick=e=>{if(!e.target.closest('button,input,summary,details,a,label'))checkbox.click();};
  }
 };
}
