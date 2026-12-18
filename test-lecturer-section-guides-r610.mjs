import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {modules,sections} from './public/content.js';
import {academicTopicText} from './public/academic-master-chapters.js';
import {practiceWorkshops} from './public/practice-workshops.js';
import {courseQuestions} from './public/course-assessment-bank.js';
import {lecturerAvatarCard,lecturerVideoPortrait,lectureParts} from './public/lecturer-avatar-r67.js';
import {sectionLectureParts,lecturerReflexChoices,reflexLectureParts} from './public/lecturer-section-guides-r610.js';
const unique=new Set();
let routes=0;
for(let L=0;L<3;L++)for(const m of modules)for(const [section,...titles] of sections){
 const parts=sectionLectureParts(m.id,L,section),joined=parts.join(' '),lang=['RU','EN','KZ'][L];
 assert.ok(parts.length>=3, m.id+'/'+section+'/'+lang);
 assert.ok(joined.includes(m.title[L])&&joined.includes(titles[L]),'route-specific header');
 assert.ok(!unique.has(lang+'|'+joined),'duplicate guide');unique.add(lang+'|'+joined);
 const html=lecturerAvatarCard(m.id,L,lang,section);
 for(const x of ['data-avatar-section="'+section+'"','data-avatar-portrait="video"','data-avatar-play','data-avatar-caption','data-lecturer-video','controls playsinline muted preload="none"','lecturer-transcript',lecturerVideoPortrait])assert.ok(html.includes(x),x);
 assert.ok(!html.includes('autoplay'));
 if(section==='theory')for(const p of lectureParts(m.id,L))assert.ok(joined.includes(p),'prior theory retained');
 if(['pretest','tests','cases','virtual-patient'].includes(section)){
  assert.ok(!joined.includes(academicTopicText(m.id,L)),'assessment must not disclose the theory summary');
  if(section==='cases'){const q=courseQuestions(m.id,'cases')[0];assert.ok(!joined.includes(q.explain[L]),'case answer leaked');}
 }
 if(section==='practice'&&practiceWorkshops[m.id]){
  assert.ok(joined.includes(practiceWorkshops[m.id].problem[L]),'specific practice task missing');
  assert.ok(!joined.includes(practiceWorkshops[m.id].solution[L]),'solution leaked');
 }
 if(section==='questions'&&practiceWorkshops[m.id])assert.ok(!joined.includes(practiceWorkshops[m.id].answer[L]),'discussion answer leaked');
 if(section!=='theory'){assert.ok(html.includes('/modules/'+m.id+'/references?lang='+lang));assert.ok(html.includes('/modules/'+m.id+'/media?lang='+lang));}
 routes++;
}
assert.equal(routes,1275);assert.equal(unique.size,1275);
assert.ok(existsSync('public'+lecturerVideoPortrait));
assert.ok(readFileSync('public/app.js','utf8').includes("section?lecturerAvatarCard(mid,L,lang,section):''"));
console.log('R6.10: all 1275 localized module-section guides, 1275 unique scripts, actual avatar poster, course-specific exercises, no advance answers, valid navigation, no autoplay.');

assert.equal(lecturerReflexChoices.length,5);
for(let L=0;L<3;L++)for(const choice of lecturerReflexChoices){
 const parts=reflexLectureParts(choice.id,L);
 assert.ok(parts.length>=7);
 assert.ok(parts[0].includes(choice.title[L]));
 for(const section of ['theory','media']){
  const page=lecturerAvatarCard(18,L,['RU','EN','KZ'][L],section);
  assert.ok(page.includes('data-avatar-reflex')&&page.includes('value="'+choice.id+'"')&&page.includes('#scientifically-reviewed-reflex-figures'));
 }
}
assert.ok(!lecturerAvatarCard(18,0,'RU','tests').includes('data-avatar-reflex'));
console.log('R6.10: 5 reflexes × 3 languages, selectable in theory and media without revealing answers in assessment.');
