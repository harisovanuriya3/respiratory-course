import {readFileSync,writeFileSync,existsSync} from 'node:fs';
import {modules,sections} from './public/content.js';
const source=readFileSync('public/app.js','utf8'),bindings={};
for(const [,names,path] of source.matchAll(/^import\s*\{([^}]+)\}\s*from\s*'([^']+)'\s*;/gm)){const mod=await import('./public/'+path.slice(2));for(const name of names.split(',').map(x=>x.trim()))bindings[name]=mod[name];}
const prefix=source.slice(0,source.indexOf('let html;')).replace(/^import[^\n]+\n/gm,'');globalThis.window={};
const result={pages:0,duplicateIds:[],missingLocalMedia:[],imagesWithoutAlt:[],localInternalLinkFailures:[],labRows:[]};
for(let L=0;L<3;L++){
const lang=['RU','EN','KZ'][L],render=new Function(...Object.keys(bindings),'document','location','innerWidth',prefix+';return modulePage;')(...Object.values(bindings),{documentElement:{},querySelector:()=>({innerHTML:''})},{search:'?lang='+lang,pathname:'/'},1000);
for(const {id} of modules)for(const [section] of sections){
const h=render(id,section),page=id+'/'+section+'/'+lang;result.pages++;
const seen=new Set(),dups=new Set();for(const m of h.matchAll(/\s+id=["']([^"']+)["']/g)){const x=m[1];if(seen.has(x))dups.add(x);seen.add(x);}if(dups.size)result.duplicateIds.push({page,ids:[...dups]});
for(const m of h.matchAll(/<img\b[^>]*>/g)){if(!/\balt=["'][^"']*["']/.test(m[0]))result.imagesWithoutAlt.push({page,img:m[0].slice(0,140)});}
for(const m of h.matchAll(/<(?:img|video|audio|source)\b[^>]*>/g)){for(const a of m[0].matchAll(/\s(?:src|poster)="(\/[^"]+)"/g)){const p=a[1].split(/[?#]/)[0];if(!existsSync('public'+p))result.missingLocalMedia.push({page,path:p});}}
for(const m of h.matchAll(/href="(\/modules\/(\d+)(?:\/([^?&#"]+))?)(?:[?&#"][^"]*)?"/g)){if(+m[2]<1||+m[2]>25||(m[3]&&!sections.some(s=>s[0]===m[3].replace(/\/+$/,''))))result.localInternalLinkFailures.push({page,path:m[1]});}
if(section==='interactive'){const b=h.match(/<section class="lesson-card lab-brief-r77"[\s\S]*?<\/section>/)?.[0]||'';const rest=h.split('<div class="section-heading">')[1]||h;result.labRows.push({page,brief:b.length>0,externalSources:(b.match(/href="https:\/\//g)||[]).length,postCheck:b.includes('lab-brief-check'),inputs:(rest.match(/<input\b[^>]*type="(?:range|number)"/g)||[]).length,selects:(rest.match(/<select\b/g)||[]).length,anatomy:rest.includes('experiment')||rest.includes('lab')});}
}
}
for(const k of Object.keys(result))if(Array.isArray(result[k]))console.log(k,result[k].length,JSON.stringify(result[k].slice(0,8)));
writeFileSync(process.env.STRUCTURAL_REPORT||'docs/integration-r77/STRUCTURAL_AUDIT.json',JSON.stringify(result,null,2));console.log('pages',result.pages);if(result.duplicateIds.length||result.missingLocalMedia.length||result.imagesWithoutAlt.length||result.localInternalLinkFailures.length||result.labRows.length!==75||result.labRows.some(x=>!x.brief||!x.postCheck||x.externalSources<2||x.inputs<1))process.exitCode=1;
