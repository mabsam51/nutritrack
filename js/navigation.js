// The stack holds view parameters only. Open records are read again from IndexedDB.
export function createNavigation(render,setGuard,currentGuard){
 const back=document.querySelector('#back'),forward=document.querySelector('#forward');
 const stack=[];
 let cursor=-1,renderId=0,interaction=0;
 for(const name of ['pointerdown','wheel','touchstart','keydown'])window.addEventListener(name,()=>interaction++,{passive:true,capture:true});
 const key=({page,view,date,id,mealId,foodId,copy,bls})=>JSON.stringify([page,view,date,id,mealId,foodId,copy,bls?.origin.row.code]);
 function draw(){
  back.disabled=cursor<=0;
  forward.disabled=cursor>=stack.length-1;
  const route=stack[cursor],id=++renderId,atStart=interaction;
  const targeted=route.scroll==null&&(route.focusAI||route.page==='today'&&!route.view&&route.anchor);
  const positionView=()=>{
   if(id!==renderId||interaction!==atStart||targeted||document.querySelector('dialog[open]')||
     document.activeElement?.matches('main input, main select, main textarea'))return;
   window.scrollTo({top:route.scroll??0,left:0,behavior:'instant'});
  };
  const controls=panel=>{
   // A delayed callback from an old screen must never remove the new guard.
   const live=fn=>(...args)=>{if(panel.isConnected)return fn(...args);};
   return {
    visit:live(visit),
    guard:live(setGuard),
    refresh:live(refresh),
    fallback:live(next=>{
     stack[cursor]=next;
     // Collapse a missing detail into its list without duplicating that list.
     if(cursor>0&&key(stack[cursor-1])===key(next)){
      next.scroll??=stack[cursor-1].scroll;
      stack.splice(cursor-1,1);
      cursor--;
     }
     if(stack[cursor+1]&&key(stack[cursor+1])===key(next))stack.splice(cursor+1,1);
     draw();
    }),
    restore:live(positionView)
   };
  };
  window.scrollTo(0,0);
  Promise.resolve(render(route,controls)).then(()=>{
   // Wait for async forms and dialog focus restoration, never override user input.
   positionView();
   requestAnimationFrame(()=>requestAnimationFrame(positionView));
  }).catch(error=>{
   if(route===stack[cursor])document.querySelector('#main .panel').textContent=error.message;
  });
 }
 function change(action){
  if(document.querySelector('dialog[open]'))return;
  const guard=currentGuard();
  const scroll=window.scrollY;
  const proceed=()=>{
   if(cursor>=0)stack[cursor].scroll=scroll;
   setGuard(null);
   action();
   draw();
  };
  if(guard)guard(proceed);
  else proceed();
 }
 function visit(next){
  const current=stack[cursor];
  if(current&&key(current)===key(next))return;
  change(()=>{
   if(current?.view&&next.scroll==null&&!next.anchor&&(current.page!=='menu'||current.id||current.view==='profile')){
    const previous=stack[cursor-1];
    if(previous&&key(previous)===key(next)){
     next.scroll=previous.scroll;
     for(const field of ['query','group','star','order','expanded'])if(field in previous&&!(field in next))next[field]=previous[field];
    }
   }
   // The main Products button must return to the same list as the editor's list button.
   if(next.page==='foods'&&!next.view&&!next.list){
    for(let i=cursor;i>=0;i--){
     const previous=stack[i];
     if(previous.page!=='foods'||previous.view)continue;
     next.list={...previous.list};
     if(current?.page==='foods'&&current.view)next.scroll=previous.scroll;
     break;
    }
   }
   stack.splice(cursor+1);
   stack.push(next);
   cursor++;
  });
 }
 function refresh(){change(()=>{});}
 back.onclick=()=>{if(cursor>0)change(()=>cursor--);};
 forward.onclick=()=>{if(cursor<stack.length-1)change(()=>cursor++);};
 // No browser history entry changes the current app view.
 if('scrollRestoration' in history)history.scrollRestoration='manual';
 const header=document.querySelector('header'),root=document.documentElement;
 const bar=document.querySelector('.travel'),bottom=document.querySelector('nav');
 const viewport=window.visualViewport;
 function position(){
  const offset=viewport?.offsetTop??0;
  const inset=Math.max(0,innerHeight-offset-(viewport?.height??innerHeight));
  root.style.setProperty('--travel-top',Math.max(offset,header.getBoundingClientRect().bottom)+'px');
  root.style.setProperty('--keyboard',inset+'px');
 }
 function revealFocus(){
  const input=document.activeElement;
  if(!input.matches('main input, main select, main textarea')||input.closest('dialog'))return;
  const rect=input.getBoundingClientRect();
  const top=Math.max(bar.getBoundingClientRect().bottom,document.querySelector('.editor-actions')?.getBoundingClientRect().bottom??0)+6;
  const limit=bottom.getBoundingClientRect().top-6;
  if(rect.bottom>limit||rect.top<top){
   window.scrollBy(0,rect.top-top-Math.max(0,(limit-top-rect.height)/2));
  }
 }
 function resize(){
  position();
  root.style.setProperty('--travel-height',bar.offsetHeight+'px');
  root.style.setProperty('--nav-height',bottom.offsetHeight+'px');
  requestAnimationFrame(revealFocus);
 }
 document.addEventListener('focusin',()=>requestAnimationFrame(revealFocus));
 const observer=new ResizeObserver(resize);
 for(const element of [header,bar,bottom])observer.observe(element);
 window.addEventListener('scroll',position,{passive:true});
 viewport?.addEventListener('scroll',position);
 viewport?.addEventListener('resize',resize);
 resize();
 return {visit,refresh};
}
