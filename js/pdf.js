// Local A4 writer for the fixed document blocks used by statistics and help.
// Use PDF standard fonts, draw non-WinAnsi runs via the device's font fallback.
const width=507, bottom=780, green='0.07 0.39 0.31', ink='0.09 0.19 0.18';
const extra='€\u0000‚ƒ„…†‡ˆ‰Š‹Œ\u0000Ž\u0000\u0000‘’“”•–—˜™š›œ\u0000žŸ';
const byte=c=>c.charCodeAt(0)<128||c.charCodeAt(0)>=160&&c.charCodeAt(0)<=255
 ?c.charCodeAt(0):extra.includes(c)?128+extra.indexOf(c):-1;
const decimal=n=>Number(n.toFixed(3));
const binary=s=>Uint8Array.from(s,c=>c.charCodeAt(0));
const stream=(data,meta='')=>'<<'+meta+' /Length '+data.length+' >>\nstream\n'+data+'\nendstream';
const font=face=>'<< /Type /Font /Subtype /Type1 /BaseFont /'+face+' /Encoding /WinAnsiEncoding >>';
function assemble(objects){
 const parts=[binary('%PDF-1.4\n%âãÏÓ\n')];
 let pos=parts[0].length;
 const offsets=['0000000000 65535 f '];
 objects.forEach((value,i)=>{
  const data=binary((i+1)+' 0 obj\n'+value+'\nendobj\n');
  offsets.push(String(pos).padStart(10,'0')+' 00000 n ');
  parts.push(data);pos+=data.length;
 });
 parts.push('xref\n0 '+offsets.length+'\n'+offsets.join('\n')+'\ntrailer\n<< /Size '+offsets.length+
  ' /Root 1 0 R >>\nstartxref\n'+pos+'\n%%EOF\n');
 return new Blob(parts,{type:'application/pdf'});
}

