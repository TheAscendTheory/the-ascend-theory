import type {NextConfig} from "next";
import {cpSync,mkdirSync,readFileSync,writeFileSync} from "node:fs";
import {join} from "node:path";
const appRoot=join(process.cwd(),"public","apps");
for(const name of ["hub","academy","media"]){
 const target=join(appRoot,name);mkdirSync(target,{recursive:true});cpSync(join(process.cwd(),"standalone",name),target,{recursive:true});
 const file=join(target,"index.html");let html=readFileSync(file,"utf8");
 if(name!=="hub")html=html.replaceAll('href="../"','href="https://hub.theascendersclub.com/"');
 html=html.replace('<link rel="icon" type="image/png" href="./app-icon.png">','<link rel="icon" type="image/png" sizes="64x64" href="./favicon-light-v3.png"><link rel="icon" type="image/png" sizes="64x64" media="(prefers-color-scheme: dark)" href="./favicon-dark-v3.png">');writeFileSync(file,html);
}
const nextConfig:NextConfig={reactCompiler:true,async rewrites(){return {beforeFiles:[
 ...["hub","academy","media"].map(name=>({source:"/",has:[{type:"host" as const,value:name+".theascendersclub.com"}],destination:"/apps/"+name+"/index.html"})),
 ...["hub","academy","media"].flatMap(name=>["app-icon.png","brand.png","favicon-light-v3.png","favicon-dark-v3.png"].map(asset=>({source:"/"+asset,has:[{type:"host" as const,value:name+".theascendersclub.com"}],destination:"/apps/"+name+"/"+asset}))),
 {source:"/map.js",has:[{type:"host",value:"hub.theascendersclub.com"}],destination:"/apps/hub/map.js"}
 ],afterFiles:[],fallback:[]};}};
export default nextConfig;
