import assert from 'node:assert/strict';
import {speechLocale,speechChunks} from './public/course-speech.js';
assert.deepEqual([0,1,2].map(speechLocale),['ru-RU','en-US','kk-KZ']);
const text=Array.from({length:1000},()=> 'pressure').join(' ');const chunks=speechChunks(text);assert.ok(chunks.length>1);assert.ok(chunks.every(x=>x.length<=260));assert.equal(chunks.join(' '),text);assert.deepEqual(speechChunks(''),[]);
console.log('Speech: locale mapping and lossless bounded text chunking passed.');
const long='Mechanism and ventilation. '.repeat(1000).trim();assert.equal(speechChunks(long).join(' '),long);assert.ok(speechChunks('a'.repeat(701)).every(s=>s.length<=260));
const {appendDictation}=await import('./public/course-speech.js');assert.equal(appendDictation('Existing answer','new speech',100),'Existing answer new speech');assert.equal(appendDictation('','  text  ',20),'text');assert.equal(appendDictation('abc','def',5),'abc d');
