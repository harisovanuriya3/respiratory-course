import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {r4Questions,evidence} from './public/r4-reviewed-questions.js';
import {courseQuestions,supplementalQuestions} from './public/course-assessment-bank.js';
import {courseAssessment} from './public/course-assessment.js';
import {airwayResistanceValues,airwayResistanceStation} from './public/airway-resistance-station.js';
import {lungCapacityValues,lungCapacityStation} from './public/lung-capacity-station.js';
import {alveolarVentilationValues,alveolarVentilationStation} from './public/alveolar-ventilation-station.js';
import {diffusionModelValues,diffusionStation} from './public/diffusion-station.js';
import {alveolarGasValues,alveolarGasStation} from './public/alveolar-gas-station.js';
const questions=Object.values(r4Questions).flatMap(m=>Object.values(m).flat());
assert.equal(questions.length,40);assert.equal(new Set(questions.map(q=>q.id)).size,40);
let modelCount=0,r4ScopeCount=0;
for(let mid=1;mid<=25;mid++)for(const mode of ['tests','cases']){
 const items=courseQuestions(mid,mode);modelCount+=items.filter(q=>q.meta).length;
 assert.equal(items.length,20);
 if(mid<6||mid>10)continue;
 r4ScopeCount+=items.filter(q=>q.meta).length;
 const extra=supplementalQuestions(mid,mode),added=r4Questions[mid][mode];
 assert.equal(extra.length,4);assert.ok(extra.every(q=>q.meta));
 for(const q of added){
  assert.ok(items.some(x=>x.id===q.id));assert.ok(Object.values(evidence).some(x=>x.url===q.reference.url));
  for(let L=0;L<3;L++){
   assert.ok(q.q[L].length>20&&q.explain[L].length>35);
   assert.equal(new Set(q.options.map(a=>a[L])).size,4);
  }
 }
 for(let L=0;L<3;L++)assert.ok(courseAssessment(mid,mode,L).includes('data-mode="supplemental-'+mode+'"'));
}
assert.equal(r4ScopeCount,133);
assert.ok(modelCount<=641); // later checkpoints may preserve further model tasks in supplemental practice
assert.equal(airwayResistanceValues(.5,2).relativeResistance,16);
assert.equal(diffusionModelValues(2,.5,2).relativeFlux,8);
assert.deepEqual(lungCapacityValues(500,2500,1100,1200),{vc:4100,tlc:5300,frc:2300,ic:3000});
assert.equal(alveolarVentilationValues(500,12,150).alveolar,4.2);
for(const vt of [200,250]){const v=alveolarVentilationValues(vt,12,250);assert.equal(v.alveolar,0);assert.equal(v.fraction,0);assert.ok(v.noFreshGas);}
assert.ok(Math.abs(alveolarGasValues(760,.21,40,.8).pao2Full-101.83)<.001);
assert.ok(Math.abs(alveolarGasValues(760,.6,40,.8).pao2Full-383.8)<.001);
assert.ok(alveolarGasValues(400,.21,80,.7).pao2Full<0);
for(const [fn,args] of [
 [airwayResistanceValues,[NaN,1]],[airwayResistanceValues,[1,Infinity]],
 [lungCapacityValues,[0,2,3,4]],[lungCapacityValues,[500,-1,3,4]],
 [alveolarVentilationValues,[500,0,150]],[alveolarVentilationValues,[NaN,12,150]],
 [diffusionModelValues,[1,NaN,1]],[diffusionModelValues,[1,1,Infinity]],
 [alveolarGasValues,[47,.21,40,.8]],[alveolarGasValues,[760,1.1,40,.8]],[alveolarGasValues,[760,.21,40,0]]
])assert.throws(()=>fn(...args),RangeError);
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 assert.ok(airwayResistanceStation(6,'interactive',L,lang).includes('0–16 × R₀'));
 assert.ok(lungCapacityStation(7,'interactive',L,lang).includes('data-rv-frac'));
 assert.ok(alveolarVentilationStation(8,'interactive',L,lang).includes('data-vent-note'));
 assert.ok(diffusionStation(9,'interactive',L,lang).includes('0–8 × J₀'));
 assert.ok(alveolarGasStation(10,'interactive',L,lang).includes('data-pao-full'));
}
const homepage=readFileSync('public/app.js','utf8');
for(const label of ['Восстановленная версия 21.12.2026','Restored edition 21 Dec 2026','21.12.2026 қалпына келтірілген нұсқасы'])assert.ok(homepage.includes(label));
const css=readFileSync('public/ventilation-station.css','utf8');
for(const attr of ['resistance','vc','rv','flux'])assert.ok(css.includes('[data-'+attr+'-bar]'));
console.log('R4: 40 original tasks, 40 original calculations preserved, at most 641 model items after R4, five lab models and trilingual checkpoint verified.');
