import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {alveolarGasValues,altitudeValues,sleepValues,sleepGraphPoint,divingValues,spirometryValues,expiratoryVolume,oxygenFailureValues,oxygenBarScale} from './public/final-block-values.js';
import {r7Questions,evidence} from './public/r7-reviewed-questions.js';
import {courseQuestions,supplementalQuestions} from './public/course-assessment-bank.js';
import {courseAssessment} from './public/course-assessment.js';
import {moduleTwentyOne} from './public/module-twenty-one.js';
import {moduleTwentyTwo} from './public/module-twenty-two.js';
import {moduleTwentyThree} from './public/module-twenty-three.js';
import {moduleTwentyFour} from './public/module-twenty-four.js';
import {moduleTwentyFive} from './public/module-twenty-five.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-8,`${a} != ${b}`);
// Special cases independent of the implementation: FiO2=1 or R=1 removes
// the inspiratory/expiratory volume correction and gives PAO2=PIO2-PaCO2.
near(alveolarGasValues(760,1,40,.8).pao2,673);
near(alveolarGasValues(760,.4,40,1).pao2,.4*713-40);
near(alveolarGasValues(560,.21,30,.8).pao2,71.805);
near(altitudeValues(760,.21,40).ph,6.1+Math.log10(20));
near(oxygenFailureValues(15,98,100,5,40,.21).cao,19.998);
near(oxygenFailureValues(15,98,100,5,40,.21).do2,999.9);
near(oxygenFailureValues(15,98,100,5,40,.21).aa,1.83);
near(sleepValues(4.3,200,60,5).ahi,12);
near(sleepValues(4.3,200,60,5).paco2*4.3,.863*200);
for(const co2 of [120,200,350])for(const va of [2,4.3,9]){
 const [x,y]=sleepGraphPoint(va,sleepValues(va,co2,0,6).paco2);
 assert.ok(x>=50&&x<=590&&y>=20&&y<=204);
}
for(const depth of [0,10,20,40])for(const v of [1,3,6]){
 const gas=divingValues(depth,.21,v);
 near(gas.vdepth*gas.pressure,v);near(gas.vascent,v);
}
near(divingValues(20,.21,3).vdepth,1);
// The graph must reproduce the entered FEV1 even when FEV1/FVC>0.95.
for(const ratio of [.1,.5625,.95,.98,1]){
 const fvc=5,fev=fvc*ratio;
 near(expiratoryVolume(0,fev,fvc),0);near(expiratoryVolume(1,fev,fvc),fev);
 assert.ok(expiratoryVolume(10,fev,fvc)<=fvc);
}
assert.equal(spirometryValues(2.4,3.2,4.5,2).valid,false);
assert.equal(spirometryValues(4.9,5,7,2).valid,true);
assert.equal(spirometryValues(4,3,6,2).valid,false);
for(const [cao,delivery] of [[20,1000],[27,2700],[45,6000]]){
 const s=oxygenBarScale(cao,delivery);
 near(s.contentWidth/390,cao/s.contentMax);
 assert.ok(s.contentWidth<=390&&s.deliveryWidth<=390);
 near(s.deliveryWidth/390,delivery/s.deliveryMax);
}
assert.ok(oxygenBarScale(27,2700).deliveryWidth>oxygenBarScale(20,1000).deliveryWidth);
for(const [f,args] of [[alveolarGasValues,[NaN,.21,40,.8]],[alveolarGasValues,[760,1.1,40,.8]],[sleepValues,[0,200,40,6]],[sleepValues,[4,200,1.5,6]],[divingValues,[-1,.21,3]],[spirometryValues,[Infinity,4,6,2]],[expiratoryVolume,[1,5,4]],[oxygenFailureValues,[15,98,100,NaN,40,.21]]])assert.throws(()=>f(...args),RangeError);
let modelCount=0,newCount=0,preserved=0;
for(let m=1;m<=25;m++)for(const mode of ['tests','cases']){
 const items=courseQuestions(m,mode);assert.equal(items.length,20);modelCount+=items.filter(q=>q.meta).length;
 if(m<21)continue;
 const extra=supplementalQuestions(m,mode);assert.equal(extra.length,mode==='cases'?3:1);assert.ok(extra[0].meta);preserved++;
 for(const q of r7Questions[m][mode]){
  assert.ok(items.some(x=>x.id===q.id));assert.ok(Object.values(evidence).some(x=>x.url===q.reference.url));newCount++;
  for(let L=0;L<3;L++)assert.ok(q.q[L].length>20&&q.explain[L].length>35&&new Set(q.options.map(o=>o[L])).size===4);
 }
 for(let L=0;L<3;L++)assert.ok(courseAssessment(m,mode,L).includes('data-mode="supplemental-'+mode+'"'));
}
assert.equal(modelCount,577);assert.equal(newCount,10);assert.equal(preserved,10);
for(let L=0;L<3;L++){
 for(const render of [moduleTwentyOne,moduleTwentyTwo,moduleTwentyThree,moduleTwentyFour,moduleTwentyFive])assert.ok(render('interactive',L).includes('<svg'));
 assert.ok(moduleTwentyThree('interactive',L).includes('V₀'));
 assert.ok(moduleTwentyFive('interactive',L).includes('data-scale-do'));
}
const app=readFileSync('public/app.js','utf8');
for(const label of ['R7.10 · Открытая учебная версия','R7.10 · Public learning edition','R7.10 · 21.12.2026'])assert.ok(app.includes(label));
console.log('R7: 10 source-linked tasks, 10 preserved; gas-equation limits, closed-gas conservation, FEV1 curve identity and graph domains verified.');
