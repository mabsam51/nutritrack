const defaultMeals=[
 ['default-0','Frühstück'],['snack-1','Snack 1'],['default-1','Mittagessen'],
 ['snack-2','Snack 2'],['default-2','Abendessen'],['snack-3','Snack 3']
];
export const dayId=date=>'diary-day:'+date;
export const localDate=(date=new Date())=>[
 String(date.getFullYear()).padStart(4,'0'),String(date.getMonth()+1).padStart(2,'0'),String(date.getDate()).padStart(2,'0')
].join('-');
export function calendarDate(value,shift=0){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(value))return null;
 const [year,month,day]=value.split('-').map(Number);
 const date=new Date(2000,0,1,12);
 date.setFullYear(year,month-1,day);
 if(localDate(date)!==value)return null;
 date.setDate(date.getDate()+shift);
 return date;
}
export function emptyDay(date){
 return {id:dayId(date),kind:'diary-day-v1',date,revision:null,
  meals:defaultMeals.map(([id,name])=>({id,name})),entries:[]};
}

export const draftKind='preparation-draft-v1';

// A draft can precede the first stored day. Only the standard meal IDs
// are valid then. Never substitute defaults for an existing day's list.
export function checkDraftMeal(draft,day){
 const {date,mealId}=draft;
 const validDate=typeof date==='string'&&calendarDate(date);
 const linked=day===undefined
  ?defaultMeals.some(([id])=>id===mealId)
  :day.kind==='diary-day-v1'&&day.id===dayId(date)&&day.date===date&&
   Array.isArray(day.meals)&&day.meals.filter(m=>m?.id===mealId).length===1;
 if(validDate&&typeof mealId==='string'&&mealId.trim()&&linked)return;
 const label=v=>typeof v==='string'&&v.trim()?v:'unbekannt';
 throw Error('Entwurf „'+label(draft.name)+'“ ('+label(draft.id)+', '+label(date)+
  '): Mahlzeit „'+label(mealId)+'“ fehlt oder ist nicht eindeutig. Vorgang gesperrt. Daten unverändert lassen.');
}
