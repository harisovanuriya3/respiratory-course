import assert from 'node:assert/strict';
import {theoryQuestionsR66} from './public/theory-question-bank-r66.js';
import {evidenceR66,topicEvidenceR66,theoryEvidenceLinks} from './public/theory-evidence-r66.js';
import {courseQuestions,supplementalQuestions} from './public/course-assessment-bank.js';
import {enhancedTrainer,trainerPool,filterTrainerPool,selectTrainerItems,trainerScore} from './public/course-trainer-r66.js';
import {moduleReadingReferences} from './public/module-reading-references.js';
import {centralMediaLibrary} from './public/central-media-library.js';
const pool=trainerPool(0),newItems=pool.filter(x=>!x.original),legacy=pool.filter(x=>x.original);
assert.equal(newItems.length,75);
assert.equal(new Set(pool.map(q=>q.id)).size,pool.length);
assert.equal(Object.keys(topicEvidenceR66).length,25);
const norm=s=>s.normalize('NFKC').replace(/\s+/g,' ').trim();
for(let mid=1;mid<=25;mid++){
 const old=[...courseQuestions(mid,'tests'),...supplementalQuestions(mid,'tests')];
 const added=theoryQuestionsR66[mid];assert.equal(added.length,3);assert.deepEqual(added.map(x=>x.level),[1,2,3]);
 const saved=trainerPool(mid).filter(x=>x.original);
 assert.equal(saved.length,old.length);
 for(let i=0;i<old.length;i++){assert.deepEqual(saved[i].q,old[i].q);assert.deepEqual(saved[i].options,old[i].options);assert.equal(saved[i].answer,old[i].answer);assert.deepEqual(saved[i].explain,old[i].explain);if(old[i].meta)assert.deepEqual(saved[i].meta,old[i].meta);}
 for(let L=0;L<3;L++){
  const lang=['RU','EN','KZ'][L];const prior=new Set(old.map(x=>norm(x.q[L])));
  for(const q of added){assert.ok(q.q[L].length>=15);assert.ok(q.explain[L].length>=25);assert.equal(q.options.length,4);assert.equal(new Set(q.options.map(x=>norm(x[L]))).size,4);assert.ok(q.options.every(x=>x.length===3&&x[L].trim()));assert.ok(!prior.has(norm(q.q[L])),'Exact duplicate '+q.id+' language '+L);assert.ok(q.reference.url.startsWith('https://'));assert.ok(topicEvidenceR66[mid].some(key=>evidenceR66[key]===q.reference)||Object.values(evidenceR66).includes(q.reference));}
  const html=moduleReadingReferences(mid,'theory',L,lang);
  assert.ok(html.includes('/modules/'+mid+'/media?lang='+lang));assert.ok(html.includes('/media-library?lang='+lang+'#media-module-'+mid));assert.ok(html.includes('/modules/'+mid+'/interactive?lang='+lang));assert.ok(html.includes(evidenceR66[topicEvidenceR66[mid][0]].url));
  assert.ok(enhancedTrainer(mid,L).includes('data-r66-mode'));
 }
}
for(let L=0;L<3;L++){const html=centralMediaLibrary(L,['RU','EN','KZ'][L]);for(let mid=1;mid<=25;mid++)assert.ok(html.includes('id="media-module-'+mid+'"'));}
for(const type of ['theory','calculation'])for(const level of [1,2,3]){const filtered=filterTrainerPool(pool,{type,level});assert.ok(filtered.every(q=>q.category===type&&q.level===level));}
assert.equal(filterTrainerPool(pool,{mode:'written'}).length,75);
assert.equal(filterTrainerPool(pool,{mode:'written',level:2}).length,25);
const selected=selectTrainerItems(pool,15,'all',()=>.42);assert.equal(selected.length,15);assert.equal(selected.filter(x=>x.category==='theory').length,10);assert.equal(new Set(selected.map(x=>x.id)).size,15);
assert.deepEqual(trainerScore(selected,selected.map(q=>q.answer)),{correct:15,total:15,percent:100});
assert.deepEqual(trainerScore(selected,selected.map(q=>(q.answer+1)%4)),{correct:0,total:15,percent:0});
assert.ok(newItems.every(q=>!/[А-Яа-яЁёӘәҒғҚқҢңӨөҰұҮүҺһІі]{3}/.test(q.q[1]+q.explain[1]+q.options.map(o=>o[1]).join(' '))));
console.log('R6.6:',legacy.length,'previous items preserved;',newItems.length,'new theory items × 3 languages;',pool.length,'trainer bank; 25 module source/media routes, levels, mix, written and scores verified.');
