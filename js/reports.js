import {calendarDate,localDate,isDiaryDay,standard,sumEntries} from './diary-data.js';
import {evaluateGoal,format} from './target-data.js';
import {modes,nutrients,validSnapshot,toleranceRange,assessTolerance} from './tolerance.js';
import {add,action,field} from './kitchen-ui.js';
import {pdfActions} from './pdf.js';

const types={day:'Tagesbericht',week:'Wochenbericht',month:'Monatsbericht'};
const german=date=>date.split('-').reverse().join('.');
const shift=(date,n)=>localDate(calendarDate(date,n));
const dayIndex=date=>(calendarDate(date).getDay()+6)%7;
const amount=v=>v==null?'unbekannt':format(v);
const display=s=>amount(s?.value)+(s?.partial?' (Teilsumme)':'');
export function period(kind,date,today=localDate()){
 if(!calendarDate(date)||date>today)throw Error('Bitte ein gültiges Datum bis heute wählen.');
 let start=date,end=date,name=german(date),id=date;
 if(kind==='week'){
  start=shift(date,-dayIndex(date));end=shift(start,6);
  const year=shift(start,3).slice(0,4);
  const jan=year+'-01-04';
  const monday=shift(jan,-dayIndex(jan));
  const week=1+Math.round((calendarDate(start)-calendarDate(monday))/604800000);
  name='KW '+week+' · '+year;id=year+'-W'+String(week).padStart(2,'0');
 }else if(kind==='month'){
  start=date.slice(0,7)+'-01';
  end=shift(shift(start,31).slice(0,7)+'-01',-1);
  name=calendarDate(date).toLocaleDateString('de-DE',{month:'long',year:'numeric'});
  id=date.slice(0,7);
 }
 return {kind,start,end,id,title:types[kind]+' · '+name};
}

// Queue every range in the same read-only transaction. No default assignment or draft reads.
export function readReports(db,periods,today){
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(['diary','targets'],'readonly');
  const results=periods.map(range=>{
   const cutoff=range.end<today?range.end:today;
   const read=(name,prefix)=>tx.objectStore(name).getAll(IDBKeyRange.bound(prefix+range.start,prefix+cutoff));
   return {range,cutoff,days:read('diary','diary-day:'),goals:read('targets','nz-day:'),rules:read('targets','nz-nutrition:')};
  });
  tx.onabort=()=>reject(tx.error||Error('Berichtsdaten nicht verfügbar.'));
  tx.oncomplete=()=>resolve(results.map(({range,cutoff,days,goals,rules})=>({
   range,cutoff,days:days.result,goals:goals.result,rules:rules.result
  })));
 });
}

function targetLines(day,goal,rule,today,line){
 if(!goal?.goals?.length){line('Kein gespeichertes Tagesziel.');return;}
 const tolerance=validSnapshot(rule,day.date)?rule:null;
 line([goal.name,tolerance?modes[tolerance.mode]:'Keine gespeicherte Toleranz'].filter(Boolean).join(' · '),'strong');
 for(const g of goal.goals){
  const sum=day.sums.get(g.key);
  const actual=sum?.value??null;
  const {message,percent}=evaluateGoal(g,actual,sum?.partial);
  const type={min:'Mindestens',max:'Höchstens',target:'Ziel'}[g.type];
  const info=[g.name+' · '+type+' '+format(g.value)+' '+g.unit,'Ist '+display(sum)];
  if(Number.isFinite(percent))info.push((sum?.partial?'mind. ':'')+format(percent)+' %');
  info.push(message.replace('⚠ ',''));
  const r=nutrients.includes(g.key)&&tolerance?.matrix?.[g.key];
  const limits=r&&toleranceRange(g,r);
  if(limits){
   const bounds=(lo,hi)=>g.type==='min'?'ab '+format(lo):g.type==='max'?'bis '+format(hi):format(lo)+'–'+format(hi);
   info.push('Optimal '+bounds(limits.low,limits.high)+', Toleranz '+bounds(limits.outerLow,limits.outerHigh)+' '+g.unit,
    assessTolerance(g.type,limits,actual,sum?.partial,day.date===today?'today':'past').label);
  }
  line(info.join(' · '));
 }
}
function summary(sums){
 return nutrients.map(k=>(sums.get(k)?.label??standard[k])+' '+display(sums.get(k))).join(' · ');
}
function details(day,line){
 for(const meal of day.meals){
  const entries=day.entries.filter(e=>e.mealId===meal.id);
  if(!entries.length)continue;
  line(meal.name+' · '+summary(sumEntries(entries)),'strong');
  for(const entry of entries){
   const s=entry.snapshot;
   const name=[s.name,s.brand,s.variant].filter(Boolean).join(' · ');
   line([entry.time,(s.kind==='dish-v1'?'Gericht · ':'')+name,format(entry.amount)+' '+entry.unitLabel,
    summary(sumEntries([entry]))].filter(Boolean).join(' · '));
  }
 }
}
export function report({range,cutoff,days,goals,rules},today,options){
 const blocks=[];
 const line=(text,kind='text')=>blocks.push({text,kind});
 line(range.title,'title');
 const dates=[];
 for(let d=range.start;d<=cutoff;d=shift(d,1))dates.push(d);
 const recorded=new Map();
 for(const day of days){
  if(!isDiaryDay(day))throw Error('Tagebuchformat nicht lesbar. Keine Auswertung erstellt.');
  if(day.entries.length)recorded.set(day.date,{...day,sums:sumEntries(day.entries)});
 }
 line(german(range.start)+' – '+german(range.end)+(range.end>=today?' · laufend, Stand '+german(cutoff):''));
 line(recorded.size+' von '+dates.length+' Tagen bis '+german(cutoff)+' mit Einträgen','strong');
 if(!recorded.size){line('Keine Verzehre im ausgewählten Zeitraum erfasst.');return blocks;}
 const daily=range.kind==='day';
 line(daily?'Aufnahme':'Aufnahme und Tagesmittel','heading');
 const keys=new Map(nutrients.map(k=>[k,standard[k]]));
 for(const day of recorded.values())for(const [k,s] of day.sums)if(s.value!==null)keys.set(k,s.label);
 if(!daily)line('Mittel je Nährstoff aus vollständig bekannten Tagen. Teilsummen zählen nur zum bekannten Gesamtwert.');
 for(const [key,label] of keys){
  const series=dates.map(d=>recorded.get(d)?.sums.get(key));
  const known=series.filter(s=>s?.value!=null),full=known.filter(s=>!s.partial);
  const total=list=>list.reduce((v,s)=>v+s.value,0);
  const value=total(known);
  if(!Number.isFinite(value))throw Error('Werte außerhalb des Rechenbereichs.');
  const result=known.length?format(value)+(full.length<recorded.size?' (Teilsumme)':''):'unbekannt';
  const mean=full.length?format(total(full)/full.length)+' aus '+full.length+(full.length===1?' Tag':' Tagen'):'unbekannt';
  line(label+' · '+(daily?result:'Gesamt '+result+' · Mittel '+mean));
 }
 if(options.charts){
  line('Energie und Makronährstoffe','heading');
  line('Kalendertage · Lücke bei fehlenden oder unvollständigen Werten. Eine kurze Grundmarke steht für null.');
  for(const key of nutrients){
   const values=dates.map(d=>{
    const s=recorded.get(d)?.sums.get(key);
    return s?.partial?null:s?.value??null;
   });
   if(values.some(v=>v!==null))blocks.push({label:standard[key],values,labels:dates.map(d=>d.slice(-2)),scale:format(Math.max(...values))});
  }
 }
 for(const day of recorded.values()){
  line(german(day.date),'heading');
  if(!daily)line(summary(day.sums));
  targetLines(day,goals.find(g=>g.id==='nz-day:'+day.date),rules.find(r=>r.id==='nz-nutrition:'+day.date),today,line);
  if(daily||options.details)details(day,line);
 }
 return blocks;
}

