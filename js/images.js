import {defaults, readOptimization, preparePicture, formatBytes, detectImageMime} from './image-optimization.js';
import {renderAI} from './ai-label.js';
export function showImagePreview(blob, label, trigger) {
 if (!(blob instanceof Blob) || document.querySelector('dialog[open]')) return;

 const dialog = document.createElement('dialog');
 dialog.className = 'image-lightbox';
 dialog.setAttribute('aria-label', label);
 const close = document.createElement('button');
 close.type = 'button';
 close.textContent = '×';
 close.setAttribute('aria-label', 'Bildvorschau schließen');
 close.onclick = () => dialog.close();
 const img = document.createElement('img');
 img.alt = label;
 const url = URL.createObjectURL(blob);
 img.src = url;
 img.onerror = () => {
  const message = document.createElement('p');
  message.textContent = 'Bildvorschau nicht verfügbar.';
  img.replaceWith(message);
 };
 dialog.append(close, img);
 dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
 };
 dialog.addEventListener('close', () => {
  URL.revokeObjectURL(url);
  dialog.remove();
  trigger?.focus({preventScroll:true});
 }, {once:true});
 document.body.append(dialog);
 dialog.showModal();
}

export function imageFilename(food,pic,version){
 const slug=(s,fallback)=>String(s||fallback).replace(/ä/gi,'AE').replace(/ö/gi,'OE').replace(/ü/gi,'UE').replace(/ß/g,'SS').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toUpperCase().replace(/[^A-Z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,70)||fallback;
 const mime=(pic.mime||pic.blob?.type||'').toLowerCase();
 const ext=({'image/jpeg':'jpg','image/png':'png','image/heic':'heic','image/heif':'heif','image/webp':'webp','image/gif':'gif','image/avif':'avif','image/tiff':'tif','image/bmp':'bmp','image/svg+xml':'svg','image/vnd.microsoft.icon':'ico'})[mime]||(/^[a-z0-9]{1,8}$/i.test((pic.originalName||'').split('.').pop())&&(pic.originalName||'').includes('.')?(pic.originalName.split('.').pop().toLowerCase()):'bin');
 const date=new Date(pic.createdAt);const day=Number.isNaN(date.getTime())?'UNDATIERT':String(date.getFullYear())+String(date.getMonth()+1).padStart(2,'0')+String(date.getDate()).padStart(2,'0');
 return [food.code,slug(food.brand,'OHNE-HERSTELLER'),slug(food.name,'PRODUKT'),pic.type,day,'V'+String(version).padStart(3,'0')].join('_')+'.'+ext;
}
export function normalizeHistory(food,images){
 const result=[];for(const type of ['PROD','NW']){let max=0;const rows=images.filter(x=>x.foodId===food.id&&x.type===type).sort((a,b)=>String(a.createdAt).localeCompare(String(b.createdAt))||a.id.localeCompare(b.id));const used=new Set(rows.filter(x=>Number.isInteger(x.version)&&x.version>0).map(x=>x.version));for(const x of rows){let version=x.version;if(!Number.isInteger(version)||version<1){while(used.has(++max));version=max;used.add(version)}result.push({...x,version,filename:x.filename||imageFilename(food,x,version)});}}return result;
}
// Native camera and file selection share a single draft and validation path.
function deleteHistory(db,food,type,ids){return new Promise((resolve,reject)=>{const tx=db.transaction(['foods','images','settings'],'readwrite'),foods=tx.objectStore('foods'),store=tx.objectStore('images'),settings=tx.objectStore('settings');let error;tx.oncomplete=resolve;tx.onabort=()=>reject(error||tx.error||Error('Löschen fehlgeschlagen'));const fail=m=>{error=Error(m);tx.abort()};const req=foods.getAll();req.onsuccess=()=>{const current=req.result.find(f=>f.id===food.id);if(!current||current.updatedAt!==food.updatedAt)return fail('Produkt wurde geändert. Bitte neu öffnen.');const protectedIds=new Set(req.result.flatMap(f=>[f.productImageId,f.nutritionImageId]));if(ids.some(id=>protectedIds.has(id)))return fail('Aktuell zugeordnetes Bild darf nicht gelöscht werden.');const all=store.getAll();all.onsuccess=()=>{const history=normalizeHistory(current,all.result);if(ids.some(id=>!history.some(x=>x.id===id&&x.type===type)))return fail('Bildhistorie wurde geändert. Bitte neu öffnen.');const key='imageVersion:'+food.id+':'+type;const counter=settings.get(key);counter.onsuccess=()=>{settings.put({id:key,value:Math.max(counter.result?.value||0,...history.filter(x=>x.type===type).map(x=>x.version))});for(const x of history){if(ids.includes(x.id))store.delete(x.id);else if(ids.includes(x.previousImageId)||!all.result.find(y=>y.id===x.id)?.version)store.put({...x,previousImageId:ids.includes(x.previousImageId)?null:x.previousImageId});}};};};});}
export function imagePicker(form,db,food,onAI,onInspect){
 const states={};let pendingAI=()=>false;const root=document.createElement('section');root.className='image-picker';form.append(root);
 const heading=document.createElement('h2');heading.textContent='Produkt- und Nährwertbilder';root.append(heading);
 const make=(tag,parent,text)=>{const e=document.createElement(tag);if(text)e.textContent=text;parent.append(e);return e};
 for(const [type,label,key] of [['PROD','Produktbild','productImageId'],['NW','Nährwertbild','nutritionImageId']]){
  const state=states[key]={file:null,busy:false,error:null,selection:undefined};const box=make('div',root);box.className='image-slot';make('h3',box,label);const previewButton=make('button',box);previewButton.className='image-preview-button';previewButton.type='button';previewButton.hidden=true;previewButton.setAttribute('aria-label',label+' vergrößern');const preview=make('img',previewButton);preview.alt=label;let previewBlob;
 previewButton.onclick=()=>showImagePreview(previewBlob,label,previewButton);const info=make('p',box,'Kein Bild ausgewählt');info.setAttribute('role','status');
  let generation=0,url=null,stopProbe;
  const choice=make('label',box);
  choice.hidden=true;
  const original=make('input',choice);
  original.type='checkbox';
  choice.append(' Original verwenden');
  function showDraft(){
   const {file,prepared}=state;
   const candidate=prepared.blob;
   const saving=candidate ? ' · Original '+formatBytes(file.size)+' · Optimiert '+formatBytes(candidate.size)
    +' · Ersparnis '+((1-candidate.size/file.size)*100).toLocaleString('de-DE',{maximumFractionDigits:1})+' %' : ' · '+formatBytes(file.size);
   show(original.checked || !candidate ? state.source : candidate,(file.name||label)+saving
    +(prepared.originalSha256?'':' · Original-Prüfsumme nicht verfügbar'));
  }
  original.onchange=showDraft;
  function invalidateProbe(){
   generation++;
   choice.hidden=true;
   original.checked=false;
   state.prepared=null;
   state.source=null;
   const cancel=stopProbe;
   stopProbe=null;
   cancel?.();
  }
  state.dispose=()=>{
   invalidateProbe();
   clearPreview();
  };
  function canChange(){return form.isConnected&&!state.deleting;}const history=make('details',box);make('summary',history,'Bildhistorie');const historyList=make('div',history);let rows=[];function showRecord(x){show(x.blob,x.filename+' · '+((x.size||x.blob.size)/1024/1024).toFixed(2)+' MB');}function selectRecord(x){if(!canChange())return;invalidateProbe();state.file=null;state.error=null;state.busy=false;state.selection=x?.id??null;if(x)showRecord(x);else{clearPreview();info.textContent='Bildzuordnung entfernt (nach Speichern)';}}function action(p,t,fn){const b=make('button',p,t);b.type='button';b.onclick=fn;return b;}action(box,'Bildzuordnung entfernen',()=>selectRecord(null));let deleting=false;const bytes=x=>x.blob?.size||x.size||0;const mb=n=>(n/1048576).toFixed(2).replace('.',',')+' MB';const eligible=x=>x.id!==food?.[key]&&x.id!==state.selection;function drawHistory(){historyList.replaceChildren();if(!rows.length)make('p',historyList,'Keine gespeicherten Bilder');for(const x of rows){const item=make('div',historyList);item.className='image-history-row';make('p',item,x.filename+(x.id===food[key]?' · Aktuell':''));make('p',item,'Original: '+(x.originalName||'Unbekannt')+' · '+mb(bytes(x)));action(item,'Vorschau',e=>showImagePreview(x.blob,x.filename,e.currentTarget));action(item,'Als aktuelles Bild wählen',()=>{selectRecord(x);drawHistory()});action(item,'Exportieren',()=>{const u=URL.createObjectURL(x.blob);const a=document.createElement('a');a.href=u;a.download=x.filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)});if(eligible(x))action(item,'Dauerhaft löschen',()=>remove([x])).className='danger-action';}const old=rows.filter(eligible);make('p',historyList,'Bildhistorie: '+mb(rows.reduce((s,x)=>s+bytes(x),0))+' · Löschbar: '+mb(old.reduce((s,x)=>s+bytes(x),0)));if(old.length)action(historyList,'Alle veralteten Bilder löschen',()=>remove(rows.filter(eligible))).className='danger-action';}async function remove(items){if(deleting||state.busy||!canChange()||!items.length||items.some(x=>!eligible(x)))return;if(!confirm(items.length+' Bild(er) dauerhaft löschen? '+mb(items.reduce((s,x)=>s+bytes(x),0))+' Bilddaten. Dies kann nicht rückgängig gemacht werden.'))return;deleting=true;state.deleting=true;try{await deleteHistory(db,food,type,items.map(x=>x.id));rows=rows.filter(x=>!items.some(y=>y.id===x.id));if(!state.file){const x=rows.find(x=>x.id===(state.selection===undefined?food[key]:state.selection));if(x)showRecord(x);else clearPreview();}drawHistory();info.textContent+=' · Historische Bilder gelöscht';}catch(e){alert(e.message)}finally{deleting=false;state.deleting=false;}}if(food){const req=db.transaction('images').objectStore('images').getAll();req.onsuccess=()=>{rows=normalizeHistory(food,req.result).filter(x=>x.type===type).sort((a,b)=>b.version-a.version);drawHistory();if(generation===0){const x=rows.find(x=>x.id===food[key]);if(x)showRecord(x);}};req.onerror=()=>make('p',historyList,'Bildhistorie konnte nicht geladen werden');}
  function clearPreview(){
   if(url)URL.revokeObjectURL(url);
   url=null;
   previewBlob=null;
   previewButton.hidden=true;
   preview.removeAttribute('src');
  }
  function show(blob,name){
   clearPreview();
   previewBlob=blob;
   previewButton.hidden=false;
   const source=URL.createObjectURL(blob);
   url=source;
   preview.onload=()=>{if(url===source){URL.revokeObjectURL(source);url=null;}};
   preview.onerror=()=>{if(url===source){clearPreview();info.textContent=name+' – Vorschau nicht verfügbar';}};
   preview.src=source;
   info.textContent=name;
  }
  
  for(const [caption,camera] of [['Foto aufnehmen',true],['Bild auswählen',false]]){
   const input=make('input',box);input.type='file';input.accept='image/*';if(camera)input.setAttribute('capture','environment');input.hidden=true;
   const b=make('button',box,caption);b.type='button';b.onclick=()=>{if(canChange())input.click()};
   input.onchange=async()=>{
    const file=input.files?.[0];
    input.value='';
    if(!file||!canChange())return;
    invalidateProbe();
    const token=generation;
    state.busy=true;
    state.error=null;
    info.textContent='Bild wird geprüft …';
    try{
     if(!file.size||file.size>30*1024*1024)throw Error('Bild muss zwischen 1 Byte und 30 MB groß sein.');
     const mime=await detectImageMime(file);
     if(token!==generation||!canChange())return;
     const source=file.type===mime?file:file.slice(0,file.size,mime);
     const probe=new Image();
     const temp=URL.createObjectURL(source);
     const controller=new AbortController();
     try{
      await new Promise((resolve,reject)=>{
       stopProbe=()=>{
        controller.abort();
        probe.onload=probe.onerror=null;
        probe.removeAttribute('src');
        resolve();
       };
       probe.onload=resolve;
       probe.onerror=()=>reject(Error('Bildformat kann nicht angezeigt werden. Bitte JPEG oder PNG verwenden.'));
       probe.src=temp;
      });
      if(token!==generation||!canChange())return;
      info.textContent='Bild wird vorbereitet …';
      const settings=await readOptimization(db).catch(()=>({...defaults,enabled:false}));
      if(token!==generation||!canChange())return;
      const prepared=await preparePicture(file,probe,settings,type,controller.signal);
      if(token!==generation||!canChange())return;
      state.file=file;
      state.source=source;
      state.prepared=prepared;
      state.selection=undefined;
      state.useOriginal=()=>original.checked;
      choice.hidden=!prepared.blob;
      showDraft();
     }finally{
      probe.onload=probe.onerror=null;
      probe.removeAttribute('src');
      URL.revokeObjectURL(temp);
      if(token===generation)stopProbe=null;
     }
    }catch(e){
     if(token===generation){state.error=e.message;info.textContent=e.message;}
    }finally{
     if(token===generation)state.busy=false;
    }
   };
  }
  const cancel=make('button',box,'Neue Auswahl verwerfen');cancel.type='button';cancel.onclick=()=>{if(!canChange())return;invalidateProbe();state.file=null;state.selection=undefined;state.error=null;state.busy=false;clearPreview();info.textContent='Keine neue Auswahl';const x=rows.find(x=>x.id===food?.[key]);if(x)showRecord(x);drawHistory();};
  if(type==='NW'){pendingAI=renderAI(make('section',box),(v,host,complete)=>{if(state.busy||state.error)throw Error('Bitte Bildprüfung abwarten.');return onAI(v,host,complete);},onInspect);}
  state.type=type;
 }
 const collect=()=>{const result={};for(const [key,state] of Object.entries(states)){if(state.deleting)throw Error('Bitte Bildlöschung abwarten.');if(state.busy)throw Error('Bitte warten, bis die Bildprüfung abgeschlossen ist.');if(state.error)throw Error(state.error+' Oder Auswahl verwerfen.');if(state.selection!==undefined)result[key]={selection:state.selection,type:state.type};else if(state.file){
  const {blob:candidate,originalSha256,optimization}=state.prepared;
  const optimized=candidate&&!state.useOriginal();
  const blob=optimized?candidate:state.source;
  result[key]={type:state.type,blob,originalName:state.file.name||'Bild',mime:blob.type,size:blob.size,
   ...(originalSha256?{originalSha256}:{}),...(optimized?{optimization}:{})};
 }}return result;};collect.dirty=()=>Object.entries(states).some(([key,state])=>state.file||state.busy||state.error||
  (state.selection!==undefined&&state.selection!==(food?.[key]??null)));
 collect.pendingAI=pendingAI;
 collect.dispose=()=>Object.values(states).forEach(state=>state.dispose());
 return collect;
}
