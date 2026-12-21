import {add,action,field} from './kitchen-ui.js';
import {standard} from './diary-data.js';
import {showImagePreview} from './images.js';
import {exportPackage} from './product-package.js';
import {inspectProducts} from './product-import.js';

function offer(host,{blob,name},label){
 const url=URL.createObjectURL(blob);
 const link=add(host,'a',label);
 link.download=name;link.href=url;
 const clean=new MutationObserver(()=>{
  if(!link.isConnected){URL.revokeObjectURL(url);clean.disconnect();}
 });
 clean.observe(document.querySelector('main'),{childList:true,subtree:true});
 const file=new File([blob],name,{type:'application/zip'});
 if(navigator.share&&navigator.canShare?.({files:[file]})){
  action(host,'Teilen oder in Dateien sichern',async()=>{
   try{await navigator.share({files:[file]});}
   catch(e){if(e.name!=='AbortError')alert('Teilen fehlgeschlagen. Bitte die ZIP herunterladen.');}
  });
 }
}
function errorText(e){
 if(e.name==='QuotaExceededError')return 'Nicht genügend freier Speicherplatz.';
 if(/CRC32/.test(e.message))return 'Die ZIP-Prüfsumme stimmt nicht.';
 if(e.name==='Error'&&!/zip file|Corrupted|Invalid|unsupported/i.test(e.message))return e.message;
 return 'Datei oder Datenstruktur ungültig. Bitte eine unveränderte Produkt-ZIP auswählen und Speicherplatz prüfen.';
}
function showPhotos(host,images){
 if(!images.length)return;
 const box=add(host,'details');
 add(box,'summary',images.length+' Bilder ansehen');
 for(const image of images){
  const title=(image.type==='PROD'?'Produkt':'Etikett')+' · V'+image.version;
  const open=action(box,title,()=>showImagePreview(image.blob,title,open));
 }
}
const productName=f=>[f.name,f.brand,f.variant,f.pack,f.code,f.archived?'archiviert':''].filter(Boolean).join(' · ');
export async function renderProductExport(panel,db){
 const data=await new Promise((resolve,reject)=>{
  const names=['foods','nutrients','images'];
  const tx=db.transaction(names,'readonly');
  const reads=names.map(n=>tx.objectStore(n).getAll());
  tx.oncomplete=()=>resolve(Object.fromEntries(names.map((n,i)=>[n,reads[i].result])));
  tx.onabort=()=>reject(Error('Produkte konnten nicht geladen werden.'));
 });
 const foods=data.foods.sort((a,b)=>a.name.localeCompare(b.name,'de'));
 if(!foods.length){add(panel,'p','Es gibt noch keine Produkte zum Weitergeben.');return;}
 const mode=field(panel,'Auswahl','all',[['all','Alle Produkte'],['category','Nach Kategorie'],['single','Einzelne Produkte']]);
 const options=add(panel,'div'),summary=add(panel,'strong');
 summary.setAttribute('role','status');
 const preview=add(panel,'details');
 add(preview,'summary','Enthaltene Produkte und Notizen');
 const names=add(preview,'div');
 add(panel,'p','Die unverschlüsselte ZIP enthält Produktdaten samt Historien. Fotos, eingebettete Standortdaten und Notizen können Persönliches verraten. Auswahl und Bilder vor dem Teilen prüfen. Keine vollständige Datensicherung.');
 const result=add(panel,'div');
 let selected=[],revision=0;
 const create=action(panel,'Produkt-ZIP erstellen',async()=>{
  const current=revision;
  create.disabled=true;
  result.textContent='Erstelle und prüfe ZIP …';
  try{
   const pkg=await exportPackage(data,selected);
   if(current!==revision||!panel.isConnected)return;
   result.textContent='Produkt-ZIP geprüft. ';
   offer(result,pkg,'Produkt-ZIP sichern');
  }catch(e){if(current===revision)result.textContent=errorText(e);}
  finally{if(current===revision)create.disabled=false;}
 });
 panel.append(result);
 function draw(){
  const id=f=>mode.value==='category'?f.category||'':f.id;
  const labels=new Map(foods.map(f=>[id(f),mode.value==='category'?f.category||'Ohne Kategorie':productName(f)]));
  const checked=new Set();
  options.replaceChildren();
  if(mode.value!=='all')for(const [key,text] of labels){
   field(options,text,false,'checkbox',value=>{if(value)checked.add(key);else checked.delete(key);refresh();});
  }
  function refresh(){
   revision++;result.replaceChildren();
   const rows=foods.filter(f=>mode.value==='all'||checked.has(id(f)));
   selected=new Set(rows.map(f=>f.id));
   const included=r=>selected.has(r.foodId);
   summary.textContent=rows.length+' von '+foods.length+' Produkten · '+data.nutrients.filter(included).length+
    ' Nährwertversionen · '+data.images.filter(r=>included(r)&&['PROD','NW'].includes(r.type)).length+' Bilder';
   names.replaceChildren();
   for(const f of rows){
    add(names,'p',[productName(f),f.category,f.notes].filter(Boolean).join(' · '));
    showPhotos(names,data.images.filter(r=>r.foodId===f.id&&['PROD','NW'].includes(r.type)));
   }
   create.disabled=!rows.length;
  }
  refresh();
 }
 mode.onchange=draw;draw();
}

