import {sourceBadge,searchBLS} from './bls-ui.js';
import {verifyTree,isBLSAdditional} from './bls.js';
import {blsPlaceholder} from './thumb.js';
import {management,duplicateGroups} from './product-management.js';
import {helpButton} from './manual.js';
import {equal} from './snapshot-equality.js';
import {guardedWrite} from './database.js';
import {diaryUnits} from './diary-data.js';
import {renderBatchImport} from './ai-batch.js';
import {imagePicker,imageFilename,normalizeHistory,showImagePreview} from './images.js';
const fields={energy_kcal:'Energie (kcal)',energy_kj:'Energie (kJ)',fat_g:'Fett (g)',saturated_fat_g:'Gesättigte Fettsäuren (g)',monounsaturated_fat_g:'Einfach ungesättigte Fettsäuren (g)',polyunsaturated_fat_g:'Mehrfach ungesättigte Fettsäuren (g)',carbohydrates_g:'Kohlenhydrate (g)',sugar_g:'Zucker (g)',polyols_g:'Polyole (g)',fiber_g:'Ballaststoffe (g)',protein_g:'Eiweiß (g)',salt_g:'Salz (g)'};
const el=(tag,txt,parent)=>{const n=document.createElement(tag);if(txt!==undefined)n.textContent=txt;if(parent)parent.append(n);return n};
const button=(p,t,fn)=>{const b=el('button',t,p);b.type='button';b.onclick=fn;return b};
const read=(db,store)=>new Promise((res,rej)=>{const r=db.transaction(store).objectStore(store).getAll();r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
const norm=s=>String(s||'').trim().toLocaleLowerCase('de');
export function matchesFoodQuery(food,query,{includeVariant=false}={}){
 const fields=[food.name,food.brand,food.category,food.code];
 if(includeVariant)fields.push(food.variant);
 return norm(fields.join(' ')).includes(norm(query));
}

export const foodPropertyFilters={
 favorite:food=>Boolean(food.favorite),
 brand:food=>!food.brand,
 category:food=>!food.category,
 productImage:food=>!food.productImageId,
 nutritionImage:food=>!food.nutritionImageId
};
const decimalDisplay=v=>typeof v==='number'?String(v).replace('.',','):v??'';
const num=s=>{if(!String(s).trim())return null;const n=Number(String(s).trim().replace(',','.'));if(!Number.isFinite(n)||n<0)throw Error('Bitte gültige, nichtnegative Zahlen eingeben.');return n};
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
function cleanExtraction(p){const {warnings,qualified_values,...rest}=p;return rest;}
export function save(db,old,data,values,pictures={},provenance=null){
 return new Promise((resolve,reject)=>{
  guardedWrite(db,['foods','nutrients','settings','images'],tx=>{
   const foods=tx.objectStore('foods'),nutrients=tx.objectStore('nutrients');
   const settings=tx.objectStore('settings'),images=tx.objectStore('images');
   const now=new Date().toISOString();
   let error,saved;
   tx.oncomplete=()=>resolve(saved);
   tx.onabort=()=>reject(error||tx.error||Error('Speichern fehlgeschlagen'));
   const fail=cause=>{error=cause;tx.abort();};

   function write(current,number){
    const id=current?.id??crypto.randomUUID();
    const code=current?.code??'LM'+String(number).padStart(6,'0');
    const previous=current?nutrients.get(current.nutrientId):null;
    const sourceImages=images.getAll();
    const counterKey='nutrientVersion:'+id;
    const versionCounter=settings.get(counterKey);
    const allNutrients=nutrients.getAll();
    allNutrients.onsuccess=()=>{
     try{
      verifyTree(current);
      const history=normalizeHistory({...current,...data,id,code},sourceImages.result);
      for(const row of history){
       const stored=sourceImages.result.find(item=>item.id===row.id);
       if(!stored?.filename||!stored?.version||Object.hasOwn(row,'ocr')){
        const cleaned={...row};
        delete cleaned.ocr;
        images.put(cleaned);
       }
      }
      const prev=previous?.result;
      // b001 used catalog key order and stored source-only components alongside personal extras.
      const compare=current?.blsOrigin?equal:same;
      const previousExtras=current?.blsOrigin?(prev?.additional??[]).filter(a=>!isBLSAdditional(a)):prev?.additional;
      const changed=!prev||!compare(prev.values,values)||!compare(prev.basis,data.basis)||
       !compare(previousExtras,data.additional)||Boolean(provenance);
      const nutrientId=changed?crypto.randomUUID():prev.id;
      let highest=versionCounter.result?.value??0;
      if(!Number.isSafeInteger(highest)||highest<0)throw Error('Nährwertversionszähler nicht prüfbar.');
      for(const row of allNutrients.result){
       if(row.foodId!==id)continue;
       if(!Number.isSafeInteger(row.version)||row.version<1)throw Error('Nährwertversionsverlauf nicht eindeutig.');
       highest=Math.max(highest,row.version);
       if(row.extraction&&(Object.hasOwn(row.extraction,'warnings')||Object.hasOwn(row.extraction,'qualified_values')))
        nutrients.put({...row,extraction:cleanExtraction(row.extraction)});
      }
      if(changed){
       const version=highest+1;
       if(!Number.isSafeInteger(version))throw Error('Keine neue Nährwertversionsnummer verfügbar.');
       const nutrient={id:nutrientId,foodId:id,version,basis:data.basis,values,additional:data.additional,
        source:provenance?.source||'MANUAL',...(provenance?{extraction:cleanExtraction(provenance)}:{}),createdAt:now};
       nutrients.put(nutrient);
       saved={nutrient};
       settings.put({id:counterKey,value:version});
      }

      const refs={};
      let pending=Object.values(pictures).filter(picture=>!Object.hasOwn(picture,'selection')).length;
      const writeFood=()=>{
       const food={...current,...data,...refs,id,code,nutrientId,createdAt:current?.createdAt??now,updatedAt:now};
       foods.put(food);
       if(saved)saved.food=food;
      };
      for(const [key,picture] of Object.entries(pictures)){
       if(Object.hasOwn(picture,'selection')){
        if(picture.selection!==null&&!history.some(row=>row.id===picture.selection&&row.type===picture.type))
         throw Error('Bildzuordnung ungültig');
        refs[key]=picture.selection;
        continue;
       }
       const setting='imageVersion:'+id+':'+picture.type;
       const counter=settings.get(setting);
       counter.onsuccess=()=>{
        try{
         const recorded=counter.result?.value??0;
         if(!Number.isSafeInteger(recorded)||recorded<0)throw Error('Bildversionszähler nicht prüfbar.');
         const version=1+history.filter(row=>row.type===picture.type).reduce((max,row)=>Math.max(max,row.version),recorded);
         if(!Number.isSafeInteger(version))throw Error('Keine neue Bildversionsnummer verfügbar.');
         const imageId=crypto.randomUUID();
         const row={...picture,id:imageId,foodId:id,createdAt:now,version,previousImageId:current?.[key]??null};
         row.filename=imageFilename({...data,code},row,version);
         settings.put({id:setting,value:version});
         images.put(row);
         refs[key]=imageId;
         if(--pending===0)writeFood();
        }catch(cause){fail(cause);}
       };
      }
      if(pending===0)writeFood();
     }catch(cause){fail(cause);}
    };
   }

   if(old){
    const request=foods.get(old.id);
    request.onsuccess=()=>{
     if(!request.result||!equal(request.result,old))
      fail(Error('Datensatz wurde inzwischen geändert. Bitte neu öffnen.'));
     else write(request.result);
    };
   }else{
    const request=settings.get('foodCounter');
    request.onsuccess=()=>{
     const number=(request.result?.value??0)+1;
     if(!Number.isSafeInteger(number)||number<1){fail(Error('Lebensmittelzähler nicht prüfbar.'));return;}
     settings.put({id:'foodCounter',value:number});
     write(null,number);
    };
   }
  },reject);
 });
}

export function archive(db,f,archived){
 return new Promise((resolve,reject)=>{
  guardedWrite(db,'foods',tx=>{
  const store=tx.objectStore('foods');
  const read=store.get(f.id);
  let error;
  read.onsuccess=()=>{
   const current=read.result;
   if(!current||!equal(current,f)||Boolean(current.archived)===archived){
    error=Error('Produkt wurde inzwischen geändert. Bitte Liste neu öffnen.');
    tx.abort();
    return;
   }
   try{verifyTree(current)}catch(cause){error=cause;tx.abort();return}
   store.put({...current,archived,updatedAt:new Date().toISOString()});
  };
  tx.oncomplete=resolve;
  tx.onabort=()=>reject(error||tx.error||Error('Änderung fehlgeschlagen.'));
  },reject);
 });
}

// Keep the originating editor mounted, including its guard, selected files and revision.
export async function createProduct(db,select){
 const dialog=el('dialog',undefined,document.body);
 dialog.className='product-dialog';
 helpButton(dialog,'product');
 dialog.setAttribute('aria-label','Neues Produkt erfassen');
 const panel=el('section',undefined,dialog);
 panel.className='panel';
 const scroll=window.scrollY;
 let leave;
 const close=result=>{
  dialog.close();
  dialog.remove();
  window.scrollTo(0,scroll);
  if(result)select(result.food,result.nutrient);
 };
 dialog.oncancel=e=>{e.preventDefault();if(leave)leave();else close();};
 dialog.showModal();
 await renderFoods(panel,db,{view:'product'},{
  guard:fn=>{leave=fn;},restore:()=>{},finish:close
 });
 if(dialog.open&&!leave)button(panel,'Schließen',()=>close());
}

export async function renderFoods(panel,db,route,nav){
 const setEditorGuard=nav.guard;
 const listState=route.list??={};
 const back=nav.finish??(()=>nav.visit({page:'foods',list:{...listState},scroll:listState.scroll}));
 if(route.view==='batch'){
  renderBatchImport(panel,db,back,setEditorGuard);
  nav.restore();
  return;
 }
if(!db){panel.textContent='Lokale Datenbank noch nicht bereit.';return}try{const foods=await read(db,'foods'),nutrients=await read(db,'nutrients');if(!panel.isConnected)return;const byId=new Map(nutrients.map(n=>[n.id,n]));let query=listState.query||'',filter=listState.filter||'all',sort=listState.sort||'name';panel.replaceChildren();const toolbar=el('div',undefined,panel);toolbar.className='food-toolbar';function open(view,id){
 observer?.disconnect();
 nav.visit({page:'foods',view,id,list:{...listState,query,filter,sort,scroll:window.scrollY}});
}
button(toolbar,'+ Lebensmittel',()=>open('product'));
button(toolbar,'Im BLS suchen',()=>searchBLS(db,search.value,(_,food,nutrient)=>{
 foods.push(food);nutrients.push(nutrient);byId.set(nutrient.id,nutrient);duplicates=null;
 search.value=listState.query=query=food.code;select.value=listState.filter=filter='all';draw();
},true));
button(toolbar,'KI-Massenerfassung',()=>open('batch'));
const search=el('input',undefined,toolbar);search.placeholder='Name, Marke / Hersteller, Kategorie, ID';search.type='search';search.setAttribute('aria-label','Lebensmittel suchen');const select=el('select',undefined,toolbar);select.setAttribute('aria-label','Filter');for(const [v,t] of Object.entries({all:'Alle aktiven Produkte',favorite:'Favoriten',brand:'Marke / Hersteller fehlt',category:'Kategorie fehlt',incomplete:'Grundnährwerte fehlen',productImage:'Produktbild fehlt',nutritionImage:'Nährwertbild fehlt',duplicates:'Mögliche Duplikate',archived:'Archiviert'})){const o=el('option',t,select);o.value=v}const order=el('select',undefined,toolbar);order.setAttribute('aria-label','Sortierung');for(const [v,t] of [['name','A–Z'],['recent','Zuletzt geändert']])el('option',t,order).value=v;const list=el('div',undefined,panel);const similar=(f,n)=>foods.filter(x=>x.id!==f?.id&&!x.archived&&((norm(x.name)===norm(f?.name)&&norm(x.brand)===norm(f?.brand))||(()=>{const a=byId.get(x.nutrientId);const keys=['energy_kcal','protein_g','fat_g','carbohydrates_g'];return a&&n&&same(a.basis,n.basis)&&keys.every(k=>a.values[k]!=null&&n.values[k]!=null&&Math.abs(a.values[k]-n.values[k])<= (k==='energy_kcal'?5:0.5))})()));function readImage(id){return new Promise((resolve,reject)=>{const req=db.transaction('images').objectStore('images').get(id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)});}
async function loadThumb(host){try{if(!host.isConnected)return;const record=await readImage(host.dataset.imageId);if(!host.isConnected||record?.type!==host.dataset.type||!(record.blob instanceof Blob))return;const url=URL.createObjectURL(record.blob);try{const img=new Image();img.src=url;await img.decode();if(!host.isConnected)return;const canvas=document.createElement('canvas');canvas.width=canvas.height=144;const scale=Math.min(144/img.naturalWidth,144/img.naturalHeight);const w=img.naturalWidth*scale,h=img.naturalHeight*scale;canvas.getContext('2d').drawImage(img,(144-w)/2,(144-h)/2,w,h);const preview=el('img');preview.alt=record.type==='NW'?'Nährwertbild':'Produktbild';preview.src=canvas.toDataURL('image/png');host.replaceChildren(preview);}finally{URL.revokeObjectURL(url)}}catch{/* Unlesbare Bilder behalten den Platzhalter. */}}
let observer,duplicates;
const groups=()=>duplicates??=duplicateGroups(foods,f=>similar(f,byId.get(f.nutrientId)));
const manage=route.view?null:management(panel,toolbar,foods,listState,db,nav,draw,groups);
if(manage)panel.append(list);
function draw(){
 observer?.disconnect();list.replaceChildren();
 observer=typeof IntersectionObserver==='function'?new IntersectionObserver(entries=>{
  for(const entry of entries)if(entry.isIntersecting){observer.unobserve(entry.target);loadThumb(entry.target);}
 },{rootMargin:'160px'}):null;
 const grouped=filter==='duplicates';
 const candidates=grouped?new Set(groups().flat()):null;
 const matches=foods.filter(f=>{
  const n=byId.get(f.nutrientId);
  if(Boolean(f.archived)!==(filter==='archived')||listState.category&&f.category!==listState.category)return false;
  if(!matchesFoodQuery(f,query))return false;
  if(foodPropertyFilters[filter])return foodPropertyFilters[filter](f);
  if(grouped)return candidates.has(f);
  return filter!=='incomplete'||['energy_kcal','protein_g','fat_g','carbohydrates_g'].some(k=>n?.values[k]==null);
 }).sort((a,b)=>sort==='recent'?(b.updatedAt??'').localeCompare(a.updatedAt??''):a.name.localeCompare(b.name,'de'));
 manage.update(matches);
 el('p',matches.length+' Lebensmittel',list).className='muted';
 if(!grouped){for(const f of matches)renderCard(f,list);return;}
 el('p','Ähnlichkeit ist kein Nachweis für Gleichheit. Prüfe jede Auswahl einzeln.',list);
 const groupOf=new Map();
 for(const group of groups())for(const food of group)groupOf.set(food,group);
 const sections=new Map();
 for(const f of matches){
  const group=groupOf.get(f);
  if(!sections.has(group)){
   const section=el('section',undefined,list);section.className='duplicate-group';
   el('h3','Gruppe '+(sections.size+1)+' · '+group.length+' Kandidaten',section);
   sections.set(group,section);
  }
  renderCard(f,sections.get(group));
 }
}
function picture(host,id,label,type){
 const thumb=el(id?'button':'div','▧',host);
 thumb.className='food-thumb';
 thumb.setAttribute('aria-label','Kein '+label);
 if(!id)return;
 thumb.type='button';thumb.setAttribute('aria-label',label+' vergrößern');
 thumb.dataset.imageId=id;thumb.dataset.type=type;
 thumb.onclick=async()=>{
  try{
   const image=await readImage(id);
   if(thumb.isConnected&&image?.type===type)showImagePreview(image.blob,label,thumb);
  }catch(e){if(thumb.isConnected)alert(e.message);}
 };
 if(observer)observer.observe(thumb);else loadThumb(thumb);
}
function renderCard(f,parent){
 const n=byId.get(f.nutrientId),card=el('article',undefined,parent);card.className='food-card';
 const head=el('div',undefined,card);head.className='food-card-head';
 if(f.blsOrigin&&!f.productImageId){const icon=blsPlaceholder(head,f.blsOrigin.origin.version);icon.classList.add('food-thumb');}
 else picture(head,f.productImageId,'Produktbild','PROD');
 const details=el('div',undefined,head);details.className='food-card-details';
 el('strong',(f.favorite?'★ ':'')+f.name,details);
 sourceBadge(details,f);
 el('p',[f.code,f.brand,f.variant,f.category].filter(Boolean).join(' · '),details).className='muted';
 el('p',n?(decimalDisplay(n.values.energy_kcal??'–')+' kcal · '+decimalDisplay(n.values.protein_g??'–')+' g Eiweiß / '+basisLabel(n.basis)):'Keine Nährwerte',details);
 if(filter==='duplicates'){
  el('p','Packung: '+(f.pack||'–')+' · Portion: '+((f.portionWeightG??n?.basis.grams)?decimalDisplay(f.portionWeightG??n.basis.grams)+' g':'–'),card);
  const values=Object.entries(n?.values??{}).filter(([,v])=>v!=null).map(([k,v])=>(fields[k]??k)+' '+decimalDisplay(v));
  for(const r of n?.additional??[])if(!(f.blsOrigin&&isBLSAdditional(r)))values.push(r.name+' '+decimalDisplay(r.value)+' '+r.unit);
  el('p',values.join(' · ')||'Keine Angaben',card);
  el('p','Einheiten: '+((f.units??[]).map(u=>[u.name,u.grams&&decimalDisplay(u.grams)+' g',u.ml&&decimalDisplay(u.ml)+' ml'].filter(Boolean).join(' ')).join(' · ')||'–'),card);
  if(f.nutritionImageId)picture(card,f.nutritionImageId,'Nährwertbild','NW');
 }
 el('p',(f.productImageId?'Produktbild ✓':'Kein Produktbild')+' · '+(f.nutritionImageId?'Nährwertbild ✓':'Kein Nährwertbild'),card).className='muted';
 button(card,'Bearbeiten',()=>open('product',f.id));
 if(!listState.manage)button(card,f.archived?'Wiederherstellen':'Archivieren',async()=>{
  if(!confirm(f.archived?'Produkt wiederherstellen?':'Produkt archivieren? Historische Daten bleiben erhalten.'))return;
  try{await archive(db,f,!f.archived);nav.refresh();}catch(e){alert(e.message);}
 });
 manage.decorate(card,head,f);
}
search.oninput=()=>{listState.query=query=search.value;draw()};
select.onchange=()=>{listState.filter=filter=select.value;draw()};
order.onchange=()=>{listState.sort=sort=order.value;draw()};
if(route.view==='product'){
 const food=foods.find(f=>f.id===route.id);
 if(route.id&&!food)return nav.fallback({page:'foods',list:listState,scroll:listState.scroll});
 editor(food);
}else{
 search.value=query;select.value=filter;order.value=sort;draw();
 if(route.message){
  const status=el('p',route.message);
  status.setAttribute('role','status');
  list.prepend(status);
  delete route.message;
 }
}
nav.restore();
 if(route.focusAI&&route.scroll==null)panel.querySelector('[aria-label="KI JSON Antwort"]')?.parentElement.querySelector('h3')?.scrollIntoView();
function basisLabel(b){return b.type==='100ml'?'100 ml':b.type==='portion'?'Portion':'100 g'}
function editor(f){observer?.disconnect();panel.replaceChildren();const n=byId.get(f?.nutrientId),form=el('form',undefined,panel);const actions=el('div',undefined,form);actions.className='editor-actions';const environment=document.documentElement.dataset.environment;if(environment&&environment!=='PROD'){const badge=el('span',environment,actions);badge.className='environment-badge editor-environment';}const backButton=button(actions,nav.finish?'← Zurück zur Auswahl':'← Zurück zur Produktliste',()=>leave());backButton.className='back-button';el('h2',f?'Lebensmittel bearbeiten':'Neues Lebensmittel',form);if(f)el('p',f.code,form);const input=(p,label,value='',type='text')=>{const l=el('label',label,p),i=el('input',undefined,l);i.type=type;i.value=decimalDisplay(value);if(type==='text'&&label.includes('(g'))i.inputMode='decimal';return i};const name=input(form,'Produktname *',f?.name);name.required=true;const brand=input(form,'Marke / Hersteller',f?.brand),variant=input(form,'Variante',f?.variant),category=input(form,'Kategorie',f?.category),pack=input(form,'Packungsgröße (Text, z. B. 500 g)',f?.pack),notes=input(form,'Notizen',f?.notes);const fav=el('label','Favorit ',form),check=el('input',undefined,fav);check.type='checkbox';check.checked=!!f?.favorite;let aiApplied=false,aiMeta=null;const getPictures=imagePicker(form,db,f,applyAI,inspectAI,(type,rows)=>
 nav.visit({page:'menu',view:'resetHistory',id:f.id,historyType:type,selectedImages:rows.map(row=>row.id)}));
helpButton(form.querySelector('.image-picker h2'),'pictures');
const aiArea=form.querySelector('[aria-label="KI JSON Antwort"]');
if(aiArea)helpButton(aiArea.parentElement.querySelector('h3'),'single');
helpButton(el('h2','Nährwerte',form),'nutrients');
sourceBadge(form,f);
const bl=el('label','Nährwertbasis',form),bs=el('select',undefined,bl);for(const [v,t] of [['100g','100 g'],['100ml','100 ml'],['portion','Portion']])el('option',t,bs).value=v;bs.value=n?.basis.type||'100g';const pg=input(form,'Gewicht je Portion (g, optional)',f&&Object.hasOwn(f,'portionWeightG')?f.portionWeightG:n?.basis.grams??f?.units?.find(u=>norm(u.name)==='portion')?.grams);pg.inputMode='decimal';const grid=el('div',undefined,form);grid.className='nutrient-grid';const inputs={};for(const [k,t] of Object.entries(fields)){inputs[k]=input(grid,t,n?.values[k]);inputs[k].inputMode='decimal';inputs[k].placeholder='Unbekannt'}el('h2','Weitere Nährstoffe',form);const extra=el('div',undefined,form),extras=[],storedExtras=n?.additional??[];function addExtra(a={}){const row=el('div',undefined,extra);row.className='extra-row';const x={name:input(row,'Nährstoff',a.name),value:input(row,'Menge',a.value),unit:input(row,'Einheit (z. B. mg)',a.unit),row};x.value.inputMode='decimal';extras.push(x);button(row,'Entfernen',()=>{row.remove();extras.splice(extras.indexOf(x),1)});return x;}for(const a of storedExtras)if(!(f?.blsOrigin&&isBLSAdditional(a)))addExtra(a);button(form,'+ Nährstoff',()=>addExtra());helpButton(el('h2','Eigene Maßeinheiten',form),'units');const units=el('div',undefined,form),unitRows=[];function unitData(x,read=num){
 const result={...x.original,name:x.name.value.trim()};
 for(const key of ['grams','ml']){
  const value=result[key]=read(x[key].value);
  const sourceKey=key+'Source';
  const base=x.accepted[key];
  if(value!==base.value||norm(result.name)!==base.name){
   delete result[sourceKey];
   if(value>0)result[sourceKey]='manual';
  }else if(base.source!==undefined)result[sourceKey]=base.source;
  else delete result[sourceKey];
 }
 return result;
}
const sourceLabel=source=>({manufacturer:'Herstellerangabe',ai_estimate:'KI-Näherungswert',manual:'Manuelle Eingabe'})[source]||'Herkunft unbekannt';
const previewNumber=value=>{try{return num(value);}catch{return null;}};
function updateUnitWarnings(){
 const portionWeightG=previewNumber(pg.value),type=bs.value;
 const units=unitRows.map(x=>unitData(x,previewNumber));
 const unavailable=[];
 diaryUnits({basis:{type,grams:type==='portion'?portionWeightG:null},portionWeightG,units},unavailable);
 const missing=type==='100ml'?'eine geeignete Umrechnung in Milliliter':type==='100g'?'eine geeignete Umrechnung in Gramm':'eine geeignete Umrechnung zur Portion';
 unitRows.forEach((x,index)=>{
  const unit=units[index];
  x.warning.textContent=unit.name&&(unit.grams>0||unit.ml>0)&&unavailable.includes(index)
   ? 'Die Nährwertbasis dieses Lebensmittels ist '+basisLabel({type})+'. Für diese Maßeinheit fehlt '+missing+
    '. Bitte ergänze die entsprechende Angabe. Die Maßeinheit kann derzeit nicht im Ernährungstagebuch verwendet werden.'
   : '';
  x.origin.textContent=['grams','ml'].filter(key=>unit[key]>0)
   .map(key=>(key==='grams'?'g':'ml')+': '+sourceLabel(unit[key+'Source'])).join(' · ');
 });
}
function addUnit(a={}){
 const row=el('div',undefined,units);row.className='extra-row';
 const x={name:input(row,'Einheit (z. B. EL)',a.name),grams:input(row,'Gramm pro Einheit',a.grams),
  ml:input(row,'Milliliter pro Einheit',a.ml),original:a,accepted:{}};
 for(const key of ['grams','ml'])x.accepted[key]={value:a[key]??null,source:a[key+'Source'],name:norm(a.name)};
 x.grams.inputMode=x.ml.inputMode='decimal';
 x.origin=el('small','',row);
 x.warning=el('p','',row);x.warning.setAttribute('aria-live','polite');
 unitRows.push(x);
 row.addEventListener('input',updateUnitWarnings);
 button(row,'Entfernen',()=>{row.remove();unitRows.splice(unitRows.indexOf(x),1);updateUnitWarnings();});
 updateUnitWarnings();
 return x;
}
for(const a of f?.units||[])addUnit(a);
bs.addEventListener('change',updateUnitWarnings);
pg.addEventListener('input',updateUnitWarnings);
button(form,'+ Maßeinheit',()=>addUnit());
const summary=el('section',undefined,form);summary.hidden=true;let reviewSerial=0;
function mark(input,state){input.style.outline='2px solid '+(state==='warning'?'#c83b40':state==='change'?'#d68c20':'#26946b');input.addEventListener('input',()=>{input.style.outline='';},{once:true});}
function describe(rows){summary.hidden=false;summary.replaceChildren();el('h3','Zusammenfassung der Datenübernahme',summary);el('p',rows.filter(x=>!x.old).length+' neu befüllt · '+rows.filter(x=>x.old).length+' geändert',summary);for(const x of rows)el('p',x.label+': '+(x.old||'Leer')+' → '+x.next,summary);el('p','Noch nicht dauerhaft gespeichert.',summary);summary.scrollIntoView({block:'start',behavior:'smooth'});}
function standard(k,val,warn=false){const input=inputs[k];return {key:k,label:fields[k],input,old:input.value.trim(),next:decimalDisplay(val),val,warn,identical:input.value.trim()!==''&&num(input.value)===val};}
function extraCandidate(x,i){const old=extras.find(y=>norm(y.name.value)===norm(x.name));return {key:'extra:'+i,label:x.name,input:old?.value,old:old?.value.value.trim()?old.value.value+' '+old.unit.value:old&&norm(old.unit.value)!==norm(x.unit)?'Leer ('+old.unit.value+')':'',next:decimalDisplay(x.value)+' '+x.unit,val:x.value,extra:x,target:old,identical:!!old&&old.value.value.trim()!==''&&num(old.value.value)===x.value&&norm(old.unit.value)===norm(x.unit)};}
function chooseBrand(review,{brand,manufacturer,current}){
 const field=el('label','Marke / Hersteller',review);
 const select=el('select',undefined,field);
 select.setAttribute('aria-label','Marke / Hersteller');
 const options=new Map();
 function addOption(key,label,value){
  el('option',label,select).value=key;
  options.set(key,value);
 }
 const detectedBrand=brand?.trim(), detectedManufacturer=manufacturer?.trim();
 addOption('skip','Keine Übernahme',null);
 if(current.trim())addOption('current','Bisheriger Eintrag: '+current,null);
 if(detectedBrand&&norm(detectedBrand)===norm(detectedManufacturer)){
  addOption('brand','Erkannte Marke und Hersteller: '+detectedBrand,detectedBrand);
 }else{
  if(detectedBrand)addOption('brand','Erkannte Marke: '+detectedBrand,detectedBrand);
  if(detectedManufacturer)addOption('manufacturer','Erkannter Hersteller: '+detectedManufacturer,detectedManufacturer);
 }
 addOption('custom','Eigene Eingabe',null);
 const customLabel=el('label','Eigene Eingabe für Marke / Hersteller',review);
 const custom=el('input',undefined,customLabel);
 const sync=()=>{customLabel.hidden=select.value!=='custom';custom.disabled=customLabel.hidden;};
 select.value=current.trim()?'current':detectedBrand?'brand':detectedManufacturer?'manufacturer':'skip';
 select.onchange=sync;
 sync();
 return {
  skip(){select.value='skip';sync();},
  value(){
   if(select.value!=='custom')return options.get(select.value);
   const value=custom.value.trim();
   if(!value)throw Error('Bitte eine eigene Marke oder einen Hersteller eingeben.');
   return value;
  }
 };
}
function choose(rows,source,commit,guard,host,basisChange,complete,identity){const review=host;review.hidden=false;review.replaceChildren();el('h3',source+' – Werte auswählen',review);const serial=++reviewSerial;
const identityChoice=chooseBrand(review,identity);
const choices=[];let basisNew=null;if(basisChange){const row=el('div',undefined,review);row.className='transfer-row transfer-change';el('strong','Nährwertbasis – Abweichung',row);const pair=el('div',undefined,row);pair.className='transfer-pair';for(const [v,t] of [['old',basisChange.old],['new',basisChange.next]]){const l=el('label',undefined,pair),radio=el('input',undefined,l);radio.type='radio';radio.name='basis-'+serial;radio.value=v;radio.checked=v==='old';el('small',v==='old'?'Bisherige Basis':'Erkannte Basis',l);el('strong',t,l);if(v==='new')basisNew=radio;}el('p','Keine Umrechnung. Übernahme nur mit erkannter Basis und Bestätigung der beibehaltenen Werte.',row);}let unitHeading=false;for(const x of rows){if(x.measure&&!unitHeading){el('h4','KI-ermittelte Maßeinheiten',review);unitHeading=true;}const row=el('div',undefined,review);row.className='transfer-row '+(x.warn?'transfer-warning':x.identical?'transfer-same':x.old?'transfer-change':'transfer-new');el('strong',x.label,row);if(x.identical){el('p',x.next+' · unverändert',row);continue;}if(x.warn)el('p','Warnung: Wert am Etikett prüfen.',row);if(x.old){const pair=el('div',undefined,row);pair.className='transfer-pair';for(const [v,t] of [['old',x.old],['new',x.next]]){const l=el('label',undefined,pair);const radio=el('input',undefined,l);radio.type='radio';radio.name='transfer-'+serial+'-'+x.key;radio.value=v;radio.checked=v==='old';el('small',v==='old'?'Bisheriger Wert':'Erkannter Wert',l);el('strong',t,l);if(v==='new')choices.push({x,control:radio});}}else{const l=el('label',undefined,row),c=el('input',undefined,l);c.type='checkbox';c.checked=!x.warn;el('span',x.next,l);choices.push({x,control:c});}}
button(review,'Nur neue Werte',()=>choices.forEach(({x,control})=>{control.checked=!x.old&&!x.warn;if(control.type==='radio'&&!control.checked){const old=review.querySelector('input[name="'+control.name+'"][value="old"]');if(old)old.checked=true;}}));button(review,'Auch Abweichungen',()=>choices.forEach(({x,control})=>{if(!x.warn)control.checked=true;}));button(review,'Keine',()=>{identityChoice.skip();choices.forEach(({control})=>{if(control.type==='radio'){const old=review.querySelector('input[name="'+control.name+'"][value="old"]');if(old)old.checked=true;}else control.checked=false;});});button(review,'Auswahl abbrechen',()=>{review.hidden=true;review.replaceChildren();});const transfer=button(review,'Ausgewählte Werte übernehmen',()=>{try{if(basisNew&&!basisNew.checked)throw Error('Bitte erkannte Nährwertbasis auswählen.');if(!guard())throw Error('Eingaben wurden geändert. Bitte Erkennung erneut prüfen.');const picked=choices.filter(c=>c.control.checked).map(c=>c.x);if(picked.some(x=>x.warn)&&!confirm('Warnwerte wirklich übernehmen? Bitte Etikett prüfen.'))return;commit(picked,identityChoice.value());review.hidden=true;review.replaceChildren();complete();}catch(e){alert(e.message)}});if(basisNew){const sync=()=>{transfer.disabled=!basisNew.checked;};review.addEventListener('change',sync);sync();}review.scrollIntoView({block:'start',behavior:'smooth'});}
function fingerprint(){return JSON.stringify([brand.value,bs.value,pg.value,Object.values(inputs).map(x=>x.value),extras.map(x=>[x.name.value,x.value.value,x.unit.value]),unitRows.map(x=>unitData(x,previewNumber))]);}
function measureCandidates(v){
 const suggestions=new Map((v.units??[]).map(unit=>[norm(unit.name),{...unit}]));
 for(const [name,grams,ml] of [['Stück',v.package.unit_weight_g,null],
  ['Portion',v.package.serving_weight_g||(v.basis.type==='portion'?v.basis.grams:null),
   v.basis.type==='portion'?v.basis.milliliters:null]]){
  if(!(grams>0||ml>0))continue;
  const key=norm(name),unit=suggestions.get(key)??{name,grams:null,ml:null};
  for(const [dimension,value] of [['grams',grams],['ml',ml]]){
   if((unit[dimension]===null||unit[dimension+'Source']==='ai_estimate')&&value>0){unit[dimension]=value;unit[dimension+'Source']='manufacturer';}
  }
  suggestions.set(key,unit);
 }
 return [...suggestions.values()].flatMap((unit,index)=>{
  const target=unitRows.find(x=>norm(x.name.value)===norm(unit.name));
  const existing=target&&unitData(target);
  return ['grams','ml'].map(key=>{
   const dimension=key==='grams'?'g':'ml',old=existing?.[key],value=unit[key];
   const describe=(amount,source)=>decimalDisplay(amount)+' '+dimension+' · '+sourceLabel(source);
   return {key:'measure-'+index+'-'+key,label:unit.name+' · '+dimension,measure:{unit,key},val:value,
    identical:value===null||old===value,next:value==null?'Nicht angegeben':describe(value,unit[key+'Source']),
    old:old==null?'':describe(old,existing[key+'Source'])};
  });
 });
}
function applyRows(picked){for(const x of picked){const state=x.warn?'warning':x.old?'change':'new';if(x.measure){
 const {unit,key}=x.measure;
 const target=unitRows.find(row=>norm(row.name.value)===norm(unit.name))||addUnit({name:unit.name});
 target[key].value=decimalDisplay(x.val);
 target.accepted[key]={value:x.val,source:unit[key+'Source'],name:norm(unit.name)};
 mark(target[key],state);
}else if(x.extra){const target=x.target||addExtra({name:x.extra.name,unit:x.extra.unit});target.value.value=decimalDisplay(x.val);target.unit.value=x.extra.unit;mark(target.value,state);if(x.old)mark(target.unit,state);}else{x.input.value=decimalDisplay(x.val);mark(x.input,state);}}}
function inspectAI(v){const conflicts={};let block=null;const b=v.basis,occupied=Object.values(inputs).some(i=>i.value.trim())||extras.some(x=>x.value.value.trim())||Boolean(aiMeta);if(!b.type)block='Nährwertbasis fehlt.';else if(b.type==='portion'&&(b.milliliters!=null||!(b.grams>0)))block='Portionsimport benötigt ein positives Portionsgewicht in Gramm.';const basisChange=!block&&(bs.value!==b.type||(b.type==='portion'&&num(pg.value)!==b.grams))?{old:bs.value==='portion'?'Portion ('+(pg.value||'unbekannt')+' g)':basisLabel({type:bs.value}),next:b.type==='portion'?'Portion ('+decimalDisplay(b.grams)+' g)':basisLabel(b),occupied}:null;for(const [k,val] of Object.entries(v.nutrients))if(val!==null&&inputs[k].value.trim()&&num(inputs[k].value)!==val)conflicts[k]='Vorhanden: '+inputs[k].value;v.additional_nutrients.forEach((x,i)=>{const old=extras.find(y=>norm(y.name.value)===norm(x.name));if(old&&(norm(old.unit.value)!==norm(x.unit)||(old.value.value.trim()&&x.value!==null&&num(old.value.value)!==x.value)))conflicts['extra:'+i]='Vorhanden: '+old.value.value+' '+old.unit.value;});return {conflicts,block,basisChange};}
function applyAI(v,host,complete){const inspection=inspectAI(v);if(inspection.block)throw Error(inspection.block);const b=v.basis,n=v.nutrients,w=new Set();for(const [part,total] of [['sugar_g','carbohydrates_g'],['saturated_fat_g','fat_g'],['polyols_g','carbohydrates_g'],['monounsaturated_fat_g','fat_g'],['polyunsaturated_fat_g','fat_g']])if(n[part]!=null&&n[total]!=null&&n[part]>n[total])w.add(part);if(n.energy_kj!=null&&n.energy_kcal!=null&&Math.abs(n.energy_kj-n.energy_kcal*4.184)>Math.max(10,n.energy_kj*.08))w.add('energy_kj');if(b.type==='100g')for(const k of Object.keys(n))if(k.endsWith('_g')&&n[k]>100)w.add(k);const rows=Object.entries(n).filter(([k,val])=>val!==null).map(([k,val])=>standard(k,val,w.has(k)));const seen=new Set();v.additional_nutrients.forEach((x,i)=>{if(x.value!==null&&!seen.has(norm(x.name))){seen.add(norm(x.name));rows.push(extraCandidate(x,i));}});rows.push(...measureCandidates(v));const stamp=fingerprint();choose(rows,'KI',(picked,selectedBrand)=>{if(inspectAI(v).block)throw Error(inspectAI(v).block);if(!confirm(inspection.basisChange?'Nährwertbasis von '+inspection.basisChange.old+' auf '+inspection.basisChange.next+' ändern? Alle beibehaltenen Werte müssen bereits zur neuen Basis gehören. Es findet keine Umrechnung statt.':'Bezugszustand und Nährwertbasis stimmen mit dem Etikett überein?'))throw Error('Übernahme abgebrochen.');bs.value=b.type;applyRows(picked);const changes=[...picked];if(inspection.basisChange){mark(bs,'change');changes.unshift({label:'Nährwertbasis',old:inspection.basisChange.old,next:inspection.basisChange.next});if(b.type==='portion'&&num(pg.value)!==b.grams){const old=pg.value;pg.value=decimalDisplay(b.grams);mark(pg,old?'change':'new');changes.push({label:'Portionsgewicht',old,next:pg.value});}}function fill(input,val,label){if(!input.value.trim()&&val!==null&&val!==undefined&&String(val).trim()){input.value=decimalDisplay(val);mark(input,'new');changes.push({label,old:'',next:input.value});}}const incomingPortion=b.type==='portion'?b.grams:v.package.serving_weight_g;if(incomingPortion>0&&picked.some(x=>x.measure?.key==='grams'&&norm(x.measure.unit.name)==='portion'&&x.val===incomingPortion))fill(pg,incomingPortion,'Portionsgewicht');for(const [input,val,label] of [[name,v.name,'Produktname'],[variant,v.variant,'Variante']])fill(input,val,label);if(selectedBrand!==null&&selectedBrand!==brand.value){
 const old=brand.value;
 brand.value=selectedBrand;
 mark(brand,old?'change':'new');
 changes.push({label:'Marke / Hersteller',old,next:selectedBrand});
}const p=v.package;fill(pack,[p.weight_g!=null?p.weight_g+' g':null,p.volume_ml!=null?p.volume_ml+' ml':null,p.quantity!=null?p.quantity+' Stück':null,p.servings_per_package!=null?p.servings_per_package+' Portionen':null].filter(Boolean).join(' · '),'Packungsgröße');if(b.product_state)fill(notes,'Bezugszustand: '+b.product_state,'Notizen');updateUnitWarnings();const imported=Object.fromEntries(picked.filter(x=>!x.extra&&!x.measure).map(x=>[x.key,x.val]));if(inspection.basisChange||picked.some(x=>!x.measure)){
aiApplied=true;aiMeta={source:'AI_LABEL_EXTRACTION',basis:{type:b.type,grams:b.type==='portion'?b.grams:null},imported:{...aiMeta?.imported,...imported},product_state:b.product_state??null};
}describe(changes);},()=>fingerprint()===stamp,host,inspection.basisChange,complete,{brand:v.brand,manufacturer:v.manufacturer,current:brand.value});return 'Bitte Werte in der Auswahl prüfen.';}
const err=el('p','',form);err.setAttribute('role','alert');const submit=el('button','Speichern',form);submit.type='submit';button(form,'Abbrechen',()=>leave());const snapshot=()=>JSON.stringify([name.value,brand.value,variant.value,category.value,pack.value,notes.value,check.checked,fingerprint(),unitRows.map(x=>[x.name.value,x.grams.value,x.ml.value])]);const initial=snapshot();let saving=false,leaveDialog;
function dirty(){return snapshot()!==initial||getPictures.dirty()||getPictures.pendingAI();}
function unload(event){
 if(saving||dirty()){event.preventDefault();event.returnValue='';}
}
window.addEventListener('beforeunload',unload);
function finishEditing(destination){
 window.removeEventListener('beforeunload',unload);
 setEditorGuard(null);
 getPictures.dispose();
 form.remove();
 return destination();
}
function leave(destination=back){
 if(!form.isConnected||saving||leaveDialog)return;
 if(!dirty()){
  finishEditing(destination);
  return;
 }
 const scroll=window.scrollY;
 const dialog=el('dialog',undefined,form);
 leaveDialog=dialog;
 const heading=el('p','Ungespeicherte Änderungen',dialog);
 heading.id='unsaved-changes';
 dialog.setAttribute('aria-labelledby',heading.id);
 function close(){
  dialog.close();
  dialog.remove();
  leaveDialog=null;
  window.scrollTo(0,scroll);
 }
 button(dialog,'Speichern',()=>{close();saveForm(destination);});
 button(dialog,'Verwerfen',()=>{close();finishEditing(destination);});
 button(dialog,'Weiter bearbeiten',close);
 dialog.addEventListener('cancel',e=>{e.preventDefault();close();});
 dialog.showModal();
}
setEditorGuard(leave);
if(!nav.finish)nav.restore();
form.onsubmit=e=>{e.preventDefault();saveForm(back);};
async function saveForm(destination){
 if(!form.isConnected||saving||leaveDialog)return;
 if(getPictures.pendingAI()){
  err.textContent='Bitte die offene KI-Bearbeitung abschließen oder die KI-Arbeitsdaten ausdrücklich verwerfen.';
  err.scrollIntoView({block:'nearest'});
  return;
 }
 saving=true;
 submit.disabled=true;
 err.textContent='';
 try{
  if(!form.reportValidity())return;
if(!name.value.trim())throw Error('Produktname fehlt.');const portionWeightG=num(pg.value);const basis={type:bs.value,grams:bs.value==='portion'?portionWeightG:null};if(portionWeightG===0)throw Error('Portionsgewicht muss größer als null sein.');if(aiApplied&&(!same(basis,aiMeta.basis)))throw Error('Nährwertbasis nach KI-Import geändert. Bitte Maske neu öffnen und Werte mit passender Basis erfassen.');if(aiApplied&&!confirm('Alle KI-Angaben anhand des Etiketts geprüft?'))return;const values=Object.fromEntries(Object.entries(inputs).map(([k,i])=>[k,num(i.value)]));const additional=extras.map(x=>({name:x.name.value.trim(),value:num(x.value.value),unit:x.unit.value.trim()}));if(additional.some(x=>!x.name||!x.unit))throw Error('Weitere Nährstoffe benötigen Name und Einheit.');const conversions=unitRows.map(x=>unitData(x));if(conversions.some(x=>!x.name||!(x.grams>0||x.ml>0)||x.grams===0||x.ml===0))throw Error('Maßeinheiten benötigen Name und positive Umrechnung.');if(new Set(conversions.map(x=>norm(x.name))).size!==conversions.length)throw Error('Maßeinheiten dürfen nicht doppelt vorkommen.');const data={name:name.value.trim(),brand:brand.value.trim(),variant:variant.value.trim(),category:category.value.trim(),pack:pack.value.trim(),notes:notes.value.trim(),favorite:check.checked,portionWeightG,basis,additional,units:conversions};const dup=similar({...data,id:f?.id},{basis,values});if(dup.length&&!confirm('Mögliche Duplikate: '+dup.map(x=>x.name).join(', ')+'. Trotzdem speichern?'))return;const provenance=aiApplied?{...aiMeta,source:'AI_LABEL_EXTRACTION',imported:Object.fromEntries(Object.entries(aiMeta.imported).filter(([k,v])=>values[k]===v))}:null;const pictures=getPictures();form.inert=true;const saved=await save(db,f,data,values,pictures,provenance);await finishEditing(()=>destination(saved))}catch(e){err.textContent=e.message||'Speichern fehlgeschlagen.'}finally{form.inert=false;saving=false;submit.disabled=false}}}
}catch(e){panel.textContent='Lebensmitteldatenbank konnte nicht geladen werden: '+e.message}}
