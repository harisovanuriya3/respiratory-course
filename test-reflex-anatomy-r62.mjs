import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {respiratoryReflexInfographics} from './public/respiratory-reflex-infographics.js';
import {reflexAnatomy,initReflexAnatomyPlayers} from './public/reflex-anatomy-player.js';
const ids=['sneeze','cough','hering','diving','chemo'];
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 const html=respiratoryReflexInfographics(L,lang);
 assert.equal((html.match(/data-reflex-player="/g)||[]).length,5);
 assert.equal((html.match(/data-reflex-step="/g)||[]).length,25);
 assert.equal((html.match(/data-reflex-phase="/g)||[]).length,25);
 assert.equal((html.match(/data-reflex-description="/g)||[]).length,25);
 assert.equal((html.match(/class="reflex-landmark-overlay"/g)||[]).length,5);
 for(const id of ids){
  assert.ok(html.includes('/assets/reflex-anatomy/'+id+'.webp'));
  assert.ok(statSync('public/assets/reflex-anatomy/'+id+'.webp').size>10000);
  assert.ok(html.includes(reflexAnatomy[id].source));
 }
}
const css=readFileSync('public/reflex-pathway-atlas.css','utf8');
assert.match(css,/grid-template-columns:repeat\(2,minmax\(0,1fr\)\)/);
assert.match(css,/@media\(max-width:820px\)/);assert.match(css,/prefers-reduced-motion:reduce/);
assert.equal(new Set(ids.map(id=>reflexAnatomy[id].draw(0,reflexAnatomy[id]))).size,5);
// Test actual player interactions and auto-play transitions without a browser.
const cls=new Set(), el=()=>({dataset:{},textContent:'',disabled:false,hidden:false,setAttribute(k,v){this[k]=v}});
const play=el(),prev=el(),next=el(), steps=Array.from({length:5},(_,i)=>Object.assign(el(),{dataset:{reflexStep:String(i)}})),descs=Array.from({length:5},(_,i)=>Object.assign(el(),{dataset:{reflexDescription:String(i)}}));
const root={dataset:{stage:'0',playLabel:'Play',pauseLabel:'Pause'},classList:{add:c=>cls.add(c),remove:c=>cls.delete(c)},isConnected:true,querySelector:s=>s.includes('"play"')?play:s.includes('"prev"')?prev:next,querySelectorAll:s=>s.includes('step')?steps:descs,addEventListener(k,f){this.handler=f}};
const origDoc=globalThis.document, origSet=globalThis.setInterval, origClear=globalThis.clearInterval;
let tick;
try{
 globalThis.document={querySelectorAll:()=>[root]};globalThis.setInterval=f=>(tick=f,1);globalThis.clearInterval=()=>{tick=null;};
 initReflexAnatomyPlayers();
 const click=(a,s)=>root.handler({target:{closest:()=>({dataset:{reflexAction:a,reflexStep:s}})}});
 click('next');assert.equal(root.dataset.stage,'1');assert.equal(descs[1].hidden,false);assert.equal(descs[0].hidden,true);
 click(undefined,'3');assert.equal(root.dataset.stage,'3');assert.equal(steps[3]['aria-pressed'],'true');click('play');assert.equal(play.textContent,'Pause');tick();assert.equal(root.dataset.stage,'4');assert.equal(next.disabled,true);tick();assert.equal(play.textContent,'Play');assert.equal(tick,null);click('reset');assert.equal(root.dataset.stage,'0');assert.equal(prev.disabled,true);
 click('play');tick();click('play');assert.equal(root.dataset.stage,'1');assert.equal(tick,null);
}finally{globalThis.document=origDoc;globalThis.setInterval=origSet;globalThis.clearInterval=origClear}
console.log('R6.2: 5 distinct illustrations and 5 independent animated paths; 25 stages in RU/EN/KZ; real player control and timer logic verified.');
