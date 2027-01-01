import {connect,prove,validBLS,isBLS,check} from './bls.js';
import {definition} from './anker.js';
import {blsPlaceholder} from './thumb.js';
import {helpButton} from './manual.js';
import {kitchenWrite} from './kitchen-data.js';
import {readDiaryStore} from './diary-data.js';

const label=x=>'BLS / '+x.origin.version+' · '+x.origin.row.code;
const fold=s=>(s??'').trim().toLocaleLowerCase('de');
const decimal=n=>n==null?'–':String(n).replace('.',',');
function add(host,tag,text){
 const node=document.createElement(tag);
 if(text!=null)node.textContent=text;
 host.append(node);return node;
}
function action(host,text,run){
 const b=add(host,'button',text);b.type='button';b.onclick=run;return b;
}
function box(title){
 const dlg=add(document.body,'dialog');dlg.className='bls-dialog';dlg.setAttribute('aria-label',title);
 const bar=add(dlg,'div');bar.className='bls-bar';
 add(bar,'strong',title);helpButton(bar,'bls');action(bar,'Schließen',()=>dlg.close());
 dlg.onclose=()=>dlg.remove();dlg.showModal();return dlg;
}
function details(x){
 const host=box('BLS-Originalwerte');
 if(!validBLS(x)){add(host,'p','Diese Quelle kann nicht bestätigt werden.');return}
 const {row,license}=x.origin;
 const head=add(host,'div');head.className='bls-result-head';
 blsPlaceholder(head,x.origin.version);add(head,'h2',x.name);add(host,'small',label(x));
 add(host,'p','Je 100 g essbarer Anteil · ursprünglicher Zustand laut Bezeichnung. Persönliche Änderungen sind hier nicht enthalten.');
 const list=add(host,'dl');
 const shown=new Set(Object.values(definition.mapping));
 definition.components.forEach(([,code,name,,unit],i)=>{
  if(!shown.has(code))return;
  add(list,'dt',name+' · '+code);
  const marker=row.qual[code];
  const value=row.values[i]===null?({'TR':'Spur','<LOD':'unter Nachweisgrenze','<LOQ':'unter Bestimmungsgrenze','<LOD or <LOQ':'unter Nachweis- oder Bestimmungsgrenze'}[marker]??'unbekannt'):decimal(row.values[i])+' '+unit;
  add(list,'dd',value);
 });
 add(host,'p',[license.editor,license.title,'DOI '+license.doi,license.source,license.license,license.url,license.changes].join(' · ')).className='muted';
}
export function sourceBadge(host,record){
 const x=isBLS(record)?record:record?.blsOrigin;
 if(!x)return;
 if(!validBLS(x)){add(host,'small','BLS-Herkunft nicht prüfbar');return}
 const b=action(host,label(x)+(record!==x?' · persönlich':''),()=>details(x));
 b.className='bls-badge';b.setAttribute('aria-label','Originalwerte anzeigen · '+b.textContent);
}
function conflicts(x,foods,nutrients){
 const map=new Map(nutrients.map(n=>[n.id,n]));
 const keys=['energy_kcal','protein_g','fat_g','carbohydrates_g'];
 return foods.filter(f=>{
  const o=f.blsOrigin?.origin;
  check(!(o?.version===x.origin.version&&o.row.code===x.origin.row.code),
   'Bereits übernommen als '+f.code+' · '+f.name+(f.archived?' (archiviert)':'')+'.');
  const n=map.get(f.nutrientId);
  return fold(x.name)===fold(f.name)||n?.basis.type==='100g'&&keys.every(k=>x.values[k]!=null&&n.values[k]!=null&&Math.abs(n.values[k]-x.values[k])<=(k==='energy_kcal'?5:0.5));
 }).map(f=>[f.id,f.code,f.name,f.brand,f.nutrientId,f.updatedAt]);
}
async function take(db,x){
 check(validBLS(x),'Ungeprüfte BLS-Grundlage.');
 const before=conflicts(x,...await Promise.all(['foods','nutrients'].map(n=>readDiaryStore(db,n))));
 const warning=before.length?'Mögliche Duplikate: '+before.map(a=>a.slice(1,4).filter(Boolean).join(' · ')).join(', ')+'. Trotzdem als eigenes Produkt speichern?':'Als eigenes Produkt speichern?';
 if(!confirm(x.name+' · '+label(x)+'\n'+warning+' Die Übernahme bleibt auch bei Abbruch der Eingabe erhalten.'))return;
 return kitchenWrite(db,['foods','nutrients','settings'],(rows,tx)=>{
  check(JSON.stringify(before)===JSON.stringify(conflicts(x,rows.foods,rows.nutrients)),'Die Treffer haben sich geändert. Bitte neu prüfen.');
  const value=1+(rows.settings.find(a=>a.id==='foodCounter')?.value??0);
  check(Number.isSafeInteger(value)&&value>0&&rows.foods.every(f=>Number(f.code.slice(2))<value),'Produktzähler prüfen.');
  const id=crypto.randomUUID(),nutrientId=crypto.randomUUID(),createdAt=new Date().toISOString();
  const food={id,code:'LM'+String(value).padStart(6,'0'),name:x.name,nutrientId,createdAt,updatedAt:createdAt,units:[],blsOrigin:x,
   brand:'',variant:'',category:'',pack:'',notes:'',favorite:false,archived:false,portionWeightG:null,basis:x.basis,productImageId:null,nutritionImageId:null};
  const nutrient={id:nutrientId,foodId:id,version:1,values:x.values,basis:x.basis,additional:[],createdAt};
  tx.objectStore('foods').add(food);
  tx.objectStore('nutrients').add(nutrient);
  tx.objectStore('settings').put({id:'foodCounter',value});
  tx.objectStore('settings').add({id:'nutrientVersion:'+id,value:1});
  return {food,nutrient};
 });
}
export async function searchBLS(db,term,choose,importOnly=false){
 const dlg=box('BLS 4.0');
 const query=add(dlg,'input');query.type='search';query.value=term;
 query.placeholder='Name, Zubereitung oder BLS-Code';query.setAttribute('aria-label','Im BLS suchen');
 const status=add(dlg,'p','Lade den Suchindex …');status.setAttribute('role','status');
 const results=add(dlg,'div');
 add(dlg,'small','Max Rubner-Institut (2025) · BLS 4.0 · CC BY 4.0 · Quelle und Aufbereitung über das i').className='muted';
 const limit=6;
 let index,sequence=0,waiting,busy=false;
 dlg.oncancel=e=>{if(busy)e.preventDefault()};
 const finish=(...args)=>{dlg.close();choose(...args)};
 async function draw(start=0){
  const run=++sequence;
  results.replaceChildren();
  if(!index||!dlg.open)return;
  if(!query.value.trim()){status.textContent='Gib einen Begriff ein, z. B. „Banane roh“. Die Suche läuft auf diesem Gerät.';return}
  const rows=index.find(query.value),subset=rows.slice(start,start+limit);
  status.textContent=rows.length?rows.length+' Treffer · '+(start+1)+'–'+(start+subset.length)+' · je 100 g':'Keine Treffer. Versuche ein kürzeres Wort.';
  const group=new Map();
  for(const [code,name] of subset){
   const item=add(results,'article');
   const head=add(item,'div');head.className='bls-result-head';
   blsPlaceholder(head);add(head,'strong',name);
   const desc=add(item,'small','Werte werden geprüft …');
   index.detail(code,group).then(prove).then(x=>{
    if(run!==sequence||!dlg.open)return;
    const v=x.values;
    desc.textContent=decimal(v.energy_kcal)+' kcal · Eiweiß '+decimal(v.protein_g)+' g · Fett '+decimal(v.fat_g)+' g · KH '+decimal(v.carbohydrates_g)+' g';
    sourceBadge(item,x);
    if(!importOnly)action(item,'Verwenden',()=>finish(x)).className='bls-use';
    action(item,'In meine Produkte übernehmen',async()=>{
     if(busy)return;
     busy=true;dlg.inert=true;
     try{
      const data=await take(db,x);
      if(data)finish(null,data.food,data.nutrient);
     }catch(e){desc.textContent=e.message;desc.setAttribute('role','alert')}
     finally{busy=false;dlg.inert=false}
    });
   }).catch(()=>{desc.textContent='Details fehlen oder sind ungültig. Bitte Verbindung prüfen und erneut suchen.'});
  }
  if(start)action(results,'Vorherige Treffer',()=>{draw(start-limit);dlg.scrollTop=0});
  if(start+limit<rows.length)action(results,'Weitere Treffer',()=>{draw(start+limit);dlg.scrollTop=0});
 }
 query.oninput=()=>{sequence++;results.replaceChildren();clearTimeout(waiting);waiting=setTimeout(()=>draw(),230)};
 query.focus();
 try{
  // Der TEST-Snapshot enthält einen versionierten, getrennten Katalogpfad.
  // Nur im lokalen Prüfstand liegt der Katalog auf einem zweiten Port.
  const path=new URL('../4.0-s1/',import.meta.url);
  if(NutriTrackBuild.detectEnvironment(location.href).name==='DEV'&&location.port==='48080')path.port='48081';
  index=await connect(path.href);
  if(dlg.open)draw();
 }catch{status.textContent='Der BLS-Katalog ist nicht erreichbar oder konnte nicht geprüft werden. Bereits gespeicherte Werte bleiben verfügbar.'}
}
