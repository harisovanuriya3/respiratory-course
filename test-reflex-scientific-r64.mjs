import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {reviewedReflexPathways,scientificallyReviewedReflexFigures} from './public/scientifically-reviewed-reflex-figures.js';
import {respiratoryReflexInfographics} from './public/respiratory-reflex-infographics.js';
const ids=['sneeze','cough','hering','diving','chemo'];
assert.deepEqual(reviewedReflexPathways.map(x=>x.id),ids);
for(const d of reviewedReflexPathways){
 const map=new Map(d.nodes.map(n=>[n.id,n]));
 assert.equal(map.size,d.nodes.length);assert.ok(d.refs.length>0);assert.ok(d.refs.every(([,u])=>u.startsWith('https://')&&!u.includes('?term=')));
 for(const n of d.nodes){assert.ok(n.c>=0&&n.c<=4);assert.ok(n.y>=43&&n.y+n.h<=d.height);assert.equal(n.title.length,3);assert.equal(n.detail.length,3);assert.ok(n.title.every(Boolean)&&n.detail.every(Boolean));}
 for(const e of d.edges){assert.ok(map.has(e.a)&&map.has(e.b));assert.equal(map.get(e.b).c,map.get(e.a).c+1);}
}
const get=id=>reviewedReflexPathways.find(d=>d.id===id);
assert.ok(get('hering').edges.some(e=>e.kind==='inhibit')&&get('hering').feedback.length===3);
assert.ok(get('diving').edges.some(e=>e.a==='vagus'&&e.b==='heart'));
assert.ok(get('diving').edges.some(e=>e.a==='symp'&&e.b==='vessel'));
assert.ok(get('chemo').edges.some(e=>e.a==='local'&&e.b==='rtn')&&get('chemo').edges.some(e=>e.a==='ix'&&e.b==='nts')&&get('chemo').edges.some(e=>e.a==='x'&&e.b==='nts'));
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 const h=scientificallyReviewedReflexFigures(L),orig=respiratoryReflexInfographics(L,lang);
 assert.equal((h.match(/class="reviewed-reflex-svg"/g)||[]).length,5);
 assert.equal((h.match(/class="reviewed-mobile-stage"/g)||[]).length,25);
 assert.equal((h.match(/class="reviewed-reflex-qualification"/g)||[]).length,5);
 assert.ok(!h.includes('pubmed.ncbi.nlm.nih.gov/?term='));
 assert.equal((orig.match(/data-reflex-player="/g)||[]).length,5);
 assert.equal((orig.match(/class="reflex-stage-explanation"/g)||[]).length,25);
 for(const d of reviewedReflexPathways)for(const [,url] of d.refs)assert.ok(h.includes(url));
}
const css=readFileSync('public/reflex-pathway-atlas.css','utf8');assert.ok(css.includes('.reviewed-mobile-path')&&css.includes('@media(max-width:700px)'));
console.log('R6.4: five distinct scientific topologies, inhibitory feedback, independently branching autonomic and chemoreceptor circuits, specific research links, trilingual mobile pathways; R6.3 preserved.');
