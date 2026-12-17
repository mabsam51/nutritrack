import {guardedWrite} from './database.js';
import {settingId,matrixVersion,modes,presets,nutrients,fields,validRow,validMatrix,copyMatrix,resolveSetting} from './tolerance.js';
import {parseGoal} from './target-data.js';
import {standard} from './diary-data.js';

function readSettings(db){
 return new Promise((resolve,reject)=>{
  const request=db.transaction('settings').objectStore('settings').get(settingId);
  request.onsuccess=()=>resolve(request.result);
  request.onerror=()=>reject(request.error);
 });
}

export function saveSettings(db,original,mode,customMatrix){
 return new Promise((resolve,reject)=>{
  guardedWrite(db,'settings',tx=>{
  const store=tx.objectStore('settings');
  let error;
  tx.oncomplete=resolve;
  tx.onabort=()=>reject(error||tx.error||Error('Einstellungen konnten nicht gespeichert werden.'));
  const request=store.get(settingId);
  request.onsuccess=()=>{
   try{
    const current=request.result;
    if(Boolean(current)!==Boolean(original)||current?.value?.revision!==original?.value?.revision)
     throw Error('Das Ernährungsziel wurde inzwischen geändert. Bitte erneut öffnen.');
    const value={...current?.value,mode,matrixVersion,revision:crypto.randomUUID()};
    if(mode==='custom'){
     if(!validMatrix(customMatrix))throw Error('Bitte die individuellen Grenzen prüfen.');
     value.customMatrix=copyMatrix(customMatrix);
    }
    if(!resolveSetting({value}))throw Error('Bitte ein gültiges Ziel wählen.');
    store.put({...current,id:settingId,value});
   }catch(e){error=e;tx.abort();}
  };
  },reject);
 });
}

function add(parent,tag,text){
 const node=document.createElement(tag);
 if(text)node.textContent=text;
 parent.append(node);
 return node;
}

export async function renderToleranceSettings(panel,db,nav){
 const original=await readSettings(db);
 if(!panel.isConnected)return;
 const current=resolveSetting(original);
 const title='Ernährungs- und Trainingsziel';
 add(panel,'h2',title);
 const form=add(panel,'form');
 form.className='nz tolerance-settings';
 const mode=add(add(form,'label','Standard für neue Tage'),'select');
 mode.name='nutritionGoal';
 if(!current){
  mode.add(new Option('Bitte auswählen …',''));
  add(form,'p','Gespeicherte Einstellung ungültig. Bis zur neuen Auswahl ist keine Bewertung möglich.');
 }
 for(const [id,name] of Object.entries(modes))mode.add(new Option(name,id));
 mode.value=current?.mode??'';
 add(form,'p','Die Auswahl gilt für neue Tage. Gespeicherte Tage und die Mengen deiner Zielprofile bleiben unverändert.');
 const custom=add(form,'div');
 const template=add(add(custom,'label','Vorlage für alle 16 Werte'),'select');
 for(const id of Object.keys(presets))template.add(new Option(modes[id],id));
 template.value='recomposition';
 const apply=add(custom,'button','Vorlage übernehmen');
 apply.type='button';
 add(custom,'p','Alle Abweichungen in Prozent ohne Vorzeichen eingeben. Die äußere Grenze darf auf keiner Seite kleiner als die optimale sein.');
 const inputs=new Map();
 for(const key of nutrients){
  const block=add(custom,'fieldset');
  add(block,'legend',standard[key]);
  const grid=add(block,'div');
  grid.className='tolerance-grid';
  const values={};
  for(const field of fields){
   const label=(field.startsWith('optimal')?'Optimal':'Außen')+(field.endsWith('Below')?' unter Ziel (%)':' über Ziel (%)');
   const input=add(add(grid,'label',label),'input');
   input.inputMode='decimal';
   input.name=key+'-'+field;
   values[field]=input;
  }
  inputs.set(key,values);
 }
 function fill(matrix){
  for(const [key,values] of inputs)for(const field of fields)
   values[field].value=String(matrix[key][field]).replace('.',',');
 }
 const prior=original?.value?.customMatrix;
 if(validMatrix(prior))fill(prior);
 else if(prior!=null)add(custom,'p','Gespeicherte Toleranzen ungültig. Bitte neu eingeben oder eine Vorlage übernehmen.');
 add(form,'small','Die Toleranzen sind Bewertungsregeln von NutriTrack. Sie sind keine medizinischen Grenzwerte oder persönlichen Ernährungsempfehlungen.').className='muted';
 const status=add(form,'p');
 status.setAttribute('role','alert');
 const actions=add(form,'div');
 actions.className='diary-actions';
 const save=add(actions,'button','Ziel speichern');
 save.className='nz-primary';
 save.type='submit';
 const cancel=add(actions,'button','Abbrechen');
 cancel.type='button';
 let dirty=false,saving=false;
 function changed(){dirty=true;status.textContent='';}
 form.oninput=form.onchange=changed;
 custom.hidden=mode.value!=='custom';
 mode.onchange=()=>{custom.hidden=mode.value!=='custom';};
 apply.onclick=()=>{fill(presets[template.value]);changed();};
 function unload(event){
  if(dirty||saving){event.preventDefault();event.returnValue='';}
 }
 function clean(){
  window.removeEventListener('beforeunload',unload);
  nav.guard(null);
 }
 function leave(destination){
  if(saving||(dirty&&!confirm('Ungespeicherte Einstellungen verwerfen?')))return;
  clean();
  destination();
 }
 const back=()=>nav.visit({page:'menu',view:'settings'});
 window.addEventListener('beforeunload',unload);
 nav.guard(leave);
 cancel.onclick=()=>leave(back);
 form.onsubmit=async event=>{
  event.preventDefault();
  if(saving)return;
  try{
   const matrix={};
   if(mode.value==='custom')for(const [key,values] of inputs){
    const row=matrix[key]={};
    for(const field of fields){
     const raw=values[field].value;
     try{
      const value=parseGoal(raw);
      if(value===null||(value===0&&/[1-9]/.test(raw.split(/e/i)[0])))throw Error();
      row[field]=value;
     }catch{
      throw Error(standard[key]+' – bitte alle vier Felder mit endlichen, nicht negativen Zahlen ausfüllen.');
     }
    }
    if(!validRow(row))throw Error(standard[key]+' – Unterschreitung maximal 100 %. Äußere Grenzen müssen mindestens so groß sein wie die optimalen.');
   }
   saving=form.inert=true;
   await saveSettings(db,original,mode.value,matrix);
   clean();
   back();
  }catch(e){saving=form.inert=false;status.textContent=e.message;}
 };
}
