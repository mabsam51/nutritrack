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

// Called before the diary transaction commits, also for moves between days.
export function captureDefault(store,date){
 lookup(store,date,rows=>{
  const {saved,standard}=targetState(rows,date);
  if(!saved&&standard)store.add(snapshot(date,standard));
 });
}

function write(db,date,apply){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('targets','readwrite'),store=tx.objectStore('targets');
  let error;
  tx.oncomplete=resolve;
  tx.onabort=()=>reject(error||tx.error||Error('Speichern fehlgeschlagen.'));
  lookup(store,date,rows=>{
   try{apply(store,rows);}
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

export function assignDay(db,date,state,profile){
 return write(db,date,(store,rows)=>{
  const {saved,profiles}=targetState(rows,date);
  if(saved?.revision!==state.saved?.revision||Boolean(saved)!==Boolean(state.saved)||
    (saved&&saved.kind!=='nz-day-v1'))throw Error(conflict);
  store.put({...saved,...snapshot(date,checkProfile(profiles,profile))});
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
