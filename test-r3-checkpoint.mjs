import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {r3Questions,evidence} from './public/r3-reviewed-questions.js';
import {courseQuestions,supplementalQuestions} from './public/course-assessment-bank.js';
import {courseAssessment} from './public/course-assessment.js';
import {complianceValues,complianceStation} from './public/compliance-station.js';
const all=Object.values(r3Questions).flatMap(m=>Object.values(m).flat());
assert.equal(all.length,34);assert.equal(new Set(all.map(x=>x.id)).size,34);
const modelCount=Array.from({length:5},(_,i)=>i+1).flatMap(m=>['tests','cases'].flatMap(mode=>courseQuestions(m,mode))).filter(q=>q.meta).length;
assert.equal(modelCount,81);
let displaced=0;
for(let mid=1;mid<=5;mid++)for(const mode of ['tests','cases']){
 const items=courseQuestions(mid,mode),more=supplementalQuestions(mid,mode),added=r3Questions[mid]?.[mode]||[];
 assert.equal(items.length,20);assert.equal(more.length,added.length);displaced+=more.length;
 for(const q of added){
  assert.ok(items.some(x=>x.id===q.id));assert.ok(Object.values(evidence).some(x=>x.url===q.reference.url));assert.equal(q.options.length,4);
  for(let L=0;L<3;L++){assert.equal(new Set(q.options.map(x=>x[L])).size,4);assert.ok(q.explain[L].length>30);}
 }
 assert.ok(more.every(q=>!items.some(x=>x.q[1]===q.q[1])));
 for(let L=0;L<3;L++){
  const html=courseAssessment(mid,mode,L);assert.ok(html.includes('data-mode="'+mode+'"'));
  assert.equal(html.includes('data-r3-supplemental'),more.length>0);
  if(more.length)assert.ok(html.includes('data-mode="supplemental-'+mode+'"'));
 }
}
assert.equal(displaced,34);
for(const q of courseQuestions(1,'cases').slice(18,19))assert.ok(q.explain[1].includes('27.2'));
assert.ok(Math.abs(0.03*60*10**(7.28-6.1)-27.2)<0.1);
for(const bad of [[NaN,1],[1,NaN],[Infinity,1],[1,Infinity],[.2,0],[-.1,2]])assert.throws(()=>complianceValues(...bad),RangeError);
assert.equal(complianceValues(.4,4).compliance,.1);
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 const html=complianceStation(5,'interactive',L,lang);
 assert.ok(html.includes('1/Crs = 1/Cᴸ + 1/Ccw'));assert.ok(html.includes('ΔPtp'));
 assert.ok(html.includes(['Относительный комплаенс','Relative compliance','Салыстырмалы комплаенс'][L]));
}
assert.ok(readFileSync('public/course-assessment.js','utf8').includes('item.reference.url'));
console.log('R3: 34 new source-linked tasks, 34 preserved in separate practice, 81 model-based learning items in modules 1–5, localized compliance and ABG arithmetic validated.');

const homepage=readFileSync('public/app.js','utf8');
for(const label of ['Восстановленная версия 21.12.2026','Restored edition 21 Dec 2026','21.12.2026 қалпына келтірілген нұсқасы'])assert.ok(homepage.includes(label));
assert.ok(!homepage.includes('Версия 2026.11.06'));
console.log('R3 cover label matches the public learning edition in all languages.');
