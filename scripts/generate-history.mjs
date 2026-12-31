import {readFileSync,writeFileSync} from 'node:fs';
import '../js/build.js';

// Only this delimited, plain-text section is intended for the application.
const source=new URL('../CHANGELOG.md',import.meta.url);
const target=new URL('../js/releases.json',import.meta.url);
const sections=readFileSync(source,'utf8').split(/^<!-- (begin|end) app-history -->\r?$/m);
if(sections.length!==5||sections[1]!=='begin'||sections[3]!=='end'||!sections[2].trim())
 throw Error('Abschnitt für die Versionshistorie fehlt oder ist nicht eindeutig.');
const entries=[];
const order=new Intl.Collator('de',{numeric:true});
const fail=line=>{throw Error('Ungültiger Eintrag in der Versionshistorie – '+line);};
for(const line of sections[2].trim().split(/\r?\n/)){
 if(!line)continue;
 if(/[<>@/\\]|https?:|github_pat_|ghp_|\b[a-f0-9]{32,}\b/i.test(line))fail(line);
 const heading=line.match(/^### (\d+\.\d+\.\d+(?:\.\d+)?(?:-T3-lokal|-b\d{3}| \(Update \d+\))?) – (.+)$/);
 const current=entries.at(-1);
 if(heading){
  const [,version,title]=heading;
  if(current&&order.compare(current.version,version)<=0)fail(line);
  entries.push({version,title,changes:[]});
  continue;
 }
 if(!current)fail(line);
 if(!current.stage){
  const stage=line.match(/^(Entwicklung|TEST|PROD)(?: · (\d{2}\.\d{2}\.\d{4}))?$/);
  if(!stage)fail(line);
  current.stage=stage[1];
  if(stage[2]){
   const iso=stage[2].split('.').reverse().join('-');
   if(new Date(iso).toISOString().slice(0,10)!==iso)fail(line);
   current.date=stage[2];
  }
  continue;
 }
 const change=line.match(/^- \*\*(Neu|Erweitert|Verbessert|Korrigiert|Entfernt|Kompatibilität)\*\* (.+)$/);
 if(!change)fail(line);
 current.changes.push({category:change[1],text:change[2]});
}
if(entries[0]?.version!==NutriTrackBuild.build||entries.some(e=>!e.changes.length))
 throw Error('Aktueller Build fehlt oder Versionshistorie ist unvollständig.');
const json=JSON.stringify(entries,null,2)+'\n';
if(process.argv.includes('--check')){
 if(readFileSync(target,'utf8')!==json)throw Error('Versionshistorie ist veraltet. Bitte neu erzeugen.');
}else writeFileSync(target,json);
console.log(entries.length+' Einträge · '+entries[0].version+' bis '+entries.at(-1).version);
