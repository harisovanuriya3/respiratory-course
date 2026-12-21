import {sectionLectureParts} from './public/lecturer-section-guides-r610.js';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {academicTopicText} from './public/academic-master-chapters.js';
import {lectureParts,lecturerAvatarCard,lecturerPortrait,initLecturerAvatar} from './public/lecturer-avatar-r67.js';
const norm=s=>s.replace(/\s+/g,' ').trim();
assert.ok(existsSync('public'+lecturerPortrait));
assert.ok(readFileSync('public'+lecturerPortrait).length<150000);
for(let m=1;m<=25;m++)for(let L=0;L<3;L++){
 const lang=['RU','EN','KZ'][L],parts=lectureParts(m,L);
 assert.ok(parts.length>=2&&parts.length<=12,'parts '+m+'/'+L);
 assert.equal(norm(parts.join(' ')),norm(academicTopicText(m,L)));
 const html=lecturerAvatarCard(m,L,lang);
 for(const value of [lecturerPortrait,'data-avatar-play','data-avatar-caption','data-avatar-progress','data-avatar-pause','data-avatar-stop','data-avatar-next','data-avatar-prev','data-avatar-rate','lecturer-transcript','module-theory-sources-'+m,'/modules/'+m+'/voice?lang='+lang])assert.ok(html.includes(value),value);
 assert.ok(!/[а-яё]{3}/i.test(parts.join(' '))||L!==1);
}
assert.equal(lecturerAvatarCard(26,0,'RU'),'');
assert.equal(lectureParts(0,0).length,0);
// Exercise real event wiring with a small fake view and synthesizer controller; no audio is claimed by this test.
const selectors=['play','pause','stop','prev','next','status','caption','progress','position','rate'];
const eventHandlers={},nodes=Object.fromEntries(selectors.map(x=>['[data-avatar-'+x+']',{value:x==='rate'?'1.2':0,disabled:false,textContent:''}]));
const root={dataset:{lang:'0',lecturerAvatar:'18'},open:true,querySelector:s=>nodes[s],querySelectorAll:()=>[],addEventListener:(name,fn)=>eventHandlers[name]=fn};
let spoken=[],current=null,cancels=0;
const ctrl={available:true,speak:(txt,local,hooks)=>{spoken.push(txt);current=hooks;assert.equal(hooks.rate,1.2);hooks.state('reading');},stop:()=>{cancels++;current?.state('stopped');},pause:()=>current?.state(root.dataset.avatarState==='paused'?'reading':'paused')};
initLecturerAvatar(root,ctrl);
const $=s=>nodes['[data-avatar-'+s+']'];
assert.equal($('caption').textContent,sectionLectureParts(18,0,'theory')[0]);assert.ok($('prev').disabled);
$('play').onclick();assert.equal(root.dataset.avatarState,'reading');assert.equal(spoken.length,1);assert.equal($('pause').disabled,false);
$('pause').onclick();assert.equal(root.dataset.avatarState,'paused');$('pause').onclick();assert.equal(root.dataset.avatarState,'reading');
let count=sectionLectureParts(18,0,'theory').length;for(let i=0;i<count;i++){const hook=current;hook.state('finished');hook.done();}
assert.equal(spoken.length,count);assert.equal(root.dataset.avatarState,'finished');assert.equal($('progress').value,count);
$('prev').onclick();$('play').onclick();const first=current;$('stop').onclick();assert.equal(root.dataset.avatarState,'idle');let n=spoken.length;first.done();assert.equal(spoken.length,n,'cancelled lecture must not resume');
$('play').onclick();root.open=false;eventHandlers.toggle();assert.equal(root.dataset.avatarState,'idle');assert.ok(cancels>=2);
const source=readFileSync('public/app.js','utf8');assert.ok(source.includes("section?lecturerAvatarCard(mid,L,lang,section):''"));assert.ok(source.includes('R7.10 · Открытая учебная версия'));
console.log('R6.7: 75 localized topic lectures; portrait file, full text, manual parts, event state, pause, stop, auto-advance and stale callbacks checked.');
