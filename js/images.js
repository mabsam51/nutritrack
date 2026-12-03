// Native camera and file selection; originals stay in IndexedDB.
export function imagePicker(form,db,food){
 const states={};const root=document.createElement('section');root.className='image-picker';form.append(root);
 const heading=document.createElement('h2');heading.textContent='Produkt- und Nährwertbilder';root.append(heading);
 const make=(tag,parent,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;parent.append(e);return e};
 for(const [type,label,key] of [['PROD','Produktbild','productImageId'],['NW','Nährwertbild','nutritionImageId']]){
  const state=states[key]={file:null,busy:false,error:null};const box=make('div',root);box.className='image-slot';make('h3',box,label);const preview=make('img',box);preview.alt=label;preview.hidden=true;const info=make('p',box,'Kein Bild ausgewählt');info.setAttribute('role','status');
  let generation=0,url=null;
  function show(blob,name){if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);preview.hidden=false;preview.onload=()=>{if(url){URL.revokeObjectURL(url);url=null}};preview.onerror=()=>{if(url){URL.revokeObjectURL(url);url=null}preview.hidden=true;info.textContent=name+' – Vorschau nicht verfügbar';};preview.src=url;info.textContent=name;}
  if(food?.[key]){const r=db.transaction('images').objectStore('images').get(food[key]);r.onsuccess=()=>{if(generation===0&&r.result?.blob)show(r.result.blob,r.result.originalName||label)}}
  for(const [caption,camera] of [['Foto aufnehmen',true],['Bild auswählen',false]]){
   const input=make('input',box);input.type='file';input.accept='image/*';if(camera)input.setAttribute('capture','environment');input.hidden=true;
   const b=make('button',box,caption);b.type='button';b.onclick=()=>input.click();
   input.onchange=async()=>{const file=input.files?.[0];input.value='';if(!file)return;const token=++generation;state.busy=true;state.error=null;info.textContent='Bild wird geprüft …';try{if(!file.size||file.size>30*1024*1024)throw Error('Bild muss zwischen 1 Byte und 30 MB groß sein.');if(file.type&&!file.type.startsWith('image/'))throw Error('Bitte eine Bilddatei auswählen.');const probe=new Image();const temp=URL.createObjectURL(file);try{await new Promise((resolve,reject)=>{probe.onload=resolve;probe.onerror=()=>reject(Error('Bildformat kann nicht angezeigt werden. Bitte JPEG oder PNG verwenden.'));probe.src=temp;});}finally{URL.revokeObjectURL(temp)}if(token!==generation)return;state.file=file;show(file,file.name||label);}catch(e){if(token===generation){state.error=e.message;info.textContent=e.message;}}finally{if(token===generation)state.busy=false;}};
  }
  const cancel=make('button',box,'Neue Auswahl verwerfen');cancel.type='button';cancel.onclick=()=>{generation++;state.file=null;state.error=null;state.busy=false;if(url)URL.revokeObjectURL(url);url=null;preview.removeAttribute('src');preview.hidden=true;info.textContent='Keine neue Auswahl';if(food?.[key]){const token=generation;const r=db.transaction('images').objectStore('images').get(food[key]);r.onsuccess=()=>{if(token===generation&&r.result?.blob)show(r.result.blob,r.result.originalName||label)}}};
  state.type=type;
 }
 return ()=>{const result={};for(const [key,state] of Object.entries(states)){if(state.busy)throw Error('Bitte warten, bis die Bildprüfung abgeschlossen ist.');if(state.error)throw Error(state.error+' Oder Auswahl verwerfen.');if(state.file)result[key]={type:state.type,blob:state.file,originalName:state.file.name||'Bild',mime:state.file.type,size:state.file.size};}return result;};
}