export async function makePdf(title,sections){
 const objects=['<< /Type /Catalog /Pages 2 0 R >>','',font('Helvetica'),font('Helvetica-Bold'), '<< /Type /Font /Subtype /Type1 /BaseFont /Symbol >>'];
 const pages=[];
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const fontStyle=(size,bold)=>(bold?'bold ':'')+size+'px Arial, sans-serif';
 let page,y;
 function text(value,x,top,size=11,bold=false,color=ink){
  if(value.startsWith('≥ ')||value.startsWith('≤ ')){
   const glyph=value[0]==='≥'?'b3':'a3';
   page.ops.push(color+' rg BT /F3 '+size+' Tf '+x+' '+(842-top)+' Td <'+glyph+'> Tj ET');
   text(value.slice(2),x+size*.8,top,size,bold,color);
   return;
  }
  const codes=Array.from(value,byte);
  if(codes.includes(-1)){
   // Render a whole line to preserve shaping and avoid missing characters.
   ctx.font=fontStyle(size*3,bold);
   canvas.width=Math.ceil(ctx.measureText(value).width)+6;
   canvas.height=size*5;
   ctx.fillStyle='white';ctx.fillRect(0,0,canvas.width,canvas.height);
   ctx.font=fontStyle(size*3,bold);ctx.fillStyle='#17322c';ctx.fillText(value,2,size*3);
   const id=objects.push(stream(atob(canvas.toDataURL('image/jpeg',.95).split(',')[1]),
    ' /Type /XObject /Subtype /Image /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Width '+canvas.width+' /Height '+canvas.height));
   page.images.push('/I'+id+' '+id+' 0 R');
   page.ops.push('q '+decimal(canvas.width/3)+' 0 0 '+decimal(canvas.height/3)+' '+x+' '+decimal(842-top-size*2/3)+' cm /I'+id+' Do Q');
   return;
  }
  const hex=codes.map(c=>c.toString(16).padStart(2,'0')).join('');
  page.ops.push(color+' rg BT /F'+(bold?2:1)+' '+size+' Tf '+x+' '+(842-top)+' Td <'+hex+'> Tj ET');
 }
 function rect(x,top,w,h,color){
  page.ops.push(color+' rg '+[x,842-top-h,w,h].map(decimal).join(' ')+' re f');
 }
 function start(){
  if(pages.length>=500)throw Error('Zu viele Seiten. Bitte weniger Zeiträume wählen.');
  page={ops:[],images:[]};pages.push(page);
  text('NutriTrack',44,42,15,true,green);
  text(title,149,42,11);
  rect(44,55,width,1,green);
  y=78;
 }
 function room(height){if(y+height>bottom)start();}
 function wrap(value,size,bold,available){
  const lines=[];
  let line='';
  ctx.font=fontStyle(size,bold);
  const fits=s=>s.length<200&&ctx.measureText(s).width<available;
  for(const word of value.trim().split(/\s+/)){
   const next=line?line+' '+word:word;
   if(fits(next)){line=next;continue;}
   if(line)lines.push(line);
   line='';
   for(const c of word){
    if(!fits(line+c)){lines.push(line);line='';}
    line+=c;
   }
  }
  if(line)lines.push(line);
  return lines;
 }
 function paragraph(value,kind){
  const heading=kind==='title'||kind==='heading';
  const size=kind==='title'?20:heading?14:11;
  const bold=heading||kind==='strong';
  const leading=Math.ceil(size*1.52);
  const lines=wrap(value,size,bold,width-12);
  if(heading)y+=7;
  room(Math.min(lines.length,4)*leading+(bold?35:0));
  for(const ln of lines){
   room(leading);text(ln,44,y+size,size,bold,heading?green:ink);y+=leading;
  }
  y+=5;
 }
 function table({caption,columns,rows}){
  const total=columns.reduce((sum,c)=>sum+c.width,0);
  const widths=columns.map(c=>width*c.width/total);
  const size=9,leading=13,pad=5;
  const layout=(row,bold)=>row.map((cell,i)=>wrap(cell,size,bold,widths[i]-2*pad-3));
  const header=layout(columns.map(c=>c.label),true);
  const linesCount=cells=>Math.max(1,...cells.map(lines=>lines.length));
  const height=count=>count*leading+2*pad;
  function paint(cells,count,color,bold){
   const h=height(count);
   rect(44,y,width,h,color);
   let x=44;
   cells.forEach((lines,i)=>{
    lines.forEach((line,j)=>text(line,x+pad,y+pad+size+j*leading,size,bold));
    x+=widths[i];
   });
   y+=h;
  }
  const captions=wrap(caption,11,true,width-12);
  const captionHeight=16*captions.length+5;
  const headerHeight=height(linesCount(header))+captionHeight;
  if(headerHeight+height(1)>bottom-78)throw Error('Eine Tabellenüberschrift ist zu lang.');
  function head(){
   captions.forEach((line,i)=>text(line,44,y+12+i*16,11,true,green));
   y+=captionHeight;
   paint(header,linesCount(header),'0.87 0.94 0.91',true);
  }
  y+=7;
  room(headerHeight+height(Math.min(linesCount(layout(rows[0],false)),5)));
  head();
  rows.forEach((row,i)=>{
   let cells=layout(row,false),count=linesCount(cells);
   if(y+height(count)>bottom&&count<=Math.floor((bottom-78-headerHeight-2*pad)/leading)){
    start();head();
   }
   while(count){
    let fit=Math.floor((bottom-y-2*pad)/leading);
    if(fit<1){start();head();fit=Math.floor((bottom-y-2*pad)/leading);}
    const take=Math.min(fit,count);
    paint(cells.map(lines=>lines.slice(0,take)),take,i%2?'0.95 0.97 0.96':'1 1 1',false);
    cells=cells.map(lines=>lines.slice(take));
    count-=take;
   }
  });
  y+=5;
 }
 function chart({values,label,scale,labels},left,axisWidth){
  text(label+'   ·   Max. '+scale,left,y+11,10,true,green);
  const step=axisWidth/values.length,peak=Math.max(...values);
  rect(left,y+69,axisWidth,1,'0.73 0.8 0.78');
  const labelStep=Math.ceil(values.length/8);
  values.forEach((v,i)=>{
   const x=left+i*step;
   if(v!=null){
    const h=peak?v/peak*48:0;
    const barWidth=Math.min(28,step*.68);
    rect(x+(step-barWidth)/2,y+69-Math.max(1,h),barWidth,Math.max(1,h),green);
   }
   if(i%labelStep===0)text(labels[i],Math.round(x+step/2-5),y+83,8);
  });
 }
 function chartGrid(charts){
  for(let i=0;i<charts.length;i+=2){
   room(94);
   const half=(width-22)/2;
   chart(charts[i],44,half);
   if(charts[i+1])chart(charts[i+1],44+half+22,half);
   y+=94;
  }
 }
 function referenceCard(){
  y=drawReference(rect,text,green,
   (x,t,w,h)=>page.ops.push('0 0 0 RG 0.4 w '+[x,842-t-h,w,h].map(decimal).join(' ')+' re S'),
   (logoX,logoY)=>page.ops.push(green+' RG 1.2 w '+(logoX+12)+' '+(842-logoY-21)+' m '+(logoX+15)+' '+(842-logoY-24)+' l '+(logoX+21)+' '+(842-logoY-18)+' l S'));
  paragraph('Bei 100 % beziehungsweise tatsächlicher Größe drucken. Keine automatische Seitenanpassung. Ausdruck vor der Verwendung nachmessen, ausschneiden und gegebenenfalls laminieren.','text');
 }
 let count=0;
 for(const section of sections){
  start();
  for(const block of section){
   if(block.referenceCard)referenceCard();
   else if(block.charts)chartGrid(block.charts);
   else if(block.columns)table(block);
   else paragraph(block.text,block.kind);
   if(++count%150===0)await new Promise(r=>setTimeout(r,0));
  }
 }
 const ids=[];
 pages.forEach((p,i)=>{
  page=p;
  rect(44,795,width,1,'0.73 0.8 0.78');
  text(NutriTrackBuild.build,44,815,10);
  text('Seite '+(i+1)+' von '+pages.length,448,815,10);
  const content=objects.push(stream(page.ops.join('\n')));
  ids.push(objects.push('<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R /F2 4 0 R /F3 5 0 R >> /XObject << '+
   p.images.join(' ')+' >> >> /Contents '+content+' 0 R >>')+' 0 R');
 });
 objects[1]='<< /Type /Pages /Count '+ids.length+' /Kids ['+ids.join(' ')+'] >>';
 return assemble(objects);
}

