import {cp,mkdir,readFile,writeFile,rm} from 'node:fs/promises';
import {modules,sections} from './public/content.js';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import {readdir} from 'node:fs/promises';
const candidate=process.env.VERCEL_GIT_COMMIT_SHA||process.env.GITHUB_SHA||(()=>{try{return execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8',stdio:['ignore','pipe','ignore']}).trim()}catch{return ''}})();
const revision=/^[a-f0-9]{40}$/.test(candidate)?candidate:null;
// A downloaded archive has no Git metadata. Fingerprint its actual runtime assets,
// rather than claiming an inherited or invented Git commit.
const fingerprint=createHash('sha256');
async function fingerprintDir(dir){
 for(const item of (await readdir(dir,{withFileTypes:true})).sort((a,b)=>a.name<b.name?-1:a.name>b.name?1:0)){
  const path=dir+'/'+item.name;
  if(item.isDirectory())await fingerprintDir(path);
  else if(item.isFile()){fingerprint.update(path+'\0');fingerprint.update(await readFile(path));fingerprint.update('\0');}
 }
}
await fingerprintDir('public');
const buildMeta={release:'R7.14',revision,shortRevision:revision?.slice(0,7)??null,contentSha256:fingerprint.digest('hex'),builtAt:new Date().toISOString(),source:'harisovanuriya3/respiratory-course'};
await rm('dist',{recursive:true,force:true});await cp('public','dist',{recursive:true});
const html=await readFile('public/index.html','utf8');
const paths=['bibliography','media-library','contents','labs','patients','patients/advanced','patients/simulation','exam',...modules.flatMap(m=>['modules/'+m.id,...sections.map(s=>'modules/'+m.id+'/'+s[0])])];
for(const p of paths){await mkdir('dist/'+p,{recursive:true});await writeFile('dist/'+p+'/index.html',html)}
await writeFile('dist/404.html',html);
await writeFile('dist/build-info.json',JSON.stringify(buildMeta,null,2)+'\n');
console.log(`Built ${paths.length+1} pages: cover, 8 hubs, 25 module pages and 425 section pages, plus a 404 document.`);
