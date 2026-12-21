import {getSetting} from './database.js';
import {drawHeif,inspectHeifForOptimization} from './heif-optimization.js';

export const isHeifMime=mime=>mime==='image/heic'||mime==='image/heif';
export const imageSkipReasons=Object.freeze({
 unsupportedHeif:'HEIC/HEIF-Struktur oder Ausrichtung wird nicht sicher für die Umwandlung unterstützt.',
 unsupported:'Das Bildformat oder seine Bildstruktur wird nicht sicher für die Umwandlung unterstützt.',
 decode:'Das Bild konnte in diesem Browser nicht dekodiert werden.',
 encode:'Es konnte kein gültiges JPEG erzeugt und geprüft werden.',
 smaller:'Keine kleinere geeignete Fassung gefunden.',
 alreadyOptimized:'Bereits optimierte Bilder werden nicht erneut verlustbehaftet kodiert.',
 historical:'Geschütztes Bild eines gelöschten Produkts.',
 history:'Bildhistorie oder Bildzuordnung ist nicht eindeutig.',
 invalid:'Bilddaten oder Dateiname sind ungültig.',
 withinProfile:'JPEG liegt bereits innerhalb der eingestellten Kantenlänge.'
});

export const optimizationKey = 'imageOptimization';
export const edges = {PROD:[640,800,1000,1200,1600,2000], NW:[1200,1600,2000,2400,3000,4000]};
export const qualities = {PROD:[50,55,60,65,70,75,80,85,90,95,100], NW:[70,75,80,85,90,95,100]};
export const defaults = Object.freeze({
 enabled:true,
 PROD:Object.freeze({maxEdge:1000, quality:75}),
 NW:Object.freeze({maxEdge:2000, quality:90})
});

export function normalizeOptimization(value) {
 const result = {enabled:typeof value?.enabled === 'boolean' ? value.enabled : defaults.enabled};
 for (const type of ['PROD','NW']) {
  result[type] = {
   maxEdge:edges[type].includes(value?.[type]?.maxEdge) ? value[type].maxEdge : defaults[type].maxEdge,
   quality:qualities[type].includes(value?.[type]?.quality) ? value[type].quality : defaults[type].quality
  };
 }
 return result;
}

export async function readOptimization(db) {
 return normalizeOptimization(await getSetting(db,optimizationKey));
}

export function formatBytes(bytes) {
 if (bytes < 1024) return bytes+' B';
 const unit = bytes < 1048576 ? 1024 : 1048576;
 return (bytes/unit).toLocaleString('de-DE',{maximumFractionDigits:2})+(unit===1024?' KiB':' MiB');
}

export async function detectImageMime(file) {
 const bytes=new Uint8Array(await file.slice(0,4096).arrayBuffer());
 const tag=(offset,length=4)=>String.fromCharCode(...bytes.subarray(offset,offset+length));
 const matches=(...signature)=>signature.every((byte,index)=>bytes[index]===byte);
 if(matches(255,216,255))return 'image/jpeg';
 if(matches(137,80,78,71,13,10,26,10))return 'image/png';
 if(tag(0)==='RIFF'&&tag(8)==='WEBP'&&['VP8 ','VP8L','VP8X'].includes(tag(12)))return 'image/webp';
 if(['GIF87a','GIF89a'].includes(tag(0,6)))return 'image/gif';
 if(matches(66,77))return 'image/bmp';
 if(matches(73,73,42,0)||matches(77,77,0,42))return 'image/tiff';
 if(matches(0,0,1,0))return 'image/vnd.microsoft.icon';
 if(tag(4)==='ftyp'&&bytes.length>=16){
  const size=new DataView(bytes.buffer).getUint32(0);
  const brands=[tag(8)];
  for(let offset=16;offset+4<=Math.min(size,bytes.length);offset+=4)brands.push(tag(offset));
  if(brands.some(brand=>['avif','avis'].includes(brand)))return 'image/avif';
  if(brands.some(brand=>['heic','heix','hevc','hevx','heim','heis','hevm','hevs'].includes(brand)))return 'image/heic';
  if(brands.some(brand=>['mif1','msf1'].includes(brand)))return 'image/heif';
 }
 // SVG has no binary signature. Verify the XML document element before decoding it as an image.
 if(new TextDecoder().decode(bytes).trimStart().startsWith('<') || file.type==='image/svg+xml'){
  const xml=new DOMParser().parseFromString(await file.text(),'image/svg+xml');
  if(xml.documentElement.localName==='svg'&&xml.documentElement.namespaceURI==='http://www.w3.org/2000/svg'&&
   !xml.querySelector('parsererror'))return 'image/svg+xml';
 }
 const error=Error('Das tatsächliche Bildformat konnte nicht eindeutig bestimmt werden. Bitte eine gültige Bilddatei auswählen.');
 error.name='ImageFormatError';
 throw error;
}

function reencodingType(buffer) {
 const bytes = new Uint8Array(buffer);
 const tag = offset => String.fromCharCode(...bytes.subarray(offset,offset+4));
 if (bytes[0]===255 && bytes[1]===216 && bytes[2]===255) return 'jpeg';
 const view = new DataView(bytes.buffer);
 if (tag(0)==='RIFF' && tag(8)==='WEBP') {
  // VP8X advertises animation before any frames.
  return tag(12)!=='VP8X' || !(bytes[20]&2) ? 'raster' : null;
 }
 if (bytes[0]===137 && tag(1)==='PNG\r') {
  for (let offset=8;offset+8<=bytes.length;) {
   const kind=tag(offset+4);
   if (kind==='acTL') return false;
   if (kind==='IDAT') return 'raster';
   offset+=12+view.getUint32(offset);
  }
 }
 return false;
}

