import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {r2Previews,r2MediaFigure} from './public/r2-media-previews.js';
import {centralMediaLibrary} from './public/central-media-library.js';
import {oxygenDeliveryStation,oxygenStudyGuide,oxygenDeliveryValues} from './public/oxygen-delivery-station.js';
import {oxygenDelivery,integratedLab} from './public/integrated-labs.js';
import {moduleFourteen} from './public/module-fourteen.js';
const ids=[4,6,9,12,15,16,18,19,23,24,25];
assert.deepEqual(Object.keys(r2Previews).map(Number),ids);
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 const library=centralMediaLibrary(L,lang);
 const previews=[...library.matchAll(/<img\s+loading="lazy"\s+src="([^"]+)"/g)].map(m=>m[1]);
 assert.equal(previews.length,25);
 assert.equal(new Set(previews).size,25);
 assert.equal(new Set(previews.map(src=>createHash('sha256').update(readFileSync('public'+src)).digest('hex'))).size,25);
 assert.ok(!library.includes('class="media-topic-cover"'));
 for(const id of ids){
  const item=r2Previews[id];assert.ok(existsSync('public'+item.src));assert.ok(library.includes(item.src));
  const html=r2MediaFigure(id,L);assert.ok(html.includes(item.src));assert.ok(html.includes(item.source));assert.ok(item.caption[L].length>100);
  assert.ok(html.includes('alt="'));assert.ok(library.includes('/modules/'+id+'/media?lang='+lang));
 }
 assert.ok(oxygenStudyGuide(L).includes('data-oxygen-study-guide'));
 assert.ok(oxygenDeliveryStation(14,'interactive',L,lang).includes(['Основная лаборатория','Core laboratory','Негізгі зертхана'][L]));
 assert.ok(integratedLab(14,L).includes(['Дополнительный числовой калькулятор','Supplemental numerical calculator','Қосымша сандық калькулятор'][L]));
 assert.ok(moduleFourteen('interactive',L).includes(['Дополнительная лаборатория','Supplemental laboratory','Қосымша зертхана'][L]));
}
for(const hb of [8,15]){
 const first=oxygenDeliveryValues(hb,98,100,5),second=oxygenDelivery({hb,sao2:98,pao2:100,co:5});
 assert.ok(Math.abs(first.cao-second.cao2)<1e-8);assert.ok(Math.abs(first.do2-second.do2)<1e-8);
}
assert.ok(Math.abs(oxygenDeliveryValues(8,98,100,5).do2-540.28)<0.001);
const app=readFileSync('public/app.js','utf8');
assert.ok(app.indexOf('oxygenStudyGuide(L)+oxygenDeliveryStation')<app.indexOf('moduleFourteen(section,L)'));
assert.ok(app.includes("section==='media'?r2MediaFigure(mid,L)"));
console.log('R2: 25 distinct actual image files, 11 localized media additions, oxygen model roles and matched arithmetic validated.');

// Render actual pages with the real lesson modules, rather than only checking
// for source-code strings. The primary station must occur once and before supplements.
const imports=[...app.matchAll(/^import\s*\{([^}]+)\}\s*from\s*'([^']+)'\s*;/gm)];
const bindings={};
for(const [,names,path] of imports){const mod=await import(new URL('./public/'+path.replace('./',''),import.meta.url));for(const name of names.split(',').map(x=>x.trim()))bindings[name]=mod[name];}
const prefix=app.slice(0,app.indexOf('let html;')).replace(/^import[^\n]+\n/gm,'');
const document={documentElement:{},querySelector:()=>({innerHTML:''})};
globalThis.window={};
for(const lang of ['RU','EN','KZ']){
 const render=new Function(...Object.keys(bindings),'document','location','innerWidth',prefix+';return modulePage;')(...Object.values(bindings),document,{search:'?lang='+lang,pathname:'/'},1000);
 const lab=render(14,'interactive');
 assert.equal((lab.match(/data-oxygen-station(?: |=")/g)||[]).length,1);
 assert.ok(lab.indexOf('data-oxygen-study-guide')<lab.indexOf('data-oxygen-station'));
 assert.ok(lab.indexOf('data-oxygen-station')<lab.indexOf('class="m14lab"'));
 for(const section of ['theory','practice','media'])assert.equal((render(14,section).match(/data-oxygen-station(?: |=")/g)||[]).length,1);
 for(const id of ids)assert.ok(render(id,'media').includes(r2Previews[id].src));
}
console.log('R2 actual renderer: all 33 new module media places and all 12 oxygen station places verified.');