function renderBlock(host,block){
 if(!block.values)return add(host,({title:'h2',heading:'h3',strong:'strong'})[block.kind]??'p',block.text);
 const figure=add(host,'figure');
 add(figure,'figcaption',block.label+' · Maximum '+block.scale);
 const bars=add(figure,'div');bars.className='report-bars';
 const max=Math.max(...block.values);
 block.values.forEach((v,i)=>{
  const slot=add(bars,'div');
  slot.title=block.labels[i]+'. · '+amount(v);
  slot.setAttribute('aria-label',slot.title);
  if(v!=null)add(slot,'span').style.height=(max?100*v/max:0)+'%';
  if(i%Math.ceil(block.values.length/8)===0)add(slot,'small',block.labels[i]);
 });
}
export function renderReports(panel,db,route){
 const selection=route.reports??={items:[],kind:'month',date:localDate(),details:false,charts:true};
 const form=add(panel,'section');form.className='report-controls';
 const kind=field(form,'Berichtsart',selection.kind,Object.entries(types));
 const date=field(form,'Datum im Zeitraum',selection.date,'date');
 date.max=localDate();date.min='0001-01-01';
 const items=add(form,'div');
 action(form,'+ Weiteren Zeitraum wählen',()=>{
  try{
   const current=period(kind.value,date.value);
   if(!selection.items.some(r=>r.id===current.id))selection.items.push(current);
   drawList();draw();
  }catch(e){status.textContent=e.message;}
 });
 const charts=field(form,'Diagramme',selection.charts,'checkbox');
 const detail=field(form,'Mahlzeiten und Einträge auch im Wochen- und Monatsbericht',selection.details,'checkbox');
 const status=add(panel,'p');status.setAttribute('role','status');
 const output=add(panel,'div');
 let revision=0;
 function ranges(){
  const current=period(kind.value,date.value);
  return [...selection.items.filter(r=>r.id!==current.id),current];
 }
 async function collect(){
  const today=localDate(),periods=ranges(),options={charts:charts.checked,details:detail.checked};
  const data=await readReports(db,periods,today);
  return {sections:data.map(r=>report(r,today,options)),title:'Ernährungsbericht',
   name:'NutriTrack_'+periods.map(r=>r.id).slice(0,5).join('_')+(periods.length>5?'_und_'+(periods.length-5)+'_weitere':'')+'.pdf'};
 }
 const invalidate=pdfActions(form,'Bericht als PDF erstellen',collect);
 function drawList(){
  items.replaceChildren();
  if(selection.items.length)add(items,'p','Vorgemerkt. Wähle oben den nächsten Zeitraum. Gleiche Zeiträume erscheinen nur einmal.');
  for(const r of selection.items)action(items,'Vormerkung entfernen · '+r.title,()=>{
   selection.items.splice(selection.items.indexOf(r),1);drawList();draw();
  });
 }
 async function draw(){
  invalidate();
  Object.assign(selection,{kind:kind.value,date:date.value,charts:charts.checked,details:detail.checked});
  const id=++revision;
  output.replaceChildren();status.textContent='';
  try{
   const {sections}=await collect();
   if(id!==revision||!panel.isConnected)return;
   for(const blocks of sections){
    const sheet=add(output,'article');sheet.className='report-sheet';
    for(const block of blocks)renderBlock(sheet,block);
   }
  }catch(e){if(id===revision)status.textContent=e.message;}
 }
 form.onchange=draw;
 drawList();draw();
}