// A second explicit tap supplies the user activation required by iOS file sharing.
export function pdfActions(host,label,source){
 const box=document.createElement('section');box.className='pdf-actions';host.append(box);
 const create=document.createElement('button');create.type='button';create.textContent=label;
 const status=document.createElement('p');status.setAttribute('role','status');
 const links=document.createElement('div');box.append(create,status,links);
 let url,revision=0;
 function clear(){
  revision++;
  if(url)URL.revokeObjectURL(url);
  url=null;links.replaceChildren();status.textContent='';create.disabled=false;
 }
 const observer=new MutationObserver(()=>{if(!box.isConnected){clear();observer.disconnect();}});
 observer.observe(document.querySelector('main'),{childList:true});
 create.onclick=async()=>{
  clear();const id=revision;
  create.disabled=true;status.textContent='PDF wird auf diesem Gerät erstellt …';
  try{
   const {sections,title,name}=await source();
   const blob=await makePdf(title,sections);
   if(id!==revision||!box.isConnected)return;
   url=URL.createObjectURL(blob);
   const link=document.createElement('a');link.href=url;link.download=name;link.textContent='PDF sichern';
   const open=document.createElement('a');open.href=url;open.target='_blank';open.rel='noopener';open.textContent='PDF öffnen und drucken';
   links.append(link,open);
   status.textContent='PDF bereit. Zum Drucken in der Vorschau „Teilen“ und „Drucken“ wählen.';
   const file=new File([blob],name,{type:'application/pdf'});
   if(navigator.share&&navigator.canShare?.({files:[file]})){
    const share=document.createElement('button');share.textContent='PDF teilen';share.type='button';
    share.onclick=async()=>{
     try{await navigator.share({files:[file]});}
     catch(e){if(e.name!=='AbortError')status.textContent='Teilen nicht möglich. Bitte die PDF sichern.';}
    };
    links.append(share);
   }
  }catch(e){if(id===revision)status.textContent='PDF konnte nicht erstellt werden. '+e.message;}
  finally{if(id===revision)create.disabled=false;}
 };
 return clear;
}

