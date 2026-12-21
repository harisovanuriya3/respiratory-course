import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {lecturerPhotoGallery,lecturerOfficePortraits,lecturerVideoVariants,lecturerVideo,initLecturerVideos} from './public/lecturer-video-r69.js';
import {lecturerAvatarCard} from './public/lecturer-avatar-r67.js';
import {modules,sections} from './public/content.js';
const rawHashes=['eda8427e3f8d602a5cd2ae3837bdb1698735e9f0b2b80693b8b14704a77ab885','347787da195add490917f5ec1e881945080af03d7849dcdb3fe85e0294347224','df5c1c4cdc91e8e5d3dc329d56099186204bb93e26793321811da22d320f0bba'];
assert.equal(lecturerOfficePortraits.length,3);
lecturerOfficePortraits.forEach((photo,i)=>assert.equal(createHash('sha256').update(readFileSync('public'+photo.src)).digest('hex'),rawHashes[i]));
for(let L=0;L<3;L++){
 const gallery=lecturerPhotoGallery(L);
 assert.equal((gallery.match(/<img /g)||[]).length,5);
 for(const photo of lecturerOfficePortraits)assert.ok(gallery.includes(photo.src)&&gallery.includes(photo.label[L]));
 for(const m of modules)for(const [section] of sections){
  const html=lecturerAvatarCard(m.id,L,['RU','EN','KZ'][L],section);
  for(const photo of lecturerOfficePortraits)assert.ok(html.includes('value="'+photo.id+'"')&&html.includes(photo.label[L]));
  assert.ok(html.includes('data-lecturer-original-audio')&&html.includes(lecturerVideoVariants.neutral.audio));
 }
 assert.ok(lecturerVideo(L).includes('value="originalNeutral"'));
}
for(const v of Object.values(lecturerVideoVariants)){assert.ok(statSync('public'+v.src).size>10000);assert.ok(statSync('public'+v.audio).size>10000);}
assert.ok(lecturerVideoVariants.neutral.src.includes('mobile-r74.mp4'));
assert.ok(lecturerVideoVariants.originalNeutral.src.includes('neutral-r71.mp4'));
const events={},audioLink={href:''},videoLink={href:''},select={value:'checker',addEventListener:(n,f)=>events[n]=f};
const audioWrap={querySelector:s=>s==='[data-lecturer-media-direct]'?audioLink:null};
const originalAudio={tagName:'AUDIO',dataset:{},paused:true,src:'',loads:0,pause(){this.paused=true},load(){this.loads++},closest:s=>s==='[data-lecturer-sound-wrap]'?audioWrap:null,addEventListener(){}};
const videoWrap={querySelector:s=>({'[data-lecturer-video-select]':select,'[data-lecturer-original-audio]':originalAudio,'[data-lecturer-media-direct]':videoLink}[s])};
const video={tagName:'VIDEO',dataset:{},paused:true,src:'',poster:'',pause(){this.paused=true},load(){},closest:s=>s==='[data-lecturer-video-wrap]'||s==='[data-lecturer-sound-wrap]'?videoWrap:null,addEventListener(){}};
initLecturerVideos({querySelectorAll:()=>[video,originalAudio]},()=>{});
events.change();
assert.equal(video.src,lecturerVideoVariants.checker.src);
assert.equal(originalAudio.src,lecturerVideoVariants.checker.audio);
assert.equal(audioLink.href,lecturerVideoVariants.checker.audio);
assert.equal(videoLink.href,lecturerVideoVariants.checker.src);
assert.equal(originalAudio.loads,1);
console.log('R7.4: three byte-identical source photos, five gallery images, portrait choices on all 1275 localized sections, original mobile audio and media fallback switching checked.');
