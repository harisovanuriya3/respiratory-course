import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {lecturerVideo,lecturerVideoAssets,lecturerVideoVariants,lecturerWelcome,initLecturerVideos} from './public/lecturer-video-r69.js';
import {lecturerAvatarCard,lecturerVideoPortrait} from './public/lecturer-avatar-r67.js';
import {modules,sections} from './public/content.js';
for(const key of ['neutral','green','checker']){
 const asset=lecturerVideoVariants[key];
 assert.ok(statSync('public'+asset.src).size>80000);
 assert.equal(readFileSync('public'+asset.src).subarray(4,8).toString(),'ftyp');
 assert.ok(statSync('public'+asset.poster).size>1000);
}
assert.ok(statSync('public'+lecturerVideoPortrait).size>1000);
for(let L=0;L<3;L++){
 const lang=['RU','EN','KZ'][L];
 for(const kind of ['full','theory']){
  const html=lecturerVideo(L,kind);
  assert.ok(html.includes(lecturerVideoAssets[kind].src));
  for(const id of ['neutral','green','checker'])assert.ok(html.includes('value="'+id+'"'));
  assert.ok(html.includes('controls playsinline preload="none"'));
  assert.ok(!html.includes('autoplay'));
 }
 const welcome=lecturerWelcome(L);
 assert.ok(welcome.includes('kharissova-full-photo-neutral-r712.webp'));
 assert.ok(welcome.includes('kharissova-expressions-open-eyes-r714.webp')); assert.ok(!welcome.includes('kharissova-expressions-r71.webp'));
 for(const m of modules)for(const [section] of sections){
  const html=lecturerAvatarCard(m.id,L,lang,section);
  assert.ok(html.includes('data-lecturer-video-select'));
  assert.ok(html.includes(lecturerVideoVariants.neutral.src));
 }
}
const events={},videoEvents={},select={value:'checker',addEventListener:(k,fn)=>events[k]=fn};
const wrap={querySelector:()=>select},parent={open:true,addEventListener(){}};
const mock={dataset:{},paused:false,poster:'',src:'',loads:0,load(){this.loads++},pause(){this.paused=true},closest:s=>s==='[data-lecturer-video-wrap]'?wrap:parent,addEventListener:(k,fn)=>videoEvents[k]=fn};
initLecturerVideos({querySelectorAll:()=>[mock]},()=>{});
events.change();
assert.equal(mock.src,lecturerVideoVariants.checker.src);
assert.equal(mock.poster,lecturerVideoVariants.checker.poster);
assert.equal(mock.loads,1);
assert.equal(mock.paused,true);
console.log('R7.1: 3 new video variants, 2 gallery photos, 1275 localized cards, safe default and switching without autoplay.');
