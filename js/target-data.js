import {settingId,matrixVersion,resolveSetting,validSnapshot} from './tolerance.js';

const prefix='nz-profile:';
const dayKey=date=>'nz-day:'+date;
const conflict='Ziele wurden inzwischen geändert. Bitte erneut öffnen.';
const active=row=>typeof row.id==='string'&&row.id.startsWith(prefix)&&row.kind==='nz-profile-v1'&&!row.archived&&Array.isArray(row.goals);
const uuid=()=>crypto.randomUUID();

// Read only profiles and the selected date, even with years of daily snapshots.
function lookup(store,date,done){
 const day=date?store.get(dayKey(date)):null;
 const request=store.getAll(IDBKeyRange.bound(prefix,prefix+'\uffff'));
 request.onsuccess=()=>{
  const rows=request.result;
  if(day?.result)rows.push(day.result);
  done(rows);
 };
}

export function readTargets(db,date){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('targets');
  tx.onabort=()=>reject(tx.error);
  lookup(tx.objectStore('targets'),date,resolve);
 });
}

export function targetState(rows,date){
 const profiles=rows.filter(active);
 const saved=rows.find(row=>row.id===dayKey(date));
 return {profiles,saved,standard:profiles.find(row=>row.isDefault)};
}

function snapshot(date,profile){
 return {id:dayKey(date),kind:'nz-day-v1',date,revision:uuid(),assignedAt:new Date().toISOString(),
  profileId:profile?.id??null,name:profile?.name??null,goals:profile?.goals??[]};
}

const dayStores=['targets','settings','diary'];
const nutritionKey=date=>'nz-nutrition:'+date;

// Queue all reads before the profile lookup. The diary read precedes any pending
// write for this date, so we can distinguish an existing b002 day from a new day.
function dayContext(tx,date){
 const nutrition=tx.objectStore('targets').get(nutritionKey(date));
 const setting=tx.objectStore('settings').get(settingId);
 const diary=tx.objectStore('diary').get('diary-day:'+date);
 return ()=>({nutrition:nutrition.result,setting:setting.result,diary:diary.result});
}

function nutritionState(date,today,saved,{nutrition,setting,diary}){
 const pending=nutrition?.kind==='nz-pending-v1'&&nutrition.date===date;
 if(nutrition&&!pending)return {goal:validSnapshot(nutrition,date)?nutrition:null};
 if(date<today||saved||(diary&&!pending))return {legacy:true};
 return {goal:resolveSetting(setting),preview:true};
}

export function readDayTargets(db,date,today){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(dayStores),context=dayContext(tx,date);
  tx.onabort=()=>reject(tx.error);
  lookup(tx.objectStore('targets'),date,rows=>{
   const data=context(),state=targetState(rows,date);
   const nutrition={...nutritionState(date,today,state.saved,data),date,record:data.nutrition,
    settingRevision:data.setting?.value?.revision};
   resolve({diary:data.diary,state,nutrition});
  });
 });
}

function captureNutrition(store,date,today,saved,data,mealOnly=false){
 const {goal,preview}=nutritionState(date,today,saved,data);
 if(!preview)return;
 const id=nutritionKey(date);
 // A newly arranged, empty day must stay eligible without freezing a goal.
 if(mealOnly){
  if(!data.nutrition)store.add({id,date,kind:'nz-pending-v1'});
  return;
 }
 // Invalid settings must neither block the diary nor silently select a preset.
 const row={id,date,kind:'nz-nutrition-v1',assignedAt:new Date().toISOString(),
  ...(goal??{mode:null,matrix:null,matrixVersion:null})};
 if(data.nutrition)store.put(row);
 else store.add(row);
}

// Called inside the diary transaction, including moves between days.
export function captureDefault(tx,day,today){
 const {date}=day,store=tx.objectStore('targets'),context=dayContext(tx,date);
 lookup(store,date,rows=>{
  const {saved,standard}=targetState(rows,date);
  captureNutrition(store,date,today,saved,context(),!day.entries.length);
  if(day.entries.length&&!saved&&standard)store.add(snapshot(date,standard));
 });
}

function write(db,date,apply){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(date?dayStores:'targets','readwrite'),store=tx.objectStore('targets');
  const context=date?dayContext(tx,date):null;
  let error;
  tx.oncomplete=resolve;
  tx.onabort=()=>reject(error||tx.error||Error('Speichern fehlgeschlagen.'));
  lookup(store,date,rows=>{
   try{apply(store,rows,context?.());}
   catch(e){error=e;tx.abort();}
  });
 });
}

function checkProfile(profiles,expected){
 if(!expected)return;
 const current=profiles.find(row=>row.id===expected.id);
 if(!current||current.revision!==expected.revision)throw Error(conflict);
 return current;
}

