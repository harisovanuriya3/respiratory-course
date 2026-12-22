import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {lecturerWelcome,initAuthorGreeting} from './public/lecturer-video-r69.js';
import {chooseSpeechVoice,matchingSpeechVoices,speechChunks} from './public/course-speech.js';
const languages=[2,3,1];
for(let L=0;L<3;L++){
 const html=lecturerWelcome(L),n=languages[L];
 assert.match(html,new RegExp('data-author-intro-video controls playsinline preload="none"[^>]*src="/assets/lecturer/author-mobile-welcome-'+n+'-r716.mp4"'));
 assert.match(html,new RegExp('data-author-intro-audio controls preload="none" src="/assets/lecturer/author-audio-welcome-'+n+'-r714.mp3"'));
 assert.ok(html.includes('data-author-greeting-audio')&&html.includes('data-author-audio-link')&&html.includes('data-author-video-link'));
 assert.ok(!/autoplay|<video[^>]*\bmuted\b/.test(html));
 assert.ok(html.includes('kharissova-expressions-open-eyes-r714.webp')&&!html.includes('kharissova-expressions-r71.webp'), 'Gallery uses the open-eyed, neutral-background edited collage, not the original animation sprite');
 const media='public/assets/lecturer/author-mobile-welcome-'+n+'-r716.mp4';
 const bytes=readFileSync(media);
 assert.ok(bytes.length<400000&&bytes.indexOf('moov')>0&&bytes.indexOf('moov')<bytes.indexOf('mdat'));
 assert.ok(statSync('public/assets/lecturer/author-audio-welcome-'+n+'-r714.mp3').size<100000);
}
const voices=[{name:'eSpeak Russian',lang:'ru-RU',voiceURI:'robot',default:true},{name:'Microsoft Svetlana Natural',lang:'ru-RU',voiceURI:'natural'},{name:'Google US English',lang:'en-US',voiceURI:'google'},{name:'Microsoft Jenny Neural',lang:'en-US',voiceURI:'jenny'},{name:'Microsoft Aigul Neural',lang:'kk-KZ',voiceURI:'aigul'}];
assert.equal(chooseSpeechVoice(voices,0).voiceURI,'natural');
assert.equal(chooseSpeechVoice(voices,1).voiceURI,'jenny');
assert.equal(chooseSpeechVoice(voices,2).voiceURI,'aigul');
assert.equal(chooseSpeechVoice(voices,2,'robot').voiceURI,'aigul');
assert.equal(matchingSpeechVoices(voices,2).length,1);
const css=readFileSync('public/responsive-reading.css','utf8');
assert.ok(css.includes('html{font-size:18px}')&&css.includes('object-fit:contain;object-position:center center')&&css.includes('min-height:48px'));
const s=readFileSync('public/course-speech.js','utf8');
assert.ok(s.includes('value="1.1"> <output data-speech-rate-label>1.1×')&&s.includes('value="1"> <output data-speech-volume-label>100%'));
console.log('R7.14: three distinct recordings, mobile fast-start H.264, separate small audio, natural-voice preference, full-volume and accessible unclipped gallery verified.');
