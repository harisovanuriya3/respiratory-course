import assert from 'node:assert/strict';
import {courseQuestions} from './public/course-assessment-bank.js';
import {expandedBank} from './public/exam-bank-v32.js';
import {allExamItems} from './public/exam-center.js';
import {assessmentOptionOrder,validAssessmentOrder,assessmentReadingLinks} from './public/course-assessment.js';
import {modelProblem} from './public/course-assessment-models.js';
import {readFileSync} from 'node:fs';
const r=n=>Math.round(n*100)/100;
const bank=Array.from({length:25},(_,i)=>['tests','cases','supplemental-tests','supplemental-cases'].flatMap(mode=>courseQuestions(i+1,mode).map(item=>({...item,mid:i+1,mode})))).flat();
const alt=bank.filter(q=>q.mid===21&&['ao2','io2'].includes(q.meta?.family));
assert.equal(alt.length,32);
for(const q of [...alt,...Array.from({length:100},(_,i)=>modelProblem(21,i,'exam'))]){
 const {family,params:p,paramsB:b,result,resultB}=q.meta;
 for(const [v,actual] of [[p,result],[b,resultB]]){
  assert.ok(v.PB>=400&&v.PB<760,'Invalid altitude scenario '+v.PB);
  const independently=v['FiO₂']*(v.PB-(family==='io2'?v['PH₂O']:47))-(family==='ao2'?v['PaCO₂']/v.R:0);
  assert.ok(independently>0); assert.ok(Math.abs(actual-independently)<1e-8);
 }
 if(q.meta.type==='experimental-design')assert.match(q.options[q.answer][1],/mmHg$/);
}
const cao=expandedBank.filter(q=>q.family==='cao2');
for(const item of cao){
 for(const L of [0,1,2]){assert.ok(item.q[L].includes('SaO₂/100'));assert.ok(item.explain[L].includes('SaO₂/100'));}
 const p=item.q[1]; const val=k=>Number(p.match(new RegExp(k+'=([\\d.]+)'))[1]);
 const expected=r(1.34*val('Hb')*val('SaO₂')/100+.0031*val('PaO₂'));
 assert.equal(parseFloat(item.options[item.answer][1]),expected);
}
const main=bank.filter(q=>['tests','cases'].includes(q.mode));
assert.equal(main.length,1000);
for(const item of main)for(const L of [0,1,2]){
 const html=assessmentReadingLinks(item,item.mid,L);
 assert.match(html,/https:\/\//); if(item.reference)assert.ok(html.includes(item.reference.url));
 else assert.match(html,/assessment-topic-reading/);
}
assert.ok(validAssessmentOrder(assessmentOptionOrder(()=>0)));
assert.ok(validAssessmentOrder(assessmentOptionOrder(()=>0.999)));
assert.notDeepEqual(assessmentOptionOrder(()=>0),assessmentOptionOrder(()=>0.999));
for(const a of [[0,0,1,2],[0,1,2,4],[0,1,2],null])assert.ok(!validAssessmentOrder(a));
const src=readFileSync('public/course-assessment.js','utf8');
assert.match(src,/state\.orders\[state\.index\]/);assert.match(src,/state\.orders\.every\(validAssessmentOrder\)/);
assert.match(src,/orders:items\.map\(\(\)=>assessmentOptionOrder\(\)\)/);
assert.ok(allExamItems.length>=500);
console.log('R7.6: '+alt.length+' course + 100 independent altitude scenarios; '+cao.length+' SaO2 percentage exam formulas/keys; '+main.length+' items × 3 source panels; per-attempt answer variation with stable answer indices.');
