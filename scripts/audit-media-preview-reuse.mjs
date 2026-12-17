import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {modules} from '../public/content.js';
import {mediaPreviewAssets,centralMediaLibrary} from '../public/central-media-library.js';
const byAsset=new Map();
for(const module of modules){
 const asset=mediaPreviewAssets[module.id];assert.ok(asset,'No legacy reference for module '+module.id);
 if(!byAsset.has(asset))byAsset.set(asset,[]);byAsset.get(asset).push(module.id);
}
const legacyReusedBasePhotos=[...byAsset].filter(([,ids])=>ids.length>1).map(([asset,modules])=>({asset,modules}));
const languageChecks={};
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 const html=centralMediaLibrary(L,lang);
 const pics=[...html.matchAll(/<img\s+loading="lazy"\s+src="([^"]+)"/g)].map(m=>m[1]);
 const hashes=pics.map(src=>createHash('sha256').update(readFileSync('public'+src)).digest('hex'));
 languageChecks[lang]={cards:modules.length,visibleImages:pics.length,uniqueImageFiles:new Set(hashes).size};
 assert.equal(pics.length,modules.length);assert.equal(new Set(hashes).size,modules.length);
}
console.log(JSON.stringify({scope:'Visible previews; separate legacy base photo inventory',languageChecks,legacyBasePhotoCount:byAsset.size,legacyReusedBasePhotos},null,2));
