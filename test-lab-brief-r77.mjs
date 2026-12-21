import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {labBriefs,labBrief} from './public/lab-brief-r77.js';
import {evidenceR66} from './public/theory-evidence-r66.js';
import {sectionLectureParts} from './public/lecturer-section-guides-r610.js';
import {lecturerAvatarCard} from './public/lecturer-avatar-r67.js';
import {modules,sections} from './public/content.js';
assert.equal(labBriefs.length,25);
for(const m of modules)for(let L=0;L<3;L++){
 const lang=['RU','EN','KZ'][L],b=labBriefs[m.id-1],h=labBrief(m.id,L,lang);
 for(const key of ['mechanism','experiment','answer'])assert.ok(b[key][L].length>=35,m.id+'/'+L+'/'+key);
 assert.ok(b.refs.length>=2);for(const key of b.refs)assert.ok(h.includes(evidenceR66[key].url),key);
 assert.ok(h.includes('data-lab-brief="'+m.id+'"')&&h.includes('data-lab-brief-speak')&&h.includes('<details class="lab-brief-check">')&&h.includes('lab-brief-rubric'));
 for(const target of ['theory','media'])assert.ok(h.includes('/modules/'+m.id+'/'+target+'?lang='+lang));
 const parts=sectionLectureParts(m.id,L,'interactive'),flat=parts.join(' ');
 assert.ok(flat.includes(b.mechanism[L]),m.id+'/'+lang+' guide theory mismatch');assert.ok(flat.includes(b.experiment[L]),m.id+'/'+lang+' guide experiment mismatch');assert.ok(!flat.includes(b.answer[L]),'prediction answer revealed by pre-lab narration');
 for(const [section] of sections){
  const a=lecturerAvatarCard(m.id,L,lang,section);assert.ok(a.includes('data-guidance-motion-toggle')&&a.includes('lecturer-guidance-face')&&a.includes('data-avatar-play'));assert.ok(a.includes('data-lecturer-avatar="'+m.id+'"'));
 }
}
assert.ok(existsSync('public/assets/lecturer/kharissova-mimic-r68.webp'));
const css=readFileSync('public/style.css','utf8');
assert.ok(css.includes('[data-avatar-state=reading][data-guidance-motion=on] .lecturer-guidance-face{animation:lecturer-mimic-r68'));
assert.ok(css.includes('prefers-reduced-motion:reduce'));
const speech=readFileSync('public/course-speech.js','utf8');assert.ok(speech.includes("if(!play.disabled)play.click()"));assert.ok(speech.includes('current.onstart=')&&speech.includes('startTimer=setTimeout(fail,12000)'));
console.log('R7.7: 75 concise pre-lab guides with source links and prediction feedback, 1275 speech/motion panels, accessible animation and localized lab narration.');
