import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {coreAssessmentBank} from './public/course-assessment-core.js';
import {courseQuestions} from './public/course-assessment-bank.js';
import {caseBasedItems} from './public/exam-cases-v91.js';
import {theoryQuestionsR66} from './public/theory-question-bank-r66.js';
import {scanBloodGases,bloodGasTriplets} from './scripts/audit-blood-gas-triplets-r79.mjs';
// A translated answer must retain the actual physiological measurement.
for(const bank of [coreAssessmentBank[24],courseQuestions(24,'tests')]){
 const q=bank.find(q=>q.q[1]==='Which measurement helps assess air trapping?');assert.ok(q);
 assert.deepEqual(q.options[q.answer],['RV/TLC','RV/TLC','RV/TLC']);
 for(const explanation of q.explain)assert.ok(explanation.includes('ULN')&&explanation.includes('DLCO'));
}
const abg=scanBloodGases();assert.ok(abg.checked>=72);assert.deepEqual(abg.candidates,[]);
// Check the detector against a known wrong example; it must not merely count labels.
const wrong=bloodGasTriplets(JSON.stringify('pH=7.25; HCO₃⁻=12 mmol/L; PaCO₂=40 mmHg'));assert.equal(wrong.length,1);assert.ok(Math.abs(wrong[0].delta)>.1);
for(const [file,pco2,hco3,expectedPH]of[
 ['exam-cases-v91.js',26,12,7.29],['deep-clinical-lessons.js',26,12,7.29],['academic-v56.js',26,12,7.29],
 ['lecture-chemoreceptor-cases.js',29,14,7.31],['academic-v67.js',40,12,7.10],['academic-v58.js',24,12,7.32]]){
 const rows=abg.rows.filter(r=>r.file===file&&r.pco2===pco2&&r.hco3===hco3);assert.equal(rows.length,3,file);
 for(const r of rows){assert.equal(r.ph,expectedPH);assert.ok(Math.abs(r.ph-r.calculated)<.005);}
}
// Winter compensation depends on bicarbonate and PCO2; correcting pH must not alter its key.
const winter=caseBasedItems.find(q=>q.module===16);for(let L=0;L<3;L++)assert.ok(winter.q[L].includes(L===1?'7.29':'7,29'));
assert.equal(winter.answer,0);
const label=theoryQuestionsR66[9].find(q=>q.id==='R66-9-3');assert.ok(label.explain[1].includes('law of diffusion'));assert.ok(label.explain[2].includes('диффузия заңы'));
const source=readFileSync('public/module-nineteen.js','utf8');assert.ok(source.includes('Carotid bodies sense the fall in PaO₂'));
console.log(`R7.9: RV/TLC identity on RU/EN/KZ, six corrected trilingual gas scenarios, ${abg.checked} literal gas triplets and retained Winter key passed.`);
