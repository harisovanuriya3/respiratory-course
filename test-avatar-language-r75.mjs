import assert from 'node:assert/strict';
import {statSync} from 'node:fs';
import {lecturerWelcome,lecturerLanguageSample,lecturerOriginalDemo} from './public/lecturer-video-r69.js';
import {lecturerAvatarCard} from './public/lecturer-avatar-r67.js';
import {modules,sections} from './public/content.js';
for(let L=0;L<3;L++){
 const code=['ru','en','kz'][L],lang=code.toUpperCase(),src='/assets/lecturer/sneeze-lipsync-'+code+'-r714.mp4';
 const home=lecturerWelcome(L),sample=lecturerLanguageSample(L);
 assert.ok(home.includes("data-author-intro-video"));
 assert.ok(home.includes("author-neutral-welcome-"+[2,3,1][L]+"-r712.mp4"));
 assert.ok(!home.includes("speechSynthesis"));
 assert.ok(!home.includes('data-lecturer-language-sample='));
 assert.ok(sample.includes('data-lecturer-language-sample="'+code+'"')&&sample.includes(src));
 assert.ok(sample.includes('/assets/lecturer/sneeze-approved-'+code+'-r714.mp3'));
 assert.ok(statSync('public'+src).size>10000);
 for(const other of ['ru','en','kz'].filter(x=>x!==code))assert.ok(!sample.includes('sneeze-lipsync-'+other));
 assert.ok(lecturerOriginalDemo(L).includes('<details class="lecturer-original-demo"><summary>'));
 for(const m of modules)for(const [section] of sections){
  const html=lecturerAvatarCard(m.id,L,lang,section),pilot=m.id===18&&['theory','media'].includes(section);
  assert.ok(html.includes('<details class="lecturer-original-demo"><summary>'));
  assert.equal(html.includes(src),pilot);
  if(!pilot)assert.ok(html.includes('class="lecturer-language-link" href="/modules/18/theory?lang='+lang+'"'));
 }
}
console.log('R7.5: home pilot respects locale, original Russian clip always collapsed and labelled, 1275 section localizations preserve topic-specific placement.');
