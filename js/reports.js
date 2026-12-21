import {estimateKind} from './estimated-meal-data.js';
import {calendarDate,localDate,isDiaryDay,standard,sumEntries} from './diary-data.js';
import {format} from './target-data.js';
import {validSnapshot,toleranceRange} from './tolerance.js';
import {add,action,field} from './kitchen-ui.js';
import {pdfActions} from './pdf.js';

const types={day:'Tagesbericht',week:'Wochenbericht',month:'Monatsbericht'};
const german=date=>date.split('-').reverse().join('.');
const shift=(date,n)=>localDate(calendarDate(date,n));
const dayIndex=date=>(calendarDate(date).getDay()+6)%7;
const reportKeys=['energy_kcal','protein_g','fat_g','carbohydrates_g','fiber_g','salt_g'];
const amount=v=>v==null?'–':format(v);
// A displayed lower bound must never round upwards.
function display(value,partial){
 if(value==null)return '–';
 if(!partial)return format(value);
 const cents=value<1e13?Math.floor(value*100):null;
 const lower=cents===null?value:cents/100>value?(cents-1)/100:cents/100;
 return '≥ '+format(lower);
}
const column=(label,width=1)=>({label,width});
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

function targetTable(day,goal,rule){
 const entries=goal?.goals?.filter(g=>reportKeys.includes(g.key))??[];
 if(!entries.length)return null;
 const tolerance=validSnapshot(rule,day.date)?rule:null;
 const rows=entries.map(g=>{
  const actual=day.sums.get(g.key);
  const type={min:'ab ',max:'bis ',target:''}[g.type]??'';
  const bounds=(lo,hi)=>g.type==='min'?'ab '+format(lo):g.type==='max'?'bis '+format(hi):format(lo)+'–'+format(hi);
  const matrix=tolerance?.matrix?.[g.key];
  const limits=matrix&&toleranceRange(g,matrix);
  return [standard[g.key],type+format(g.value),display(actual?.value,actual?.partial),
   limits?bounds(limits.low,limits.high):'–',limits?bounds(limits.outerLow,limits.outerHigh):'–'];
 });
 const columns=[column('Nährwert',1.45),column('Ziel'),column('Aufnahme'),column('Optimal'),column('Toleranz')];
 if(rows.every(row=>row[3]==='–')){
  columns.splice(3);
  rows.forEach(row=>row.splice(3));
 }
 return {caption:'Zielvergleich · '+german(day.date),columns,rows};
}

function details(day){
 return day.meals.flatMap(meal=>{
  const entries=day.entries.filter(e=>e.mealId===meal.id);
  if(!entries.length)return [];
  const columns=[column('Lebensmittel / Gericht',2.35),column('Verzehr',1.05),
   ...reportKeys.map(key=>column(standard[key],['carbohydrates_g','fiber_g'].includes(key)?1.65:key==='energy_kcal'?1.05:.82))];
  const rows=entries.map(entry=>{
   const s=entry.snapshot;
   const name=[s.name,s.brand,s.variant].filter(Boolean).join(' · ');
   const sums=sumEntries([entry]);
   return [(s.kind===estimateKind?'KI-Schätzung · ':s.kind==='dish-v1'?'Gericht · ':'')+name,format(entry.amount)+' '+entry.unitLabel,
    ...reportKeys.map(key=>display(sums.get(key)?.value,sums.get(key)?.partial))];
  });
  return [{caption:german(day.date)+' · '+meal.name,columns,rows}];
 });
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
 if(range.kind!=='day')line(german(range.start)+' – '+german(range.end)+(range.end>=today?' · laufend, Stand '+german(cutoff):''));
 if(!recorded.size){line('Keine Verzehre im ausgewählten Zeitraum erfasst.');return blocks;}
 const daily=range.kind==='day';
 if(!daily)line(recorded.size+' von '+dates.length+' Tagen bis zum Berichtsstand mit Einträgen');
 const columns=[column('Nährwert',1.6),column(daily?'Aufnahme':'Gesamt')];
 if(!daily)columns.push(column('Tagesmittel'),column('Tage im Mittel'));
 const rows=reportKeys.map(key=>{
  const series=dates.map(d=>recorded.get(d)?.sums.get(key));
  const known=series.filter(s=>s?.value!=null),full=known.filter(s=>!s.partial);
  const total=list=>list.reduce((v,s)=>v+s.value,0);
  const value=total(known);
  if(!Number.isFinite(value))throw Error('Werte außerhalb des Rechenbereichs.');
  const row=[standard[key],display(known.length?value:null,full.length<recorded.size)];
  if(!daily)row.push(amount(known.length?value/known.length:null),String(known.length));
  return row;
 });
 blocks.push({caption:daily?'Tagesbilanz':'Aufnahme im Zeitraum',columns,rows});
 if(options.charts){
  const charts=reportKeys.flatMap(key=>{
   const values=dates.map(d=>{
    const s=recorded.get(d)?.sums.get(key);
    return s?.value??null;
   });
   const scale=values.some(v=>v!==null)?format(Math.max(...values)):'–';
   return [{label:standard[key],values,labels:dates.map(d=>d.slice(-2)),scale}];
  });
  if(charts.length)blocks.push({charts});
 }
 for(const day of recorded.values()){
  const target=targetTable(day,goals.find(g=>g.id==='nz-day:'+day.date),rules.find(r=>r.id==='nz-nutrition:'+day.date));
  if(target)blocks.push(target);
 }
 if(options.details){
  for(const day of recorded.values())blocks.push(...details(day));
 }
 if(blocks.some(b=>b.rows?.some(row=>row.some(cell=>cell.startsWith('≥ ')))))
  blocks.splice(blocks.indexOf(blocks.find(b=>b.rows))+1,0,{text:'≥ Bekannter Mindestwert. Diagramme und Mittel berücksichtigen bekannte Mengen. Pro Nährwert zählen nur Tage mit mindestens einer Angabe.'});
 return blocks;
}

function renderBlock(host,block){
 if(block.columns){
  const wrapper=add(host,'div');
  wrapper.className='report-table';
  const table=add(wrapper,'table');
  add(table,'caption',block.caption);
  const row=add(add(table,'thead'),'tr');
  for(const {label} of block.columns)add(row,'th',label).scope='col';
  const body=add(table,'tbody');
  for(const cells of block.rows){
   const tr=add(body,'tr');
   cells.forEach((value,i)=>{
    const cell=add(tr,i?'td':'th',value);
    if(!i)cell.scope='row';
   });
  }
  return;
 }
 if(!block.charts)return add(host,({title:'h2',heading:'h3',strong:'strong'})[block.kind]??'p',block.text);
 for(const chart of block.charts){
  const figure=add(host,'figure');
  add(figure,'figcaption',chart.label+' · Maximum '+chart.scale);
  const bars=add(figure,'div');bars.className='report-bars';
  const max=Math.max(...chart.values);
  chart.values.forEach((v,i)=>{
   const slot=add(bars,'div');
   slot.title=chart.labels[i]+'. · '+amount(v);
   slot.setAttribute('aria-label',slot.title);
   if(v!=null)add(slot,'span').style.height=(max?100*v/max:0)+'%';
   if(i%Math.ceil(chart.values.length/8)===0)add(slot,'small',chart.labels[i]);
  });
 }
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
 const detail=field(form,'Lebensmittel und Gerichte im Detail',selection.details,'checkbox');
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
 drawList();return draw();
}
