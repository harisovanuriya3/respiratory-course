import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {lecturerAvatarCard} from './public/lecturer-avatar-r67.js';
import {modules,sections} from './public/content.js';
import {chooseSpeechVoice,speechVoiceQuality,speechPitch,speechVoiceStorage} from './public/course-speech.js';
for(const m of modules)for(const [s] of sections)for(let L=0;L<3;L++){
 const html=lecturerAvatarCard(m.id,L,['RU','EN','KZ'][L],s);
 assert.ok(html.includes('data-guidance-motion-video data-src="/assets/lecturer/author-motion-r716.mp4" playsinline loop preload="none"'));
}
assert.ok(statSync('public/assets/lecturer/author-motion-r716.mp4').size<110000);
const samples=[{name:'eSpeak Russian',lang:'ru-RU',voiceURI:'robot'},{name:'Microsoft Svetlana Online (Natural)',lang:'ru-RU',voiceURI:'svetlana'},{name:'Microsoft Dmitry Online (Natural)',lang:'ru-RU',voiceURI:'dmitry'},{name:'Microsoft Jenny Online (Natural)',lang:'en-US',voiceURI:'jenny'},{name:'Apple Compact English',lang:'en-US',voiceURI:'compact'},{name:'Microsoft Aigul Online (Natural)',lang:'kk-KZ',voiceURI:'aigul'},{name:'Daulet',lang:'kk-KZ',voiceURI:'daulet'}];
for(const [L,expected] of ['svetlana','jenny','aigul'].entries())assert.equal(chooseSpeechVoice(samples,L).voiceURI,expected);
assert.equal(chooseSpeechVoice(samples,0,'',1).voiceURI,'dmitry');
assert.equal(chooseSpeechVoice(samples,2,'',1).voiceURI,'aigul');
assert.equal(speechVoiceQuality(samples[0]),'basic');
assert.equal(speechPitch(samples[0]),.96);
assert.equal(speechPitch(samples[1]),1);
assert.equal(speechVoiceStorage('KZ'),'respiratory-voice-preference-r716:KZ');
const js=readFileSync('public/lecturer-avatar-r67.js','utf8');
assert.ok(js.includes("root.dataset.avatarState==='reading'")&&js.includes('motionVideo.pause()')&&js.includes('motionVideo.play()'));
console.log('R7.16: 1275 section guidance cards use deferred silent motion; strict language matching and improved voice preference checked.');
