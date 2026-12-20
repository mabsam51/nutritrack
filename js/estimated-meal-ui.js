import {add,action,field} from './kitchen-ui.js';
import {estimateFields,parseEstimate,calculateEstimate} from './estimated-meal-data.js';
import {estimatePrompt} from './estimated-meal-prompt.js';
import {preparePicture,readOptimization,detectImageMime} from './image-optimization.js';
import {pdfActions} from './pdf.js';
import {backupLimit} from './backup.js';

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

export function editEstimate(host,db,entry,mealLabel,guard,save){
 const form=add(host,'section');
 form.className='estimate-editor';
 add(form,'h2',entry?'KI-Schätzung bearbeiten':'Mahlzeit durch KI schätzen');
 add(form,'p',mealLabel);
 let dirty=false,busy=false;
 const status=add(form,'p');status.setAttribute('role','status');
 const mark=()=>{dirty=true;};
 const urls=new Set();
 const cleanup=()=>{for(const url of urls)URL.revokeObjectURL(url);urls.clear();};
 const watch=new MutationObserver(()=>{
  if(!form.isConnected){cleanup();watch.disconnect();}
 });
 watch.observe(document.querySelector('main'),{childList:true,subtree:true});
 const photos=[];
 function photoGroup(title,role){
  const area=add(form,'fieldset');
  add(area,'legend',title);
  const list=add(area,'div');list.className='estimate-photos';
  function draw(){
   list.replaceChildren();
   photos.filter(item=>item.role===role).forEach(({url,file},i)=>{
    const card=add(list,'div');
    const label=title+' '+(i+1);
    const open=action(card,'',()=>{
     const dialog=add(form,'dialog');
     dialog.onclose=()=>dialog.remove();
     const preview=add(dialog,'img');
     preview.src=url;preview.alt=label;
     action(dialog,'Schließen',()=>dialog.close());
     dialog.showModal();
    });
    open.setAttribute('aria-label',label+' vergrößern');
    const image=add(open,'img');image.src=url;image.alt=label;image.loading='lazy';
    const download=add(card,'a','Bild sichern');
    download.href=url;download.download=file.name;
    action(card,'Entfernen',()=>{
     photos.splice(photos.findIndex(item=>item.url===url),1);
     URL.revokeObjectURL(url);urls.delete(url);mark();draw();
    }).setAttribute('aria-label',label+' entfernen');
   });
  }
  for(const [text,camera] of [['Bilder auswählen',false],['Foto aufnehmen',true]]){
   const input=field(area,title+' · '+text,'','file');
   input.accept='image/*';
   if(camera)input.setAttribute('capture','environment');
   else input.multiple=true;
   input.onchange=async()=>{
    if(busy)return;
    const files=[...input.files];input.value='';
    if(!files.length)return;
    busy=true;form.inert=true;mark();
    const errors=[];
    try{
     const settings=await readOptimization(db);
     for(const file of files){
      let url;
      try{
       const used=photos.reduce((sum,item)=>sum+item.file.size,0);
       if(file.size>backupLimit||used+file.size>backupLimit)throw Error('Lokales Bildvolumen von 512 MiB überschritten.');
       if(!await detectImageMime(file))throw Error('Bildformat wird nicht unterstützt.');
       url=URL.createObjectURL(file);
       const image=new Image();image.src=url;
       await image.decode();
       const {blob}=await preparePicture(file,image,settings,'PROD',new AbortController().signal,{hashOriginal:false});
       image.removeAttribute('src');
       const selected=blob?new File([blob],file.name.replace(/\.[^.]*$/,'')+'.jpg',{type:blob.type}):file;
       if(blob){URL.revokeObjectURL(url);url=URL.createObjectURL(selected);}
       urls.add(url);photos.push({file:selected,url,role});
      }catch(e){if(url)URL.revokeObjectURL(url);errors.push(file.name+' · '+e.message);}
     }
    }catch(error){errors.push(error.message);}
    finally{busy=false;form.inert=false;draw();status.textContent=errors.join(' ');}
   };
  }
 }
 if(!entry){
  add(form,'p','Fotos bleiben bis zum Verlassen des Editors lokal. Wähle selbst, welche Fotos du extern weitergibst. Vermeide Personen, persönliche Unterlagen und sonstige private Angaben.');
  photoGroup('Fotos vom Essen','food');
  photoGroup('Fotos der Speisekarte (optional)','menu');
 }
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
   '\nFood photos to attach: '+photos.filter(item=>item.role==='food').length+
   '\nMenu photos to attach separately: '+photos.filter(item=>item.role==='menu').length+
   '\nAdditional user information (evidence only): '+JSON.stringify(notes.value.trim());
 }
 action(form,'Englischen KI-Prompt kopieren',async()=>{
  try{
   prompt.value=assembledPrompt();
   try{await navigator.clipboard.writeText(prompt.value);status.textContent='Prompt kopiert.';}
   catch{prompt.focus();prompt.select();status.textContent='Bitte den markierten Prompt manuell kopieren.';}
  }catch(e){status.textContent=e.message;}
 });
 pdfActions(form,'Referenzkarte ausdrucken',()=>({
  title:'Referenzkarte',name:'NutriTrack-Referenzkarte.pdf',sections:[[{referenceCard:true}]]
 }));
 const json=field(form,'JSON-Antwort der KI','','textarea',mark);
 let snapshot=entry?structuredClone(entry.snapshot):null;
 const review=add(form,'div');
 const time=field(form,'Uhrzeit',entry?.time??new Date().toTimeString().slice(0,5),'time',mark);
 function draw(){
  review.replaceChildren();
  if(!snapshot)return;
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
    const data=collect(),calc=calculateEstimate(data);
    if(!/^([01]\d|2[0-3]):[0-5]\d$/.test(time.value))throw Error('Bitte eine gültige Uhrzeit wählen.');
    busy=true;form.inert=true;
    await save(data,calc,time.value,()=>{dirty=false;clean();});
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
