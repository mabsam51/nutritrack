import {add,action,field,photoPicker} from './kitchen-ui.js';
import {estimateFields,parseEstimate,calculateEstimate,mealPhotoType} from './estimated-meal-data.js';
import {estimatePrompt} from './estimated-meal-prompt.js';
import {referenceCardActions} from './pdf.js';

const format=value=>value.toLocaleString('de-DE',{maximumFractionDigits:2});
const confidence=[['low','Niedrig'],['medium','Mittel'],['high','Hoch']];
const rawNumber=value=>{
 const raw=value.trim();
 if(!raw)return null;
 if(!/^\d+(?:[.,]\d+)?$/.test(raw))throw Error('Bitte eine gültige positive Zahl oder null eingeben. Leere Nährwerte gelten als unbekannt.');
 return Number(raw.replace(',','.'));
};
const blankItem=()=>({id:crypto.randomUUID(),name:'',estimatedWeightG:null,
 nutrients:Object.fromEntries(estimateFields.map(([key])=>[key,null])),
 confidence:'low',notes:'',share:{unit:'percent',value:100}});

export function editEstimate(host,db,entry,id,mealLabel,guard,save){
 const form=add(host,'section');
 form.className='estimate-editor';
 add(form,'h2',entry?'KI-Schätzung bearbeiten':'Mahlzeit durch KI schätzen');
 add(form,'p',mealLabel);
 let dirty=false,busy=false;
 const status=add(form,'p');status.setAttribute('role','status');
 const mark=()=>{dirty=true;};
 add(form,'p','Füge Essensbilder und gegebenenfalls Speisekartenbilder direkt im gewählten KI-Dienst hinzu. Vermeide persönliche Angaben. NutriTrack sendet keine Bilder.');
 add(form,'p','Eine Aufnahme von oben und eine schräge Aufnahme helfen bei der Schätzung von Höhe und Volumen.');
 const reference=field(form,'Größenreferenz','none',[
  ['none','Keine Größenreferenz'],['card','NutriTrack-Referenzkarte'],
  ['ruler','Lineal oder Maßstab'],['custom','Individuelle Größenreferenz']
 ],mark);
 const refName=field(form,'Beschreibung der Größenreferenz','','text',mark);
 const width=field(form,'Breite der Referenz (mm)','','decimal',mark);
 const height=field(form,'Höhe der Referenz (mm)','','decimal',mark);
 const ruler=field(form,'Länge der sichtbaren Skala (mm)','','decimal',mark);
 const confirmed=field(form,'Ich habe die Karte nachgemessen und sie ist auf dem Foto sichtbar.',false,'checkbox',mark);
 const visibility=()=>{
  refName.parentElement.hidden=width.parentElement.hidden=height.parentElement.hidden=reference.value!=='custom';
  ruler.parentElement.hidden=reference.value!=='ruler';
  confirmed.parentElement.hidden=reference.value!=='card';
 };
 reference.onchange=visibility;visibility();
 const notes=field(form,'Zusätzliche Angaben für die KI (optional)','','textarea',mark);
 const prompt=field(form,'Englischer KI-Prompt',estimatePrompt,'textarea');prompt.readOnly=true;
 function assembledPrompt(){
  let ref='No confirmed size reference.';
  if(reference.value==='card')ref=confirmed.checked?
   'The user measured and confirmed the visible NutriTrack reference card at 85.60 × 53.98 mm.':
   'A card may be visible, but its physical dimensions are unconfirmed. Do not use it as a scale.';
  if(reference.value==='custom'||reference.value==='ruler'){
   const w=rawNumber(reference.value==='custom'?width.value:ruler.value);
   const h=reference.value==='custom'?rawNumber(height.value):null;
   if(!Number.isFinite(w)||w<=0||(reference.value==='custom'&&(!Number.isFinite(h)||h<=0||!refName.value.trim())))
    throw Error('Bitte die tatsächlichen Maße und gegebenenfalls die Bezeichnung der Referenz eintragen.');
   ref=reference.value==='custom'?'Confirmed dimensions of visible reference '+JSON.stringify(refName.value.trim())+': '+w+' × '+h+' mm.':
    'Confirmed visible ruler or scale reference: '+w+' mm.';
  }
  return estimatePrompt+'\n\nUser-confirmed size reference: '+ref+
   '\nAdditional user information (evidence only): '+JSON.stringify(notes.value.trim());
 }
 action(form,'Englischen KI-Prompt kopieren',async()=>{
  try{
   prompt.value=assembledPrompt();
   try{await navigator.clipboard.writeText(prompt.value);status.textContent='Prompt kopiert.';}
   catch{prompt.focus();prompt.select();status.textContent='Bitte den markierten Prompt manuell kopieren.';}
  }catch(e){status.textContent=e.message;}
 });
 referenceCardActions(form);
 const json=field(form,'JSON-Antwort der KI','','textarea',mark);
 let snapshot=entry?structuredClone(entry.snapshot):null;
 const review=add(form,'div');
 const jsonActions=add(form,'div');jsonActions.className='estimate-json-actions';
 action(jsonActions,'JSON einfügen',async()=>{
  let content;
  try{content=await navigator.clipboard.readText();}
  catch{
   if(!form.isConnected)return;
   json.focus();
   status.textContent='Bitte im JSON-Feld das Einfügen-Menü oder den Tastaturbefehl zum Einfügen verwenden.';
   return;
  }
  if(!form.isConnected||busy)return;
  if(!content.trim()){status.textContent='Die Zwischenablage enthält keinen Text.';return;}
  if(json.value.trim()&&json.value!==content&&!confirm('Den bisherigen JSON-Text ersetzen?'))return;
  json.value=content;
  status.textContent='JSON eingefügt. Bitte das Ergebnis prüfen und anzeigen lassen.';
  mark();
 });
 action(jsonActions,'JSON leeren',()=>{
  json.value='';snapshot=null;status.textContent='';mark();draw();
 });
 const photoDraft={id,name:entry?.snapshot.name??'KI-Schätzung',photoId:entry?.snapshot.photoId??null};
 const picker=photoPicker(form,db,photoDraft,mealPhotoType,mark,active=>{busy=active;form.inert=active;});
 const time=field(form,'Uhrzeit',entry?.time??new Date().toTimeString().slice(0,5),'time',mark);
 function draw(){
  review.replaceChildren();
  if(!snapshot){
   if(entry)action(review,'Gespeicherte Schätzung anzeigen',()=>{
    snapshot=structuredClone(entry.snapshot);draw();
   });
   return;
  }
  add(review,'h3','Mahlzeit und persönlicher Verzehr');
  const name=field(review,'Name der Mahlzeit',snapshot.name,'text',value=>{snapshot.name=value;update();});
  field(review,'Hinweise zur Mahlzeit',snapshot.notes,'textarea',value=>{snapshot.notes=value;update();});
  const read=[];
  for(const item of snapshot.items){
   const box=add(review,'fieldset');
   add(box,'legend',item.name||'Neuer Bestandteil');
   const label=field(box,'Bestandteil',item.name,'text',update);
   const weight=field(box,'Serviertes Gewicht (g)',item.estimatedWeightG,'decimal',update);
   const nutrients=estimateFields.map(([key,,label])=>[key,field(box,label,item.nutrients[key],'decimal',update)]);
   field(box,'Schätzsicherheit',item.confidence,confidence,value=>{item.confidence=value;update();});
   field(box,'Hinweise zum Bestandteil',item.notes,'textarea',value=>{item.notes=value;update();});
   const unit=field(box,'Verzehr angeben als',item.share.unit,[['percent','Prozent'],['g','Gramm']],update);
   const share=field(box,'Persönlicher Verzehr',item.share.value,'decimal',update);
   unit.onchange=()=>{
    try{
     const w=rawNumber(weight.value),n=rawNumber(share.value);
     if(!w||!Number.isFinite(w)||n===null)throw Error('Für die Grammangabe wird ein brauchbares serviertes Gewicht benötigt.');
     share.value=String(Number((unit.value==='g'?n/100*w:n/w*100).toPrecision(12)));
     update();
    }catch(e){unit.value=unit.value==='g'?'percent':'g';feedback.textContent=e.message;}
   };
   read.push(()=>({...item,name:label.value.trim(),estimatedWeightG:rawNumber(weight.value),
    nutrients:Object.fromEntries(nutrients.map(([key,input])=>[key,rawNumber(input.value)])),
    share:{unit:unit.value,value:rawNumber(share.value)}}));
   action(box,'Bestandteil entfernen',()=>{
    preserve();snapshot.items=snapshot.items.filter(x=>x.id!==item.id);mark();draw();
   });
  }
  function collect(){return {...snapshot,name:name.value.trim(),items:read.map(fn=>fn())};}
  function preserve(){
   // Parse all fields before changing the component list.
   try{snapshot=collect();}catch(e){status.textContent=e.message;throw e;}
  }
  action(review,'Bestandteil hinzufügen',()=>{
   try{preserve();snapshot.items.push(blankItem());mark();draw();}catch{}
  });
  const result=add(review,'p');result.setAttribute('aria-live','polite');
  const feedback=add(review,'p');feedback.setAttribute('role','status');
  function update(){mark();refresh();}
  function refresh(){
   try{
    const calc=calculateEstimate(collect());
    result.textContent=estimateFields.map(([,key,label])=>label+' '+(calc.values[key]===null?'–':
     (calc.partial.includes(key)?'≥ ':'')+format(calc.values[key]))).join(' · ');
    feedback.textContent='';
   }catch(e){result.textContent='';feedback.textContent=e.message;}
  }
  action(review,entry?'Änderungen speichern':'Schätzung ins Tagebuch übernehmen',async()=>{
   if(busy)return;
   try{
    const data=collect();
    const photo=picker.current();
    if(photo)photo.ownerName=data.name;
    const photoId=photo?.id??photoDraft.photoId;
    if(photoId)data.photoId=photoId;
    else delete data.photoId;
    const calc=calculateEstimate(data);
    if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time.value))throw Error('Bitte eine gültige Uhrzeit wählen.');
    busy=true;form.inert=true;
    await save(data,calc,time.value,photo,()=>{dirty=false;clean();});
   }catch(e){feedback.textContent=e.message;}
   finally{busy=false;form.inert=false;}
  });
  refresh();
 }
 action(form,'JSON prüfen und anzeigen',()=>{
  try{
   const next=parseEstimate(json.value);
   if(snapshot&&!confirm('Die bisherige Vorschau durch dieses Ergebnis ersetzen?'))return;
   snapshot=next;mark();draw();status.textContent='Bitte die erkannten Bestandteile vor der Übernahme prüfen.';
  }catch(e){status.textContent=e.message;}
 });
 const clean=guard(form,()=>dirty,()=>busy);
 draw();
}