function describe(parent,item){
 add(parent,'strong',productName(item));
 add(parent,'p',[item.category,item.versions+' Nährwertversionen',item.notes].filter(Boolean).join(' · '));
 showPhotos(parent,item.pictures);
 const n=item.current;
 if(n){
  const basis=n.basis.type==='portion'?'Portion':n.basis.type==='100ml'?'100 ml':'100 g';
  const details=add(parent,'details');add(details,'summary','Nährwerte');
  add(details,'small','Je '+basis+' · '+Object.entries(n.values).filter(([,v])=>v!=null)
   .map(([k,v])=>standard[k]+' '+v.toLocaleString('de-DE')).join(' · '));
 }
}
export function renderProductImport(panel,db,nav){
 add(panel,'p','Nur NutriTrack-Produktpakete aus vertrauenswürdiger Quelle auswählen. Prüfe Treffer und Bilder vor der Übernahme. Dein Tagebuch bleibt unverändert.');
 const input=field(panel,'Produkt-ZIP','','file');
 input.accept='.zip,application/zip';
 const status=add(panel,'p'),review=add(panel,'div');
 status.setAttribute('role','status');
 function reset(){
  review.replaceChildren();input.value='';input.disabled=false;nav.guard(null);
 }
 input.onchange=async()=>{
  const file=input.files[0];
  if(!file)return;
  input.disabled=true;
  status.textContent='Prüfe Produktpaket und sichere den aktuellen Bestand …';
  try{
   const plan=await inspectProducts(db,file);
   if(!panel.isConnected)return;
   status.textContent=plan.entries.length+' Produkte geprüft. Bitte Auswahl kontrollieren.';
   const choices=[];
   for(const entry of plan.entries){
    const row=add(review,'section');row.className='exchange-row';
    describe(row,entry.product);
    add(row,'p',entry.labels.join(' · '));
    if(entry.matches.length){
     const details=add(row,'details');add(details,'summary','Lokalen Bestand vergleichen');
     for(const m of entry.matches)describe(details,m);
    }
    const options=[['skip','Überspringen']];
    if(!entry.identical)options.push(['add','Als eigenes Produkt mit allen Bildern hinzufügen']);
    if(entry.extend)options.push(['extend',entry.extend+' um neue Versionen und Bilder ergänzen']);
    const choice=field(row,'Übernahme · '+entry.product.name,entry.selected?'add':'skip',options);
    choice.disabled=entry.identical;
    choices.push(choice);
   }
   const cancel=action(review,'Import abbrechen',()=>{reset();status.textContent='Import abgebrochen. Keine Änderung.';});
   if(plan.entries.every(e=>e.identical))return;
   add(review,'h3','Persönliche Sicherheitskopie');
   add(review,'p','Die vollständige Datensicherung nur für dich aufbewahren. Nicht mit der Produkt-ZIP weitergeben.');
   offer(review,plan.safety,'Vollständige Sicherheitskopie sichern');
   const saved=field(review,'Ich habe die vollständige Sicherheitskopie extern gesichert.',false,'checkbox');
   const submit=action(review,'Auswahl übernehmen',async()=>{
    const values=choices.map(el=>el.value);
    const count=values.filter(v=>v!=='skip').length;
    if(!saved.checked||!count||submit.disabled||!confirm(count+' Produkte einschließlich zugehöriger Bilder wie ausgewählt übernehmen?'))return;
    submit.disabled=cancel.disabled=true;
    review.inert=true;nav.guard(()=>{});
    status.textContent='Übernahme wird geprüft …';
    try{
     await plan.commit(values,saved.checked);
     status.textContent=count+' Produkte übernommen. Änderungen bleiben auf diesem Gerät.';
    }catch(e){status.textContent='Keine Übernahme. '+errorText(e)+' Bitte Paket erneut prüfen.';}
    finally{review.inert=false;reset();}
   });
   const draw=()=>{submit.disabled=!saved.checked||choices.every(el=>el.value==='skip');};
   for(const el of [...choices,saved])el.onchange=draw;
   draw();
   nav.guard(proceed=>{if(confirm('Auswahl verwerfen und Import verlassen?'))proceed();});
  }catch(e){reset();status.textContent='Produkt-ZIP abgelehnt. '+errorText(e);}
 };
}
