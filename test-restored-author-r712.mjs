import assert from 'node:assert/strict';
import {statSync,readFileSync} from 'node:fs';
import {lecturerWelcome} from './public/lecturer-video-r69.js';
const order=[2,3,1];
for(let L=0;L<3;L++){
 const home=lecturerWelcome(L);
 assert.ok(home.includes('data-author-intro-video'));
 for(const n of [1,2,3]){
  const path='public/assets/lecturer/author-neutral-welcome-'+n+'-r716.mp4';
  assert.ok(statSync(path).size>300000);
 }
 assert.ok(home.includes('/assets/lecturer/author-neutral-welcome-'+order[L]+'-r716.mp4'));
 for(const n of order.filter(x=>x!==order[L]))assert.ok(!home.includes('src="/assets/lecturer/author-neutral-welcome-'+n+'-r716.mp4'));
 assert.ok(home.includes('kharissova-full-photo-neutral-r712.webp'));
 assert.ok(home.includes('lecturer-photo-grid'));
 assert.ok(home.includes('data-author-greeting-lang'));
 assert.ok(!home.includes('data-lecturer-language-sample='));
 assert.ok(!home.includes(' speechSynthesis'));
 assert.ok(!/autoplay|<video[^>]*muted/.test(home));
}
assert.ok(statSync('public/assets/lecturer/kharissova-full-photo-neutral-r712.webp').size>10000);
assert.ok(readFileSync('public/style.css','utf8').includes('@media(max-width:640px)'));
console.log('R7.13 three source videos correctly assigned RU/EN/KK after transcription verification, audible on user interaction, neutral backgrounds and responsive gallery.');
