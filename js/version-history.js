function add(parent,tag,text,cls){
 const node=document.createElement(tag);
 if(text)node.textContent=text;
 if(cls)node.className=cls;
 parent.append(node);
 return node;
}

export async function renderVersionHistory(panel,route,{build,environment}){
 add(panel,'h2','Versionshistorie');
 const installed=add(panel,'section',null,'release-current');
 add(installed,'small','Installierte Version · '+environment);
 add(installed,'strong',build);
 const status=add(panel,'div','Historie wird geladen …');
 status.setAttribute('role','status');
 let entries;
 try{
  const response=await fetch(new URL('./releases.json',import.meta.url));
  if(!response.ok)throw Error();
  entries=await response.json();
  if(entries[0]?.version!==build)throw Error();
 }catch{
  status.textContent='Versionshistorie für diesen Build nicht verfügbar. Bitte die App-Aktualisierung prüfen.';
  return;
 }
 if(!panel.isConnected)return;
 const list=add(panel,'section',null,'release-list');
 const search=add(add(list,'label','Historie durchsuchen'),'input');
 search.type='search';
 search.placeholder='Version, Kategorie oder Änderung';
 search.value=route.query??'';
 const actions=add(list,'div',null,'release-actions');
 const expand=add(actions,'button','Alle aufklappen');
 const collapse=add(actions,'button','Alle zuklappen');
 list.append(status);
 const opened=route.opened??=new Set([build]);
 const rows=entries.map(({version,title,stage,date,changes})=>{
  const item=add(list,'details');
  const summary=add(item,'summary');
  add(summary,'strong',version);
  add(summary,'small',[stage,date].filter(Boolean).join(' · '));
  add(summary,'span',title);
  for(const {category,text} of changes){
   const line=add(item,'p');
   add(line,'strong',category);
   line.append(' '+text);
  }
  item.open=opened.has(version);
  item.ontoggle=()=>{
   if(item.isConnected){
    if(item.open)opened.add(version);
    else opened.delete(version);
   }
  };
  return {item,version,index:[version,title,stage,date,...changes.flatMap(c=>[c.category,c.text])].join(' ').toLocaleLowerCase('de-DE')};
 });
 function filter(reset){
  route.query=search.value;
  const query=search.value.trim().toLocaleLowerCase('de-DE');
  let count=0;
  for(const {item,version,index} of rows){
   item.hidden=!index.includes(query);
   if(!item.hidden)count++;
   if(reset)item.open=!item.hidden&&(!!query||version===build);
  }
  expand.disabled=collapse.disabled=!count;
  status.textContent=count?count+' von '+rows.length+' Versionen und Builds':'Keine passenden Einträge gefunden.';
 }
 search.oninput=()=>filter(true);
 expand.onclick=collapse.onclick=event=>{
  for(const {item} of rows)if(!item.hidden)item.open=event.currentTarget===expand;
 };
 filter(false);
}
