import assert from 'node:assert/strict';
import {readFileSync,statSync} from 'node:fs';
import {mobilePreviews,mobileVideos,optimizePageMedia} from './public/mobile-media-r716.js';
import {lecturerWelcome} from './public/lecturer-video-r69.js';
const entries=Object.entries(mobilePreviews);
assert.equal(entries.length,37);
let before=0,after=0;
for(const [original,p] of entries){
 assert.equal(statSync('public'+original).size,p.originalBytes);
 assert.equal(statSync('public'+p.src).size,p.mobileBytes);
 assert.ok(p.mobileBytes<.78*p.originalBytes&&p.width&&p.height);
 before+=p.originalBytes;after+=p.mobileBytes;
 const markup='<a href="'+original+'"><img src="'+original+'" alt="Figure"></a>';
 const mobile=optimizePageMedia(markup,true),desktop=optimizePageMedia(markup,false);
 assert.ok(mobile.includes('src="'+p.src+'"')&&mobile.includes('data-full-src="'+original+'"')&&mobile.includes('href="'+original+'"')&&mobile.includes('loading="lazy"')&&mobile.includes('decoding="async"'));
 assert.ok(desktop.includes('src="'+original+'"')&&!desktop.includes('data-full-src'));
}
assert.ok(after<before*.35);
for(const [old,newer] of Object.entries(mobileVideos)){
 assert.ok(statSync('public'+newer).size<statSync('public'+old).size);
 assert.ok(optimizePageMedia('<video preload="none"><source src="'+old+'"></video>',true).includes(newer));
}
for(const [L,n] of [2,3,1].entries()){
 const html=lecturerWelcome(L);
 assert.ok(html.includes('author-mobile-welcome-'+n+'-r716.mp4'));
 assert.ok(html.includes('author-neutral-welcome-'+n+'-r716.mp4'));
 assert.ok(html.includes('author-welcome-poster-'+n+'-r716.jpg'));
 const m=readFileSync('public/assets/lecturer/author-mobile-welcome-'+n+'-r716.mp4');
 assert.ok(m.length<200000&&m.indexOf('moov')<m.indexOf('mdat'));
}
assert.ok(readFileSync('public/figure-viewer.js','utf8').includes('clone.src=figure.dataset.fullSrc'));
console.log('R7.16: 37 optimized images, preserved originals, 3 lightweight localized welcome videos and 3 localized module videos; before/after image bytes '+before+' / '+after);
