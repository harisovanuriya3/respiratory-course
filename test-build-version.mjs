import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const meta=JSON.parse(readFileSync('dist/build-info.json','utf8'));
assert.ok(typeof meta.builtAt==='string'&&!Number.isNaN(Date.parse(meta.builtAt)));
assert.equal(meta.release,'R7.14');
assert.match(meta.contentSha256,/^[a-f0-9]{64}$/);
if(meta.revision===null)assert.equal(meta.shortRevision,null,'Archive must not masquerade as a Git commit');
else {assert.match(meta.revision,/^[a-f0-9]{40}$/);assert.equal(meta.shortRevision,meta.revision.slice(0,7));}
const html=readFileSync('dist/index.html','utf8');
assert.ok(html.includes('/version-display.js'));
const script=readFileSync('dist/version-display.js','utf8');
for(const name of ['RU','EN','KZ'])assert.ok(script.includes(name+':{'));
console.log('Version metadata verified for Git or archive fingerprint and all languages.');
