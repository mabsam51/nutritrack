// Pixel-based filters work without relying on Safari canvas.filter support.
export function optimize(canvas,{mode='gray',brightness=0,contrast=20}={}){
 const ctx=canvas.getContext('2d'),w=canvas.width,h=canvas.height,im=ctx.getImageData(0,0,w,h),d=im.data,n=w*h;
 const adjust=v=>Math.max(0,Math.min(255,(v-128)*(1+contrast/100)+128+brightness));
 const gray=new Uint8Array(n),hist=new Uint32Array(256);
 for(let i=0,j=0;i<d.length;i+=4,j++){const r=adjust(d[i]),g=adjust(d[i+1]),b=adjust(d[i+2]);const y=Math.round(.299*r+.587*g+.114*b);gray[j]=y;hist[y]++;if(mode==='color'){d[i]=r;d[i+1]=g;d[i+2]=b}else d[i]=d[i+1]=d[i+2]=y;}
 if(mode==='binary'){let sum=0;for(let i=0;i<256;i++)sum+=i*hist[i];let count=0,s=0,best=-1,threshold=128;for(let i=0;i<256;i++){count+=hist[i];s+=i*hist[i];if(!count||count===n)continue;const score=count*(n-count)*(s/count-(sum-s)/(n-count))**2;if(score>best){best=score;threshold=i}}for(let j=0;j<n;j++){const v=gray[j]<=threshold?0:255;d[j*4]=d[j*4+1]=d[j*4+2]=v}}
 if(mode==='adaptive'){const stride=w+1,integral=new Float64Array(stride*(h+1));for(let y=0;y<h;y++){let s=0;for(let x=0;x<w;x++){s+=gray[y*w+x];integral[(y+1)*stride+x+1]=integral[y*stride+x+1]+s}}const radius=Math.max(8,Math.round(Math.min(w,h)/35));for(let y=0;y<h;y++)for(let x=0;x<w;x++){const l=Math.max(0,x-radius),r=Math.min(w,x+radius+1),t=Math.max(0,y-radius),b=Math.min(h,y+radius+1),mean=(integral[b*stride+r]-integral[t*stride+r]-integral[b*stride+l]+integral[t*stride+l])/((r-l)*(b-t)),j=y*w+x,v=gray[j]<mean-12?0:255;d[j*4]=d[j*4+1]=d[j*4+2]=v}}
 ctx.putImageData(im,0,0);return canvas;
}
