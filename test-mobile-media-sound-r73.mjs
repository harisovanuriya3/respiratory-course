import assert from 'node:assert/strict';
import {lecturerVideo,lecturerWelcome,initLecturerVideos} from './public/lecturer-video-r69.js';
import {lecturerAvatarCard,recordedSneezePreview} from './public/lecturer-avatar-r67.js';
import {modules,sections} from './public/content.js';
for(let L=0;L<3;L++){
 for(const html of [lectureVideo(L),recordedSneezePreview(L)]){
  assert.ok(html.includes('data-lecturer-sound-play'));
  assert.ok(html.includes('data-lecturer-media-direct'));
  assert.ok(!/<video[^>]*\bmuted\b/.test(html));
  assert.ok(!/<video[^>]*\bautoplay\b/.test(html));
 }
 const welcome=lecturerWelcome(L);assert.ok(welcome.includes('author-neutral-welcome-'+[2,3,1][L]+'-r716.mp4'));assert.ok(welcome.includes('controls playsinline'));
 for(const m of modules)for(const [section] of sections){
  const html=lecturerAvatarCard(m.id,L,['RU','EN','KZ'][L],section);
  assert.ok(!/<video[^>]*\bmuted\b/.test(html));
  assert.ok(html.includes('data-lecturer-sound-play'));
 }
}
function lectureVideo(L){return lecturerVideo(L,'theory')}
const events={},click={},status={dataset:{loading:'Loading',playing:'Playing',error:'Error'},textContent:''},button={addEventListener:(n,f)=>click[n]=f},direct={href:''};
const wrap={querySelector:s=>({'[data-lecturer-sound-play]':button,'[data-lecturer-media-direct]':direct,'[data-lecturer-sound-status]':status}[s])};
const media={dataset:{},muted:true,defaultMuted:true,volume:0,paused:true,closest:s=>s==='[data-lecturer-sound-wrap]'?wrap:null,addEventListener:(n,f)=>events[n]=f,play(){assert.equal(this.muted,false);assert.equal(this.defaultMuted,false);assert.equal(this.volume,1);this.paused=false;return Promise.resolve();},pause(){this.paused=true;}};
initLecturerVideos({querySelectorAll:()=>[media]},()=>{});
click.click();assert.equal(media.paused,false);assert.equal(status.textContent,'Loading');events.playing();assert.equal(status.textContent,'Playing');events.pause();assert.equal(status.textContent,'');events.error();assert.equal(status.textContent,'Error');
console.log('R7.3: all localized cards, unmuted media, gesture-bound play, direct media fallback, and accessible status verified.');