async function decodeWithoutHeifRotation(file,patches,signal){
 const parts=[];
 let start=0;
 // Neutralize only this temporary decoding copy before applying the known rotation.
 for(const {offset,bytes} of patches){
  parts.push(file.slice(start,offset),Uint8Array.from(bytes));
  start=offset+bytes.length;
 }
 parts.push(file.slice(start));
 const neutral=new Blob(parts,{type:await detectImageMime(file)});
 signal.throwIfAborted();
 const image=new Image();
 const url=URL.createObjectURL(neutral);
 image.src=url;
 try{
  await image.decode();
  signal.throwIfAborted();
  return image;
 }catch(error){
  image.removeAttribute('src');
  throw error;
 }finally{URL.revokeObjectURL(url);}
}

export async function preparePicture(file, image, settings, type, signal, {strict=false, hashOriginal=true}={}) {
 let originalSha256,originalBytes;
 if(hashOriginal)try {
  originalBytes = await file.arrayBuffer();
  const digest = await crypto.subtle.digest('SHA-256',originalBytes);
  originalSha256 = Array.from(new Uint8Array(digest),byte=>byte.toString(16).padStart(2,'0')).join('');
 } catch {
  // The original remains usable when Web Crypto is unavailable.
 }
 const result = {originalSha256};
 if (signal.aborted || !settings.enabled) return result;
 let canvas,neutralImage,heif=false;
 try {
  const buffer=originalBytes ?? await file.arrayBuffer();
  const sourceType=reencodingType(buffer);
  originalBytes=null;
  if(signal.aborted)return result;
  heif=!sourceType&&isHeifMime(await detectImageMime(file));
  if(!sourceType&&!heif)return {...result,skipReason:'unsupported'};
  const {maxEdge,quality} = settings[type];
  const {naturalWidth: originalWidth,naturalHeight: originalHeight} = image;
  let sourceImage=image,rotation=0;
  if(heif){
   const layout=inspectHeifForOptimization(buffer);
   if(!layout)return {...result,skipReason:'unsupportedHeif'};
   rotation=layout.rotation;
   const swapsAxes=rotation%2;
   if(originalWidth!==(swapsAxes?layout.height:layout.width)||originalHeight!==(swapsAxes?layout.width:layout.height)){
    return {...result,skipReason:'unsupportedHeif'};
   }
   if(rotation){
    try{neutralImage=await decodeWithoutHeifRotation(file,layout.patches,signal);}
    catch{return signal.aborted?result:{...result,skipReason:'unsupportedHeif'};}
    if(neutralImage.naturalWidth!==layout.width||neutralImage.naturalHeight!==layout.height){
     return {...result,skipReason:'unsupportedHeif'};
    }
    sourceImage=neutralImage;
   }
  }
  const scale = Math.min(1,maxEdge/Math.max(originalWidth,originalHeight));
  canvas = document.createElement('canvas');
  canvas.width = Math.max(1,Math.round(originalWidth*scale));
  canvas.height = Math.max(1,Math.round(originalHeight*scale));
  const context = canvas.getContext('2d',{willReadFrequently:true});
  if(heif)drawHeif(context,sourceImage,canvas.width,canvas.height,rotation);
  // For the existing raster paths the browser already applies EXIF orientation.
  else context.drawImage(image,0,0,canvas.width,canvas.height);
  // Check source transparency too: shrinking can hide isolated transparent pixels.
  if (sourceType!=='jpeg') {
   const {naturalWidth:width,naturalHeight:height}=sourceImage;
   const tile=document.createElement('canvas');
   tile.width=Math.min(width,1024);
   tile.height=Math.min(height,128);
   try {
    const source=tile.getContext('2d',{willReadFrequently:true});
    for (let y=0;y<height;y+=tile.height) {
     for (let x=0;x<width;x+=tile.width) {
      const w=Math.min(tile.width,width-x),h=Math.min(tile.height,height-y);
      source.clearRect(0,0,w,h);
      source.drawImage(sourceImage,x,y,w,h,0,0,w,h);
      const pixels=source.getImageData(0,0,w,h).data;
      for (let i=3;i<pixels.length;i+=4) if (pixels[i]!==255) return {...result,skipReason:heif?'unsupportedHeif':'unsupported'};
     }
    }
   } finally {
    tile.width=tile.height=0;
   }
  }
  if (signal.aborted) return result;
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/jpeg',quality/100));
  if (signal.aborted) return result;
  if (!blob || blob.type!=='image/jpeg' || !blob.size || (heif&&await detectImageMime(blob)!=='image/jpeg')){
   if(strict)throw Error('Das Bild konnte nicht sicher kodiert werden. Möglicherweise fehlt Arbeitsspeicher.');
   return {...result,skipReason:'encode'};
  }
  if(blob.size>=file.size)return {...result,skipReason:'smaller'};
  const check=new Image();
  const url=URL.createObjectURL(blob);
  try {
   check.src=url;
   await check.decode();
   if (signal.aborted) return result;
   if(check.naturalWidth!==canvas.width||check.naturalHeight!==canvas.height){
    if(strict)throw Error('Die kodierte Bildfassung hat ungültige Abmessungen.');
    return {...result,skipReason:'encode'};
   }
  } finally {
   check.removeAttribute('src');
   URL.revokeObjectURL(url);
  }
  return {...result,blob,optimization:{
   format:'image/jpeg',maxEdge,quality,originalWidth,originalHeight,originalSize:file.size
  }};
 } catch(error) {
  if(heif)return signal.aborted?result:{...result,skipReason:'encode'};
  if(strict)throw error;
  return {...result,skipReason:'encode'};
 } finally {
  if (canvas) canvas.width=canvas.height=0;
  neutralImage?.removeAttribute('src');
 }
}
