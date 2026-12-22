import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {lecturerAvatarCard} from './public/lecturer-avatar-r67.js';
const hashes={ru:'2ffdc19a999eec6c2d74999123f06d0a6de3085d687804558fe583b7afd3966f',en:'994c5d5628977127959bc1497aa57cd6193040c24486518b13a76f1cf4e3f9b8',kz:'e0a396c79da19294a4c5b536879408f4f7b2696884c57d532ca52982417d0024'};
for(let L=0;L<3;L++){
 const code=['ru','en','kz'][L],lang=code.toUpperCase();
 const base='/assets/lecturer/sneeze-',video=base+'lipsync-'+code+'-r714.mp4',audio=base+'approved-'+code+'-r714.mp3';
 assert.ok(statSync('public'+video).size>10000);
 assert.equal(createHash('sha256').update(readFileSync('public'+base+'approved-'+code+'-r611.mp3')).digest('hex'),hashes[code]);
 for(const section of ['theory','media']){
  const html=lecturerAvatarCard(18,L,lang,section);
  assert.ok(html.includes(video)&&html.includes(audio));
  assert.ok(html.includes('data-lipsync-sneeze controls playsinline preload="none"'));
  assert.ok(!html.match(/<video[^>]+(?:data-lipsync-sneeze)[^>]+(?:autoplay|muted)/));
  assert.equal((html.match(/data-lipsync-sneeze/g)||[]).length,1);
 }
 assert.ok(!lecturerAvatarCard(18,L,lang,'tests').includes(video));
 assert.ok(!lecturerAvatarCard(17,L,lang,'theory').includes(video));
}
assert.ok(readFileSync('public/lecturer-video-r69.js','utf8').includes('[data-lecturer-video],[data-lecturer-audio]'));
assert.ok(readFileSync('public/style.css','utf8').includes('max-height:250px'));
console.log('R7.2: six localized pilot placements, original recordings unchanged (SHA-256); normalized derivative selected, manual sound-enabled playback, original section guides retained.');
