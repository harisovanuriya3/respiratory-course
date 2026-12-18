import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {matchingSpeechVoices,chooseSpeechVoice} from './public/course-speech.js';
import {lecturerAvatarCard} from './public/lecturer-avatar-r67.js';
const voices=[
 {lang:'ru-RU',name:'Russian default',voiceURI:'ru',default:true},
 {lang:'en-US',name:'English default',voiceURI:'en'},
 {lang:'kk-KZ',name:'Local Kazakh voice',voiceURI:'local'},
 {lang:'kk_KZ',name:'Microsoft Daulet Neural',voiceURI:'daulet'},
 {lang:'kk-KZ',name:'Microsoft Aigul Natural',voiceURI:'aigul'},
 {lang:'kk-XX',name:'Another Kazakh voice',voiceURI:'other'},
];
assert.deepEqual(matchingSpeechVoices(voices,2).map(v=>v.voiceURI),['aigul','daulet','local','other']);
assert.equal(chooseSpeechVoice(voices,2)?.voiceURI,'aigul');
assert.equal(chooseSpeechVoice(voices,2,'daulet')?.voiceURI,'daulet');
assert.equal(chooseSpeechVoice(voices,2,'ru')?.voiceURI,'aigul');
assert.equal(chooseSpeechVoice(voices.slice(0,2),2),null);
assert.equal(chooseSpeechVoice(voices.filter(v=>v.voiceURI!=='aigul'),2)?.voiceURI,'daulet');
assert.equal(chooseSpeechVoice(voices,0)?.voiceURI,'ru');
assert.equal(chooseSpeechVoice(voices,1)?.voiceURI,'en');
for(let L=0;L<3;L++){
 const code=['ru','en','kz'][L],lang=code.toUpperCase();
 const path='/assets/lecturer/sneeze-approved-'+code+'-r611.mp3';
 assert.ok(statSync('public'+path).size>100000);
 for(const section of ['theory','media']){
  const html=lecturerAvatarCard(18,L,lang,section);
  assert.ok(html.includes(path)&&html.includes('data-lecturer-audio controls preload="none"'));
  assert.ok(html.includes('lecturer-recorded-sneeze'));
 }
 assert.ok(!lecturerAvatarCard(18,L,lang,'tests').includes(path));
 assert.ok(!lecturerAvatarCard(17,L,lang,'theory').includes(path));
}
const js=readFileSync('public/course-speech.js','utf8');
assert.ok(js.includes('if(L===2&&!chosen)')&&js.includes("'voiceschanged'")&&js.includes('data-speech-test-voice')&&js.includes('localStorage.setItem(voiceStorage,preference)'));
console.log('R6.11: Kazakh-only matching; Aigul/Daulet priority, persisted voice preference, strict missing-voice behavior, test control, and three approved assets restricted to module 18 theory/media.');
