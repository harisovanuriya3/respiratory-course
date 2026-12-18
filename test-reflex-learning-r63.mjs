import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {reflexLearning,reflexStudyBlock} from './public/reflex-learning-explanations.js';
import {respiratoryReflexInfographics} from './public/respiratory-reflex-infographics.js';
const ids=['sneeze','cough','hering','diving','chemo'];
function esc(s){return s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 const html=respiratoryReflexInfographics(L,lang);
 assert.equal((html.match(/class="reflex-stage-explanation"/g)||[]).length,25);
 assert.equal((html.match(/class="reflex-significance"/g)||[]).length,5);
 assert.equal((html.match(/class="reflex-self-check"/g)||[]).length,5);
 assert.equal((html.match(/class="reflex-answer"/g)||[]).length,5);
 for(const id of ids){
  const d=reflexLearning[id];assert.equal(d.stages.length,5);
  for(const p of d.stages){assert.equal(p.length,3);assert.ok(p[L].length>50);assert.equal(html.split(esc(p[L])).length-1,2);}
  for(const k of ['physiology','clinical','question','answer']){assert.equal(d[k].length,3);assert.ok(d[k][L].length>35);assert.ok(reflexStudyBlock(id,L).includes(esc(d[k][L])))}
  assert.ok(html.includes('data-reflex-player="'+id+'"'));
 }
}
const player=readFileSync('public/reflex-anatomy-player.js','utf8');
assert.ok(player.includes('},6500)'));assert.ok(player.includes('data-reflex-description'));
console.log('R6.3: 25 synchronised explanations, 5 complete arc explanations, 10 physiological/clinical notes and 5 questions with answers in each of RU/EN/KZ; 135 localised entries.');
