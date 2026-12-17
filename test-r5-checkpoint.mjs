import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {r5Questions,evidence} from './public/r5-reviewed-questions.js';
import {courseQuestions,supplementalQuestions} from './public/course-assessment-bank.js';
import {courseAssessment} from './public/course-assessment.js';
import {capillaryEquilibration,equilibrationPath,capillaryEquilibrationStation} from './public/capillary-equilibration-lab.js';
import {pulmonaryResistanceValues,pulmonaryResistanceStation} from './public/pulmonary-resistance-station.js';
import {vqRatio,vqLearningModel} from './public/vq-learning-model.js';
import {oxygenDeliveryValues,oxygenDeliveryStation} from './public/oxygen-delivery-station.js';
import {co2SteadyValues,bicarbonatePH,co2GraphPoint,co2GraphPath} from './public/co2-steady-values.js';
import {moduleEleven} from './public/module-eleven.js';
import {moduleFifteen} from './public/module-fifteen.js';
const all=Object.values(r5Questions).flatMap(x=>Object.values(x).flat());
assert.equal(all.length,30);assert.equal(new Set(all.map(q=>q.id)).size,30);
let count=0;
for(let m=1;m<=25;m++)for(const mode of ['tests','cases']){
 const items=courseQuestions(m,mode);count+=items.filter(q=>q.meta).length;assert.equal(items.length,20);
 if(m<11||m>15)continue;
 const extra=supplementalQuestions(m,mode);assert.equal(extra.length,3);assert.ok(extra.every(q=>q.meta));
 for(const q of r5Questions[m][mode]){
  assert.ok(items.some(x=>x.id===q.id));assert.ok(Object.values(evidence).some(x=>x.url===q.reference.url));
  for(let L=0;L<3;L++)assert.ok(q.q[L].length>20&&q.explain[L].length>35&&new Set(q.options.map(o=>o[L])).size===4);
 }
 for(let L=0;L<3;L++)assert.ok(courseAssessment(m,mode,L).includes('data-mode="supplemental-'+mode+'"'));
}
assert.equal(count,611);
assert.equal(capillaryEquilibration(0,.15).closed,0);
assert.ok(capillaryEquilibration(.75,.15).closed>capillaryEquilibration(.25,.15).closed);
assert.ok(capillaryEquilibration(.75,.15).closed>capillaryEquilibration(.75,.45).closed);
assert.notEqual(equilibrationPath(.15),equilibrationPath(.45));
assert.equal(pulmonaryResistanceValues(30,10,5).pvr,4);
assert.equal(pulmonaryResistanceValues(30,20,5).pvr,2);
assert.equal(pulmonaryResistanceValues(10,10,5).pvr,0);
assert.deepEqual(vqRatio(0,0),{ratio:null,kind:'undefined'});
assert.equal(vqRatio(4+1,2+3).ratio,1);
const o=oxygenDeliveryValues(15,98,100,5);assert.ok(Math.abs(o.bound-19.698)<1e-8&&o.dissolved===.3);
assert.ok(Math.abs(o.cao-(o.bound+o.dissolved))<1e-8);
assert.equal(bicarbonatePH(40,12),7.1);
assert.ok(Math.abs(co2SteadyValues(200,4.3,24).ph-7.4)<.001);
assert.ok(co2SteadyValues(400,4.3,24).pco2>co2SteadyValues(200,4.3,24).pco2);
assert.notEqual(co2GraphPath(200),co2GraphPath(400));
assert.ok(co2GraphPath(400).startsWith('M45.00 22.60'));
assert.equal(co2GraphPoint(10,.863*100/10)[0],330);
for(const [fn,args] of [[capillaryEquilibration,[NaN,.1]],[capillaryEquilibration,[.75,0]],[pulmonaryResistanceValues,[NaN,10,5]],[pulmonaryResistanceValues,[30,10,Infinity]],[vqRatio,[-1,5]],[vqRatio,[0,NaN]],[oxygenDeliveryValues,[1e308,98,100,5]],[co2SteadyValues,[200,0,24]],[bicarbonatePH,[40,0]],[co2GraphPoint,[2,190]]])assert.throws(()=>fn(...args),RangeError);
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 assert.ok(capillaryEquilibrationStation(L).includes('data-equil-curve'));assert.ok(moduleEleven('interactive',L).includes('data-equilibration'));
 assert.ok(pulmonaryResistanceStation(12,'interactive',L,lang).includes('data-pvr-note'));
 assert.ok(vqLearningModel(13,'interactive',L,lang).includes('data-vq-total'));
 assert.ok(oxygenDeliveryStation(14,'interactive',L,lang).includes('data-dissolved-content'));
 assert.ok(moduleFifteen('interactive',L).includes('data-co2-curve'));
}
const homepage=readFileSync('public/app.js','utf8');
for(const label of ['R5 · Контрольная версия 17.12.2026','R5 · Review checkpoint 17 Dec 2026','R5 · 17.12.2026 бақылау нұсқасы'])assert.ok(homepage.includes(label));
console.log('R5: 30 reviewed tasks, 30 preserved additional calculations, 611 model items, five corrected lab topics and new equilibration experiment.');
