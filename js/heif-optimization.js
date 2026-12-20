// A deliberately narrow optimizer, not a HEIF decoder. Native decoding still has
// to succeed. Unknown layouts fall back to the untouched original.
const brands=new Set(['heic','heix','hevc','hevx','heim','heis','hevm','hevs','mif1','msf1']);
const sequences=new Set(['hevc','hevx','hevm','hevs','msf1','avis']);
function require(condition){
 if(!condition)throw Error('Unsupported HEIF layout');
}

function readHeif(buffer){
 const view=new DataView(buffer);
 const bytes=new Uint8Array(buffer);
 const tag=offset=>String.fromCharCode(...bytes.subarray(offset,offset+4));
 function *boxes(start,end){
  let count=0;
  while(start<end){
   require(++count<=1024&&end-start>=8);
   const length=view.getUint32(start);
   require(length>=8&&length<=end-start);
   yield {type:tag(start+4),start:start+8,end:start+length};
   start+=length;
  }
 }
 function unique(entries,name){
  const found=entries.filter(entry=>entry.type===name);
  require(found.length<=1);
  return found[0];
 }
 function reader({start,end}){
  let position=start;
  return {
   get position(){return position;},
   get remaining(){return end-position;},
   uint(size){
    require(size>=0&&size<=8&&position+size<=end);
    let value=0;
    for(let i=0;i<size;i++)value=value*256+bytes[position++];
    require(Number.isSafeInteger(value));
    return value;
   },
   tag(){require(position+4<=end);const value=tag(position);position+=4;return value;}
  };
 }
 const top=[...boxes(0,bytes.length)];
 require(top.every(entry=>['ftyp','meta','mdat','free','skip','wide'].includes(entry.type)));
 const ftyp=reader(unique(top,'ftyp'));
 const major=ftyp.tag();
 ftyp.uint(4);
 const compatible=[major];
 while(ftyp.remaining)compatible.push(ftyp.tag());
 require(compatible.some(brand=>brands.has(brand))&&!compatible.some(brand=>sequences.has(brand)||brand==='avif'));
 const meta=unique(top,'meta');
 require(meta&&meta.end-meta.start>=4&&view.getUint32(meta.start)===0);
 const children=[...boxes(meta.start+4,meta.end)];
 require(children.every(entry=>['hdlr','pitm','iloc','iinf','iref','iprp','idat','dinf','free'].includes(entry.type)));
 const handler=unique(children,'hdlr');
 require(handler&&handler.end-handler.start>=12&&tag(handler.start+8)==='pict');
 const primary=reader(unique(children,'pitm'));
 const primaryVersion=primary.uint(4);
 require(primaryVersion===0||primaryVersion===0x1000000);
 const primaryId=primary.uint(primaryVersion?4:2);
 require(!primary.remaining);
 const infoBox=unique(children,'iinf'),info=reader(infoBox);
 const infoVersion=info.uint(4);
 require(infoVersion===0||infoVersion===0x1000000);
 const count=info.uint(infoVersion?4:2);
 const items=new Map();
 for(const entry of boxes(info.position,infoBox.end)){
  require(entry.type==='infe');
  const item=reader(entry),version=item.uint(1),flags=item.uint(3);
  require((version===2||version===3)&&!(flags&~1));
  const id=item.uint(version===2?2:4);
  require(id>0&&!items.has(id)&&item.uint(2)===0);
  const type=item.tag();
  require(['hvc1','grid','Exif'].includes(type));
  items.set(id,{type,hidden:!!(flags&1),properties:[]});
 }
 require(items.size===count&&items.size<=256&&items.has(primaryId));
 const main=items.get(primaryId);
 require(!main.hidden&&main.type!=='Exif');
 const refs=unique(children,'iref');
 const tiles=[],thumbnails=[],exif=[];
 if(refs){
  const references=reader(refs),version=references.uint(4);
  require(version===0||version===0x1000000);
  const idSize=version?4:2;
  for(const entry of boxes(references.position,refs.end)){
   const r=reader(entry),from=r.uint(idSize),length=r.uint(2);
   require(length>0&&items.has(from));
   for(let i=0;i<length;i++){
    const to=r.uint(idSize);
    require(items.has(to)&&to!==from);
    if(entry.type==='dimg'&&main.type==='grid'&&from===primaryId&&items.get(to).type==='hvc1'&&items.get(to).hidden)tiles.push(to);
    else if(entry.type==='thmb'&&to===primaryId&&items.get(from).type==='hvc1')thumbnails.push(from);
    else if(entry.type==='cdsc'&&to===primaryId&&items.get(from).type==='Exif')exif.push(from);
    else require(false);
   }
   require(!r.remaining);
  }
 }
 const used=new Set([primaryId,...tiles,...thumbnails,...exif]);
 require(used.size===items.size&&used.size===1+tiles.length+thumbnails.length+exif.length&&exif.length<=1);

 const loc=reader(unique(children,'iloc'));
 const locVersion=loc.uint(1);
 require(locVersion<=2&&loc.uint(3)===0);
 const sizes=loc.uint(1),baseAndIndex=loc.uint(1);
 const idSize=locVersion===2?4:2;
 const locations=new Map();
 const extentCount=loc.uint(idSize),idat=unique(children,'idat');
 const media=top.filter(entry=>entry.type==='mdat');
 require(extentCount===items.size);
 for(let i=0;i<extentCount;i++){
  const id=loc.uint(idSize),method=locVersion?loc.uint(2):0;
  require(items.has(id)&&!locations.has(id)&&(method===0||method===1)&&loc.uint(2)===0);
  const base=loc.uint(baseAndIndex>>4),rangeCount=loc.uint(2);
  require(rangeCount>0&&rangeCount<=256);
  const ranges=[];
  for(let j=0;j<rangeCount;j++){
   if(locVersion)require(loc.uint(baseAndIndex&15)===0);
   const relative=base+loc.uint(sizes>>4),length=loc.uint(sizes&15);
   const start=relative+(method?(idat?.start??NaN):0);
   const end=start+length;
   require(length>0&&Number.isSafeInteger(end)&&(method?[idat]:media).some(box=>box&&start>=box.start&&end<=box.end));
   ranges.push({start,end});
  }
  locations.set(id,ranges);
 }
 require(!loc.remaining);
 function itemData(id){
  const ranges=locations.get(id);
  require(ranges?.length===1);
  return ranges[0];
 }
 let exifRotation=0,exifPatch;
 if(exif.length){
  const {start,end}=itemData(exif[0]);
  require(end-start>=12);
  const tiff=start+4+view.getUint32(start);
  require(tiff+8<=end&&['II','MM'].includes(tag(tiff).slice(0,2)));
  const little=tag(tiff).startsWith('II');
  require(view.getUint16(tiff+2,little)===42);
  const directory=tiff+view.getUint32(tiff+4,little);
  require(directory>=tiff+8&&directory+2<=end);
  const entries=view.getUint16(directory,little);
  require(directory+2+entries*12<=end);
  let orientationFound=false;
  for(let offset=directory+2;offset<directory+2+entries*12;offset+=12){
   if(view.getUint16(offset,little)!==274)continue;
   require(!orientationFound&&view.getUint16(offset+2,little)===3&&view.getUint32(offset+4,little)===1);
   orientationFound=true;
   const value=view.getUint16(offset+8,little);
   const angle={1:0,3:2,6:3,8:1}[value];
   require(angle!==undefined);
   exifRotation=angle;
   if(angle)exifPatch={offset:offset+8,bytes:little?[1,0]:[0,1]};
  }
 }

 const props=unique(children,'iprp');
 const propertyChildren=[...boxes(props.start,props.end)];
 require(propertyChildren.every(entry=>['ipco','ipma'].includes(entry.type)));
 const container=unique(propertyChildren,'ipco');
 const propertyList=[...boxes(container.start,container.end)];
 for(const association of propertyChildren.filter(entry=>entry.type==='ipma')){
  const ipma=reader(association),version=ipma.uint(1),flags=ipma.uint(3);
  require(version<=1&&flags<=1);
  const rows=ipma.uint(4);
  require(rows<=items.size);
  for(let j=0;j<rows;j++){
   const id=ipma.uint(version?4:2),item=items.get(id),n=ipma.uint(1);
   require(item&&n<=propertyList.length);
   for(let k=0;k<n;k++){
    const raw=ipma.uint(flags?2:1);
    const index=raw&(flags?0x7fff:0x7f);
    if(!index)continue;
    const property=propertyList[index-1];
    require(property&&!item.properties.some(entry=>entry.type===property.type));
    item.properties.push(property);
   }
  }
  require(!ipma.remaining);
 }

 let rotation=0,patch;
 for(const [id,item] of items){
  for(const property of item.properties){
   const r=reader(property);
   switch(property.type){
    case 'ispe':
     require(r.uint(4)===0);
     item.width=r.uint(4);
     item.height=r.uint(4);
     require(item.width>0&&item.height>0&&item.width*item.height<=64_000_000&&!r.remaining);
     break;
    case 'hvcC':
     require(item.type==='hvc1'&&property.end-property.start>=23);
     require(!(bytes[property.start+17]&7)&&!(bytes[property.start+18]&7));
     break;
    case 'pixi':{
     require(r.uint(4)===0);
     const channels=r.uint(1);
     require((channels===1||channels===3)&&r.remaining===channels);
     while(r.remaining)require(r.uint(1)===8);
     break;
    }
    case 'colr':{
    const type=r.tag();
     if(type==='nclx'){
      r.uint(2);
      require([1,6,13].includes(r.uint(2))&&r.remaining===3);
     }else require(type==='prof'||type==='rICC');
     break;
    }
    case 'irot':
     require(id===primaryId&&r.remaining===1);
     rotation=r.uint(1);
     require(rotation<=3);
     patch={offset:property.start,bytes:[0]};
     break;
    // No implicit crop, mirror, auxiliary image, overlay or unrecognized property.
    default:require(false);
   }
  }
  if(item.type!=='Exif')require(item.width&&item.height);
  if(item.type==='hvc1')require(item.properties.some(property=>property.type==='hvcC'));
 }
 if(main.type==='grid'){
  const grid=reader(itemData(primaryId));
  require(grid.uint(1)===0);
  const flags=grid.uint(1);
  require(flags<=1);
  const rows=grid.uint(1)+1,columns=grid.uint(1)+1;
  require(tiles.length===rows*columns&&main.width===grid.uint(flags?4:2)&&main.height===grid.uint(flags?4:2)&&!grid.remaining);
  const tile=items.get(tiles[0]);
  require(tiles.every(id=>items.get(id).width===tile.width&&items.get(id).height===tile.height));
  require(main.width>(columns-1)*tile.width&&main.width<=columns*tile.width&&
   main.height>(rows-1)*tile.height&&main.height<=rows*tile.height);
 }else require(!tiles.length);
 // Conflicting EXIF and container transformations have no unambiguous raster.
 require(!exifRotation||exifRotation===rotation);
 const patches=[patch,exifPatch].filter(Boolean).sort((a,b)=>a.offset-b.offset);
 return {width:main.width,height:main.height,rotation,patches};
}

export function inspectHeifForOptimization(buffer){
 try{return readHeif(buffer);}
 catch{return null;}
}

export function drawHeif(context,image,width,height,rotation){
 context.save();
 try{
  context.translate(width/2,height/2);
  context.rotate(-rotation*Math.PI/2);
  const [w,h]=rotation%2?[height,width]:[width,height];
  context.drawImage(image,-w/2,-h/2,w,h);
 }finally{context.restore();}
}
