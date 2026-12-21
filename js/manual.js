import {chapters} from './manual-content.js';
import {pdfActions} from './pdf.js';
import {add,action,field} from './kitchen-ui.js';

const topics={
 aiProduct:'single',aiMeal:'estimate',aiHelp:'ai',
 manage:'vessels',profile:'goals',profiles:'goals',export:'backup',status:'backup',
 archivedFoods:'archive',archivedRecipes:'archive',archivedProfiles:'archive',
 settings:'theme',usage:'storage',versions:'about',resetFactory:'factory',
 resetDiary:'reset',resetFoods:'reset',resetHistory:'reset',resetKitchen:'reset',resetProfiles:'reset',resetSettings:'reset'
};
export function topic({page,view},panel){
 if(page==='today'){
  if(view==='estimate'||panel.querySelector('.estimate-editor'))return 'estimate';
  if(view==='entry'&&panel.querySelector('[aria-label="Mein Verzehr"]'))return 'serving';
  return view==='recipe'?'recipes':view??'diary';
 }
 if(page==='recipes')return !view||view==='detail'?'recipes':view==='categories'?'categories':'recipe';
 return topics[view]??view??page;
}
function chapterText([title,sections],index){
 const blocks=[{kind:'title',text:(index+1)+'. '+title}];
 for(const [,heading,...body] of sections){
  blocks.push({kind:'heading',text:heading},...body.map(text=>({text})));
 }
 return blocks;
}
function content(host,[title,sections],index){
 const chapter=add(host,'article');
 chapter.className='manual-chapter';
 add(chapter,'h2',(index+1)+'. '+title);
 for(const [id,heading,...body] of sections){
  const section=add(chapter,'section');
  section.dataset.topic=id;
  add(section,'h3',heading);
  for(const text of body)add(section,'p',text);
 }
 return chapter;
}
export function helpButton(parent,key){
 const button=action(parent,'i',()=>{
  const id=typeof key==='function'?key():key;
  const index=chapters.findIndex(([,sections])=>sections.some(([topic])=>topic===id));
  const top=window.scrollY,outer=button.closest('dialog'),offset=outer?.scrollTop;
  const dialog=add(document.body,'dialog');dialog.className='manual-help';
  dialog.setAttribute('aria-label','Hilfe · '+chapters[index][0]);
  const bar=add(dialog,'div');bar.className='manual-bar';
  add(bar,'strong','Hilfe · '+NutriTrackBuild.build);
  action(bar,'Schließen',()=>dialog.close());
  const article=content(dialog,chapters[index],index);
  dialog.onclose=()=>{
   dialog.remove();
   if(outer)outer.scrollTop=offset;
   window.scrollTo(0,top);
  };
  dialog.showModal();
  const target=article.querySelector('[data-topic="'+id+'"]');
  if(target!==article.querySelector('section')){
   dialog.scrollTop=target.offsetTop-bar.offsetHeight-8;
  }
 });
 button.className='manual-info';
 const label=typeof key==='function'?null:chapters.flatMap(([,sections])=>sections).find(([id])=>id===key)?.[1];
 button.setAttribute('aria-label',label?'Hilfe öffnen · '+label:'Hilfe öffnen');
 button.setAttribute('aria-haspopup','dialog');
 return button;
}
export function renderManual(panel,route){
 const title='Benutzerhandbuch';
 add(panel,'h2',title+' · '+NutriTrackBuild.build);
 const input=field(panel,'Handbuch durchsuchen',route.search??'','search');
 const focus=el=>{el.tabIndex=-1;el.focus({preventScroll:true});el.scrollIntoView({block:'start'});};
 pdfActions(panel,'Handbuch als PDF erstellen',()=>({
  title,name:'NutriTrack_Handbuch_'+NutriTrackBuild.build+'.pdf',
  sections:[[{text:title,kind:'title'},{text:'NutriTrack '+NutriTrackBuild.build,kind:'strong'},
   {text:'Inhaltsverzeichnis',kind:'heading'},...chapters.map(([text],i)=>({text:(i+1)+'. '+text}))],
   ...chapters.map(chapterText)]
 }));
 const heading=add(panel,'h2','Inhaltsverzeichnis');
 const list=add(panel,'div');list.className='manual-index';
 const status=add(panel,'p');status.setAttribute('role','status');
 const rows=chapters.map((chapter,i)=>{
  const article=content(panel,chapter,i);
  const link=action(list,(i+1)+'. '+chapter[0],()=>focus(article));
  const search=article.textContent.toLocaleLowerCase('de');
  action(article,'Zum Inhaltsverzeichnis',()=>focus(heading));
  return {link,article,search};
 });
 input.oninput=()=>{
  route.search=input.value;
  const terms=input.value.toLocaleLowerCase('de').trim().split(/\s+/);
  const count=rows.filter(({article,link,search})=>{
   const match=terms.every(t=>search.includes(t));
   link.hidden=article.hidden=!match;return match;
  }).length;
  status.textContent=count?count+' Kapitel':'Keine Treffer. Versuche einen anderen Begriff.';
 };
 input.oninput();
}
