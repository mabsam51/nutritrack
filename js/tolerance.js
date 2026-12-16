export const settingId='nutritionTolerance';
export const matrixVersion=1;
export const modes=Object.freeze({
 fatLoss:'Körperfettabbau',recomposition:'Body Recomposition',muscleGain:'Muskelaufbau',
 maintenance:'Gewichtserhaltung',custom:'Individuell',none:'Ohne Toleranzbewertung'
});
export const nutrients=Object.freeze(['energy_kcal','protein_g','carbohydrates_g','fat_g']);
export const fields=Object.freeze(['optimalBelow','optimalAbove','outerBelow','outerAbove']);

function matrix(...rows){
 return Object.freeze(Object.fromEntries(nutrients.map((key,i)=>[
  key,Object.freeze(Object.fromEntries(fields.map((field,j)=>[field,rows[i][j]])))
 ])));
}

// Version 1. Rows follow nutrients, columns follow fields. All deviations are magnitudes.
export const presets=Object.freeze({
 fatLoss:matrix([5,3,10,7],[5,15,15,30],[15,15,25,25],[10,10,20,20]),
 recomposition:matrix([5,5,10,10],[5,15,15,30],[15,15,25,25],[10,10,20,20]),
 muscleGain:matrix([3,5,7,10],[5,15,15,30],[10,10,20,20],[10,10,20,20]),
 maintenance:matrix([5,5,10,10],[15,15,25,25],[15,15,25,25],[15,15,25,25])
});

export function validRow(row){
 return fields.every(field=>Number.isFinite(row?.[field])&&row[field]>=0)&&
  row.optimalBelow<=row.outerBelow&&row.outerBelow<=100&&row.optimalAbove<=row.outerAbove;
}
export const validMatrix=value=>nutrients.every(key=>validRow(value?.[key]));
export function copyMatrix(value){
 return Object.fromEntries(nutrients.map(key=>[key,{...value[key]}]));
}

export function resolveSetting(record){
 const value=record===undefined?{mode:'recomposition',matrixVersion}:record?.value;
 const mode=value?.mode;
 if(value?.matrixVersion!==matrixVersion||typeof mode!=='string'||!Object.hasOwn(modes,mode))return null;
 const resolved=mode==='custom'?value.customMatrix:presets[mode];
 if(mode!=='none'&&!validMatrix(resolved))return null;
 return {mode,matrixVersion,matrix:mode==='none'?null:copyMatrix(resolved)};
}

export function validSnapshot(row,date){
 return row?.kind==='nz-nutrition-v1'&&row.date===date&&row.matrixVersion===matrixVersion&&
  typeof row.mode==='string'&&Object.hasOwn(modes,row.mode)&&
  (row.mode==='none'?row.matrix===null:validMatrix(row.matrix));
}

// Combine decimal coefficients before converting the result to Number.
// E.g. 200 × 1.15 must yield exactly 230, not 229.99999999999997.
function decimal(value){
 const [digits,exponent='0']=String(value).split('e');
 const [integer,fraction='']=digits.split('.');
 return [BigInt(integer+fraction),Number(exponent)-fraction.length];
}
function boundary(target,deviation,sign){
 const [base,exponent]=decimal(target);
 const [amount,power]=decimal(deviation);
 const shift=Math.max(0,-power);
 const factor=100n*10n**BigInt(shift)+sign*amount*10n**BigInt(power+shift);
 const result=Number(String(base*factor)+'e'+(exponent-shift-2));
 return result===0&&factor!==0n?NaN:result;
}

export function toleranceRange(goal,row){
 if(!validRow(row)||!Number.isFinite(goal.value)||goal.value<=0)return null;
 const limits=fields.map(field=>boundary(goal.value,row[field],field.endsWith('Below')?-1n:1n));
 if(!limits.every(Number.isFinite))return null;
 const [low,high,outerLow,outerHigh]=limits;
 const scale=Math.max(150,100+row.outerAbove);
 // The favorable side of a one-sided target extends to the edge of the scale.
 const stops=[goal.type==='max'?0:100-row.outerBelow,goal.type==='max'?0:100-row.optimalBelow,
  goal.type==='min'?scale:100+row.optimalAbove,goal.type==='min'?scale:100+row.outerAbove];
 return {low,high,outerLow,outerHigh,scale,stops};
}

export function assessTolerance(type,range,actual,partial,dayStatus){
 const neutral=label=>({tone:'neutral',label});
 if(!range)return neutral('Grenzen nicht darstellbar');
 if(dayStatus==='empty')return neutral('Keine Einträge');
 if(dayStatus==='future')return neutral('Zukünftiger Tag');
 if(!Number.isFinite(actual))return neutral('Aufnahme unbekannt');
 const below=type!=='max'&&actual<range.low;
 const above=type!=='min'&&actual>range.high;
 const outside=(below&&actual<range.outerLow)||(above&&actual>range.outerHigh);
 if(partial&&!above&&!(type==='min'&&!below))return neutral('Unvollständige Angaben');
 if(below&&dayStatus==='today')return neutral('Tag läuft');
 if(outside)return {tone:'red',label:'Deutliche Abweichung'};
 if(above&&partial)return neutral('Oberhalb des optimalen Bereichs · Teilsumme');
 if(below||above)return {tone:'yellow',label:'Tolerierbar'};
 return {tone:'green',label:dayStatus==='today'?'Optimal · vorläufig':'Optimal'};
}
