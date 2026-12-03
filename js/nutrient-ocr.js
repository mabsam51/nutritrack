// Conservative suggestions from OCR lines. Never silently repair ambiguous digits.
const rules=[
 ['polyunsaturated_fat_g',/mehrfach\s+unges.ttigte|polyunsaturat|polinsatur/i],
 ['monounsaturated_fat_g',/einfach\s+unges.ttigte|monounsaturat|monoinsatur/i],
 ['saturated_fat_g',/ges.ttigte\s+fetts.uren|saturates|saturated|saturi/i],
 ['sugar_g',/zucker|sugars?|zuccheri/i],
 ['polyols_g',/polyole?|polyols?|polioli/i],
 ['carbohydrates_g',/kohlenhydrat\w*|ohlenhydrat\w*|carbohydrat\w*|carboidrati/i],
 ['fiber_g',/ballaststoffe|fib(?:re|er|ra)/i],
 ['protein_g',/eiwei[ßs]+|weiß|protein\w*/i],
 ['salt_g',/\bsalz\b|\balz\b|\bsalt\b|\bsale\b/i],
 ['fat_g',/\bfett\b|\bfat\b|\bgrassi\b/i]
];
export function suggestNutrients(text,geometry){
 const result={},conflicts=new Set();
 function put(key,value,raw,uncertain){if(!Number.isFinite(value)||value<0)return;if(result[key]&&result[key].value!==value){conflicts.add(key);result[key].uncertain=true;return}if(!result[key])result[key]={value,raw,uncertain};}
 function parse(line){if(/energie|energy|energia/i.test(line)){for(const [key,re] of [['energy_kcal',/(\d+(?:[.,]\d+)?)\s*kcal/i],['energy_kj',/(\d+(?:[.,]\d+)?)\s*k(?:j|\)|3)/i]]){const m=line.match(re);if(m)put(key,Number(m[1].replace(',','.')),line,key==='energy_kj'&&!/kj/i.test(m[0]));}return}
 for(const [key,re] of rules){const m=re.exec(line);if(!m)continue;const tail=line.slice(m.index+m[0].length);const numbers=[...tail.matchAll(/\d+(?:[.,]\d+)?/g)];if(numbers.length===1){const raw=numbers[0][0],value=Number(raw.replace(',','.'));if(value<=100)put(key,value,line,!/^\s*g\b/i.test(tail.slice(numbers[0].index+raw.length))||/[.,]\d*9$/.test(raw)||!/^\s*$/i.test(tail.slice(0,numbers[0].index)));}break;}}
 for(const line of String(text||'').split(/\r?\n/))parse(line);
 for(const row of geometry?.rows||[])parse(row.words.map(w=>w.text).join(' '));
 for(const k of conflicts)delete result[k];
 return result;
}
