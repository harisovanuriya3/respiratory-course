import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {courseQuestions,supplementalQuestions} from './public/course-assessment-bank.js';
import {courseAssessment} from './public/course-assessment.js';
import {r6Questions,evidence} from './public/r6-reviewed-questions.js';
import {acidBasePanel,respiratoryFeedbackValues,inflationReflexValues,chemoreflexGraphPoint,exerciseValues,exerciseGraphPoint} from './public/regulation-exercise-values.js';
import {acidBaseValues,acidBaseStation} from './public/acid-base-station.js';
import {exerciseGasExchange,exerciseGasStation} from './public/exercise-gas-station.js';
import {moduleSixteen} from './public/module-sixteen.js';
import {moduleSeventeen} from './public/module-seventeen.js';
import {moduleEighteen} from './public/module-eighteen.js';
import {moduleNineteen} from './public/module-nineteen.js';
import {moduleTwenty} from './public/module-twenty.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8, a+' != '+b);
let count=0,reviewed=0,preserved=0,displacedModel=0;
for(let m=1;m<=25;m++)for(const mode of ['tests','cases']){
 const items=courseQuestions(m,mode);assert.equal(items.length,20);count+=items.filter(q=>q.meta).length;
 if(m<16||m>20)continue;
 const extra=supplementalQuestions(m,mode);assert.equal(extra.length,2);preserved+=extra.length;displacedModel+=extra.filter(q=>q.meta).length;
 for(const q of r6Questions[m][mode]){
  assert.ok(items.some(x=>x.id===q.id));assert.ok(Object.values(evidence).some(x=>x.url===q.reference.url));reviewed++;
  for(let L=0;L<3;L++)assert.ok(q.q[L].length>20&&q.explain[L].length>35&&new Set(q.options.map(o=>o[L])).size===4);
 }
 for(let L=0;L<3;L++)assert.ok(courseAssessment(m,mode,L).includes('data-mode="supplemental-'+mode+'"'));
}
assert.ok(count<=597); // later reviews preserve displaced models in supplemental practice
assert.equal(reviewed,20);assert.equal(preserved,20);assert.equal(displacedModel,14);
assert.equal(acidBasePanel(40,24,140,104).winter,null);
assert.equal(acidBasePanel(40,24,140,104,true).winter,null);
assert.equal(acidBasePanel(24,16,140,104,true).winter,32);
assert.equal(acidBasePanel(40,24,140,104).ratio,20);
assert.equal(acidBasePanel(22,8,136,99,true).ph.toFixed(2),'7.18');
assert.ok(acidBasePanel(80,8,125,120).ph>=6.6);
assert.ok(acidBasePanel(20,40,155,85).ph<=8);
near(acidBaseValues(40,24).ph,6.1+Math.log10(20));
for(const prod of [120,200,400])for(const vent of [2,4.5,10])for(const gain of [0,0.000000000001,.045,.15]){
 const {p,va}=respiratoryFeedbackValues(prod,vent,gain);near(p*va,.863*prod);near(va,vent+gain*(p-40));assert.ok(va>0&&p>0);
}
assert.ok(respiratoryFeedbackValues(400,4.5,.15).p<respiratoryFeedbackValues(400,4.5,0).p);
near(inflationReflexValues(1400,1).signal,1);near(inflationReflexValues(1400,0).signal,0);
assert.ok(inflationReflexValues(850,1).signal<inflationReflexValues(900,1).signal);
const [x,y]=chemoreflexGraphPoint(2,.863*350/2);assert.equal(x,40);assert.ok(y>20&&y<30);
assert.ok(chemoreflexGraphPoint(2,.863*300/2)[1]>y);
assert.deepEqual(exerciseValues(1.5,30,.2,2,2.2,150),{ve:45,va:39,rer:1.1,eq:45/2.2,pulse:2000/150});
assert.deepEqual(exerciseGraphPoint(4,165),[430,20]);assert.deepEqual(exerciseGraphPoint(0,0),[40,175]);assert.equal(exerciseGasExchange(.2,5).rer,25);
for(const [fn,args] of [[acidBaseValues,[NaN,24]],[acidBasePanel,[40,24,Infinity,104]],[respiratoryFeedbackValues,[200,4,-.1]],[inflationReflexValues,[1401,1]],[chemoreflexGraphPoint,[2,161]],[exerciseValues,[.2,30,.3,2,2,150]],[exerciseGasExchange,[NaN,5]],[exerciseGraphPoint,[4,166]]])assert.throws(()=>fn(...args),RangeError);
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 assert.ok(moduleSixteen('interactive',L).includes('data-winter-assume'));assert.ok(acidBaseStation(16,'interactive',L,lang).includes('data-ratio'));
 assert.ok(moduleSeventeen('interactive',L).includes('data-out="va"'));
 assert.ok(moduleEighteen('interactive',L).includes('data-reflex-index'));
 assert.ok(moduleNineteen('interactive',L).includes('160'));
 assert.ok(moduleTwenty('interactive',L).includes('stroke-dasharray="5 4"'));assert.ok(exerciseGasStation(20,'interactive',L,lang).includes('max="25"'));
}
const home=readFileSync('public/app.js','utf8');for(const label of ['R7.13 · Восстановленная версия 21.12.2026','R7.13 · Restored edition 21 Dec 2026','R7.13 · 21.12.2026 қалпына келтірілген нұсқасы'])assert.ok(home.includes(label));
console.log('R6: 20 source-linked items; 20 preserved; at most 597 model tasks; finite domains, compensation gating, reflex continuity, calibrated graphs.');
