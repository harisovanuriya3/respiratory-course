import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {lecturerWelcome,lecturerVideoAssets,initLecturerVideos,stopLecturerVideos} from './public/lecturer-video-r69.js';
import {lecturerAvatarCard,lectureParts} from './public/lecturer-avatar-r67.js';
for(const asset of Object.values(lecturerVideoAssets)){
 assert.ok(statSync('public'+asset.src).size>80000);
 assert.ok(statSync('public'+asset.src).size<600000);
 assert.ok(statSync('public'+asset.poster).size>1000);
 assert.equal(readFileSync('public'+asset.src).subarray(4,8).toString(),'ftyp');
}
for(let L=0;L<3;L++){
 const welcome=lecturerWelcome(L);
 assert.ok(welcome.includes(lecturerVideoAssets.full.src));
 assert.ok(welcome.includes('controls playsinline muted preload="none"'));
 assert.ok(!welcome.includes('autoplay'));
 for(let m=1;m<=25;m++){
  const html=lecturerAvatarCard(m,L,['RU','EN','KZ'][L]);
  assert.ok(html.includes(lecturerVideoAssets.theory.src));
  assert.ok(html.includes('controls playsinline muted preload="none"'));
  assert.ok(html.includes('data-avatar-play'));
  assert.ok(!html.includes('autoplay'));
  assert.ok(lectureParts(m,L).length>0);
 }
}
function mockVideo(){
 const listeners={},parentListeners={},parent={open:true,addEventListener:(n,cb)=>parentListeners[n]=cb};
 return {dataset:{},paused:true,addEventListener:(n,cb)=>listeners[n]=cb,closest:()=>parent,pause(){this.paused=true},listeners,parent,parentListeners};
}
const a=mockVideo(),b=mockVideo(),root={querySelectorAll:()=>[a,b]};let stops=0;
initLecturerVideos(root,()=>stops++);
a.paused=false;b.paused=false;a.listeners.play();assert.ok(b.paused);assert.equal(stops,1);assert.ok(!a.paused);
a.parent.open=false;a.parentListeners.toggle();assert.ok(a.paused);
a.paused=false;b.paused=false;stopLecturerVideos(root);assert.ok(a.paused&&b.paused);
const css=readFileSync('public/style.css','utf8');
assert.ok(css.includes('.lecturer-video--theory video{max-width:130px;max-height:174px}'));
console.log('R6.9: 75 theory localizations + 3 cover localizations, video assets, no autoplay, independent controls, pause on close and mobile sizing.');
