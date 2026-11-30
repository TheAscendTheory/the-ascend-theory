/* Generate transparent browser favicons from existing approved artwork only. */
const fs=require('node:fs');
const path=require('node:path');
const sharp=require('sharp');
async function icon(input,dir){
 const {data,info}=await sharp(input).resize(256,256,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).ensureAlpha().raw().toBuffer({resolveWithObject:true});
 const w=info.width,h=info.height;
 const lum=i=>.2126*data[i]+.7152*data[i+1]+.0722*data[i+2];
 // Inspect the original artwork's perimeter to distinguish dark or light matte.
 const corners=[0,(w-1)*4,(h-1)*w*4,(w*h-1)*4];
 const opaque=corners.filter(i=>data[i+3]>240);
 const alreadyTransparent=opaque.length<2;
 const darkBackground=opaque.length?opaque.reduce((s,i)=>s+lum(i),0)/opaque.length<128:true;
 const mask=Buffer.alloc(w*h*4);let minX=w,minY=h,maxX=-1,maxY=-1;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){
  const i=(y*w+x)*4;
  const alpha=alreadyTransparent?data[i+3]:Math.round(data[i+3]*(darkBackground?lum(i):255-lum(i))/255);
  const a=alpha<16?0:Math.min(255,Math.round((alpha-16)*255/239));
  mask[i]=mask[i+1]=mask[i+2]=255;mask[i+3]=a;
  if(a>24){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}
 }
 if(maxX<minX||maxY<minY)throw Error('No logo pixels detected: '+input);
 fs.mkdirSync(dir,{recursive:true});
 for(const [name,ink] of [['favicon-light-v2.png',24],['favicon-dark-v2.png',239]]){
  const pixels=Buffer.from(mask);for(let i=0;i<pixels.length;i+=4)pixels[i]=pixels[i+1]=pixels[i+2]=ink;
  await sharp(pixels,{raw:{width:w,height:h,channels:4}}).extract({left:minX,top:minY,width:maxX-minX+1,height:maxY-minY+1}).resize(56,56,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).extend({top:4,bottom:4,left:4,right:4,background:{r:0,g:0,b:0,alpha:0}}).png().toFile(path.join(dir,name));
 }
 console.log('Transparent favicon generated:',input);
}
(async()=>{
 await icon('public/logo.PNG','public');
 const png=fs.readFileSync('public/favicon-light-v2.png');
 const header=Buffer.alloc(22);header.writeUInt16LE(1,2);header.writeUInt16LE(1,4);header[6]=64;header[7]=64;header.writeUInt16LE(1,10);header.writeUInt16LE(32,12);header.writeUInt32LE(png.length,14);header.writeUInt32LE(22,18);
 fs.writeFileSync('src/app/favicon.ico',Buffer.concat([header,png]));
 for(const name of ['hub','academy','media'])await icon('standalone/'+name+'/app-icon.png','public/apps/'+name);
})().catch(e=>{console.error(e);process.exitCode=1});