export function referenceCardActions(host){
 return pdfActions(host,'Referenzkarte ausdrucken',()=>({
  title:'Referenzkarte',name:'NutriTrack-Referenzkarte.pdf',sections:[[{referenceCard:true}]]
 }));
}

function drawReference(rect,text,green,border,check){
  const mm=value=>value*72/25.4;
  const x=75,t=125,w=mm(85.60),h=mm(53.98);
  const black='0 0 0';
  // This stroked path is the nominal cut line. Measurements use the path centre.
  border(x,t,w,h);
  for(const [left,top] of [[x,t],[x+w,t],[x,t+h],[x+w,t+h]]){
   const dx=left===x?1:-1,dy=top===t?1:-1;
   rect(left+(dx<0?-13:0),top+(dy<0?-2:0),13,2,black);
   rect(left+(dx<0?-2:0),top+(dy<0?-13:0),2,13,black);
   rect(left+(dx<0?4:-15),top-.2,11,.4,black);
   rect(left-.2,top+(dy<0?4:-15),.4,11,black);
  }
  // Existing clipboard logo drawn as vectors for sharp edges at actual size.
  const logoX=x+15,logoY=t+20;
  rect(logoX,logoY,32,32,green);
  rect(logoX+8,logoY+6,16,20,'1 1 1');
  for(const dy of [11,14,17])rect(logoX+11,logoY+dy,10,1,green);
  check(logoX,logoY);
  text('NutriTrack',x+55,t+33,17,true,green);
  text('85,60 × 53,98 mm',x+55,t+50,11);
  const ticks=(left,top,length)=>{
   rect(left,top,mm(length),.45,black);
   for(let i=0;i<=length;i++){
    rect(left+mm(i)-.20,top,.4,i%10===0?10:i%5===0?7:4,black);
    if(i%10===0)text(String(i/10),left+mm(i)-2.5,top+22,9);
   }
  };
  ticks(x+mm(7.5),t+h-34,70);
  text('cm',x+w-20,t+h-12,9);
  text('Kontrollstrecke · 100 mm',x,t+h+47,12,true);
  ticks(x,t+h+60,100);
  text('cm',x+mm(100)+12,t+h+82,9);
  return t+h+112;
}

export function previewReference(host){
 const canvas=document.createElement('canvas');
 canvas.className='reference-preview';
 canvas.width=1005;canvas.height=792;
 canvas.setAttribute('role','img');
 canvas.setAttribute('aria-label','Referenzkarte 85,60 × 53,98 mm mit 100 mm Kontrollstrecke');
 const ctx=canvas.getContext('2d');
 ctx.scale(3,3);ctx.translate(-55,-105);
 const green='#12634f';
 drawReference((x,y,w,h,color)=>{
  ctx.fillStyle=color===green?green:color==='1 1 1'?'white':'black';
  ctx.fillRect(x,y,w,h);
 },(label,x,y,size,bold,color)=>{
  ctx.font=(bold?'bold ':'')+size+'px Arial';
  ctx.fillStyle=color||'#17322c';ctx.fillText(label,x,y);
 },green,(x,y,w,h)=>{
  ctx.lineWidth=.4;ctx.strokeRect(x,y,w,h);
 },(x,y)=>{
  ctx.beginPath();ctx.strokeStyle=green;ctx.lineWidth=1.2;
  ctx.moveTo(x+12,y+21);ctx.lineTo(x+15,y+24);ctx.lineTo(x+21,y+18);ctx.stroke();
 });
 host.append(canvas);
}
