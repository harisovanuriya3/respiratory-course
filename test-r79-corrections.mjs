import assert from 'node:assert/strict';
import {modules} from './public/content.js';
import {courseQuestions} from './public/course-assessment-bank.js';
import {allExamItems,examQuestionCount,examCenter} from './public/exam-center.js';
import {assessmentReadingLinks,courseAssessment} from './public/course-assessment.js';
import {moduleTwentyFive} from './public/module-twenty-five.js';
import {dlcoResistanceStation} from './public/dlco-resistance-r78.js';
import {transferLab} from './public/transfer-labs.js';
const data=modules.flatMap(m=>['tests','cases','supplemental-tests','supplemental-cases'].flatMap(mode=>courseQuestions(m.id,mode).map((q,i)=>({...q,mid:m.id,mode,index:i+1}))));
const main=data.filter(q=>['tests','cases'].includes(q.mode));
assert.equal(main.length,1000);assert.equal(data.length,1144);assert.equal(allExamItems.length,515);
const num=s=>[...s.matchAll(/[−-]?\d+(?:[.,]\d+)?/g)].map(m=>Number(m[0].replace('−','-').replace(',','.')));
for(const q of data.filter(q=>q.meta)){
 assert.deepEqual(num(q.q[0]),num(q.q[1]),q.mid+'/'+q.mode+'/'+q.index);
 assert.deepEqual(num(q.q[0]),num(q.q[2]),q.mid+'/'+q.mode+'/'+q.index);
 if(q.meta.family==='dead')for(let L=0;L<3;L++){assert.ok(q.q[L].includes('VAb='+q.meta.params['alveolar ventilated volume per breath']));assert.ok(!q.q[L].includes('→'));}
 for(let L=0;L<3;L++)assert.match(assessmentReadingLinks(q,q.mid,L),/calculation principle|принципу расчётной|Есептеу қағидасы/);
}
assert.equal(main.filter(q=>q.meta).length,577);assert.equal(main.filter(q=>q.mode==='cases'&&q.meta).length,364);
for(let m=21;m<=25;m++){const q=courseQuestions(m,'cases');assert.equal(q.filter(x=>x.id?.startsWith('R79-')).length,2);assert.ok(q.slice(0,2).every(x=>x.reference?.url));assert.equal(courseQuestions(m,'supplemental-cases').length,3);}
const q=courseQuestions(24,'tests')[3];assert.deepEqual(q.options[q.answer],['RV/TLC','RV/TLC','RV/TLC']);for(const x of q.explain)assert.ok(x.includes('RV/TLC'));
for(const [m,i] of [[3,11],[7,2],[21,6],[25,4]])assert.ok(!/нельзя|не измеряет|\bNOT\b|cannot/.test(courseQuestions(m,'tests')[i-1].q.join(' ')));
for(const q of [...data,...allExamItems])for(const s of [q.q[2],q.explain[2],...q.options.map(o=>o[2])])assert.ok(!s.includes('мм рт. ст.')&&!s.includes('событий/час'));
for(let L=0;L<3;L++){assert.ok(examCenter(L).includes('id="exam-quick"'));assert.ok(courseAssessment(21,'cases',L).includes('/modules/21/virtual-patient?lang='));assert.ok(moduleTwentyFive('interactive',L).includes('SaO₂'));assert.ok(dlcoResistanceStation(L).includes('DLCO ·'));assert.ok(transferLab(11,L).includes('KCO'));}
assert.equal(examQuestionCount('all','practice',true),25);assert.equal(examQuestionCount('1','practice',true),10);assert.equal(examQuestionCount('all','formal',true),50);assert.equal(examQuestionCount('1','formal',true),20);assert.equal(examQuestionCount('1','practice',false),20);
console.log('R7.9: all localized calculation prompts have identical numeric sequences; all 11 prior dead-space tasks unambiguous; RV/TLC corrected; 1,144 learning and 515 exam items retain count and local KZ pressure units; quick practice counts and reading panels verified.');
