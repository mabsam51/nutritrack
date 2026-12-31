import {equal} from './snapshot-equality.js';
import {createSnapshot} from './diary-data.js';
import {usages,provenIngredient} from './product-history.js';
import {verifyTree} from './bls.js';
import {isDiaryDay} from './diary-data.js';
import {checkDishes} from './dish-data.js';
// Abgleich nur mit der tatsächlich referenzierten Version, nie mit heutigen Werten.
export function verifyLinks(data){
 const foods=new Map(data.foods.map(f=>[f.id,f])),versions=new Map(data.nutrients.map(n=>[n.id,n]));
 for(const {item} of usages(data)){
  // Frühe Rezeptversionen führen die Werte unmittelbar in der Zutat.
  // Eine BLS-Zuordnung ist für dieses historische Format ausgeschlossen.
  if(!item?.snapshot){
   if(item?.blsOrigin||item?.origin||foods.get(item?.foodId)?.blsOrigin)
    throw Error('BLS-Zutat ohne eigenständige Berechnungsgrundlage.');
   continue;
  }
  const s=item.snapshot,f=foods.get(s.foodId);
  if(!s.blsOrigin&&!f?.blsOrigin)continue;
  if(!f&&provenIngredient(data,s))continue;
  if(!f||!equal(s.blsOrigin,f.blsOrigin))throw Error('Historische BLS-Herkunft nicht nachvollziehbar.');
  const n=versions.get(s.nutrientId);
  if(!n)throw Error('Historische BLS-Nährwertversion fehlt.');
  const old=createSnapshot(f,n);
  if(!['values','additional','basis'].every(k=>equal(s[k],old[k])))throw Error('BLS-Grundlage widerspricht der gespeicherten Version.');
 }
}
export function guard(data){
 verifyTree(data);
 if(!Array.isArray(data?.diary))return;
 for(const d of data.diary){
  if((d.kind==='diary-day-v1'||d.entries?.some?.(e=>e.snapshot?.origin||e.snapshot?.blsOrigin))&&!isDiaryDay(d))throw Error('Tagebuchgrundlage ungültig');
 }
 if(data.preparations&&data.recipeVersions&&data.recipes&&data.images){
  checkDishes(data);
  if(data.foods&&data.nutrients&&data.settings)verifyLinks(data);
 }
}