export function saveProfile(db,state,original,changes){
 return write(db,undefined,(store,rows)=>{
  const {profiles,standard}=targetState(rows);
  const old=checkProfile(profiles,original);
  const profile={...old,...changes,id:old?.id??prefix+uuid(),kind:'nz-profile-v1',revision:uuid()};
  if(profile.archived)profile.isDefault=false;
  if(profile.isDefault){
   if(standard?.id!==state.standard?.id||standard?.revision!==state.standard?.revision)throw Error(conflict);
   if(standard&&standard.id!==profile.id)store.put({...standard,isDefault:false,revision:uuid()});
  }
  if(old)store.put(profile);else store.add(profile);
 });
}

export function assignDay(db,date,state,profile,today){
 return write(db,date,(store,rows,data)=>{
  const {saved,profiles}=targetState(rows,date);
  if(saved?.revision!==state.saved?.revision||Boolean(saved)!==Boolean(state.saved)||
    (saved&&saved.kind!=='nz-day-v1'))throw Error(conflict);
  captureNutrition(store,date,today,saved,data);
  store.put({...saved,...snapshot(date,checkProfile(profiles,profile))});
 });
}

// Only an explicitly confirmed selection may replace a historical nutrition goal.
export function assignNutrition(db,date,expected,mode){
 return write(db,date,(store,rows,{nutrition,setting})=>{
  // b003 snapshots and pending markers have no revision. Compare their complete
  // stored state as well, including the distinction between absent and pending.
  if(date!==expected.date||JSON.stringify(nutrition)!==JSON.stringify(expected.record))
   throw Error('Das Ernährungsziel für diesen Tag wurde geändert. Bitte den Tag erneut öffnen.');
  if(nutrition&&(nutrition.date!==date||!['nz-pending-v1','nz-nutrition-v1'].includes(nutrition.kind)||
     (nutrition.matrixVersion!=null&&nutrition.matrixVersion!==matrixVersion)))
   throw Error('Unbekanntes Tagesziel. Die gespeicherten Daten bleiben unverändert.');
  const value=setting?.value;
  if(mode==='custom'&&value?.revision!==expected.settingRevision)
   throw Error('Die Einstellungen wurden geändert. Bitte den Tag erneut öffnen und die Auswahl wiederholen.');
  const goal=resolveSetting({value:mode==='custom'?{...value,mode}:{mode,matrixVersion}});
  if(!goal)throw Error('Keine gültigen individuellen Toleranzen vorhanden. Bitte zuerst unter Menü → Einstellungen → Ernährungs- und Trainingsziel speichern.');
  store.put({...nutrition,id:nutritionKey(date),date,kind:'nz-nutrition-v1',
   assignedAt:new Date().toISOString(),revision:uuid(),...goal});
 });
}

export function parseGoal(raw){
 const value=raw.trim().replace(',','.');
 if(!value)return null;
 if(!/^(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(value)||!Number.isFinite(Number(value)))
  throw Error('Bitte nur endliche, nicht negative Zahlen eingeben.');
 return Number(value);
}

export const format=value=>value!==0&&Math.abs(value)<0.01
 ? value.toLocaleString('de-DE',{maximumSignificantDigits:3})
 : value.toLocaleString('de-DE',{maximumFractionDigits:2});

export function macroHint([energy,protein,carbs,fat]){
 if(![energy,protein,carbs,fat].every(Number.isFinite))return '';
 const kcal=protein*4+carbs*4+fat*9,diff=kcal-energy;
 if(!Number.isFinite(kcal))return 'Makroenergie außerhalb des Rechenbereichs.';
 return 'Vereinfachte Orientierung (4/4/9): '+format(kcal)+' kcal aus Makros. Abweichung: '+
  (diff>0?'+':'')+format(diff)+' kcal. Die Ziele bleiben unabhängig.';
}

export function evaluateGoal({type,value,unit},actual,partial){
 if(actual===null)return {message:'Aufnahme unbekannt'};
 const delta=actual-value,amount=format(Math.abs(delta))+' '+unit;
 const percent=value>0?actual/value*100:null;
 const warning=type==='max'&&delta>0;
 let message;
 if(type==='min'&&delta>=0)message='Mindestziel erreicht';
 else if(delta>0)message=(warning?'⚠ ':'')+(partial?'Mindestens ':'')+amount+' überschritten';
 else if(partial)message='Zielstatus ungewiss';
 else if(delta===0)message=type==='max'?'Grenze erreicht':'Ziel erreicht';
 else message=amount+(type==='min'?' noch erforderlich':type==='max'?' verfügbar':' verbleibend');
 return {message,warning,percent};
}

// Day records contain independent copies. Never rewrite a day when its profile leaves the archive.
export function changeArchivedProfile(db,profile,remove){
 return write(db,undefined,(store,rows)=>{
  const current=rows.find(row=>row.id===profile.id);
  if(!current||current.kind!=='nz-profile-v1'||!current.archived||current.isDefault||
   !profile.revision||current.revision!==profile.revision)throw Error(conflict);
  if(remove)store.delete(current.id);
  else store.put({...current,archived:false,isDefault:false,revision:uuid()});
 });
}
