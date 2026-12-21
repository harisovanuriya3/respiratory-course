import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {appliedAnswer,appliedGraph,appliedLabValue,appliedLesson} from './public/applied-labs.js';
import {moduleSix} from './public/module-six.js';
import {moduleTen} from './public/module-ten.js';
import {moduleSeven,quietSpirogramPoint} from './public/module-seven.js';
// Distinguish rounded pH answers from errors that formerly passed a 1% tolerance.
for(const mid of [15,16]){
 assert.ok(appliedAnswer(mid,'7.40'));assert.ok(appliedAnswer(mid,'7,40'));
 for(const wrong of ['7.33','7.37','7.44','7.47','',' ', 'Infinity','wrong'])assert.equal(appliedAnswer(mid,wrong),false,`${mid}: ${wrong}`);
}
const expected={6:16,7:6,8:4.2,9:.5,10:149.73,11:.5,12:2,13:.84,14:19.998,15:7.401029995663981,16:7.401029995663981,17:1,18:5,19:0,20:16,21:116.13,22:5,23:3,24:80,25:750};
const inputs={6:.5,7:500,8:150,9:2,10:760,11:2,12:18,13:4.2,14:15,15:40,16:40,17:40,18:12,19:40,20:125,21:600,22:12,23:2,24:3.2,25:5};
let points=0;
for(let mid=6;mid<=25;mid++){
 assert.ok(Math.abs(appliedLabValue(mid,inputs[mid])-expected[mid])<1e-9,`independent example ${mid}`);
 const g=appliedGraph(mid);assert.equal(g.samples.length,81);
 for(const p of g.samples){const[x,y]=g.point(p.x,p.y);assert.ok(Number.isFinite(x)&&x>=80-1e-9&&x<=470+1e-9);assert.ok(Number.isFinite(y)&&y>=40-1e-9&&y<=190+1e-9);points++;}
 assert.deepEqual(g.point(g.minX,g.minY),[80,190]);assert.deepEqual(g.point(g.maxX,g.maxY),[470,40]);
 for(let L=0;L<3;L++){const h=appliedLesson(mid,'interactive',L);assert.ok(h.includes('viewBox="0 0 500 260"'));assert.ok(h.includes('figcaption'));if(L===1)assert.ok(!/[А-Яа-яӘәҒғҚқҢңӨөҰұҮүІі]/.test(h),`untranslated EN supplementary lab ${mid}`);}
}
assert.ok(moduleTen('glossary',0).includes('Барометрическое давление'));
assert.ok(moduleTen('glossary',2).includes('Барометрлік қысым'));
for(const [t,vt,f,volume] of [[0,500,12,0],[2.5,500,12,500],[5,500,12,0],[1,1000,30,1000],[10,250,6,0]]){
 const p=quietSpirogramPoint(t,vt,f);assert.ok(Math.abs(p.volume-volume)<1e-9);assert.equal(p.x,50+56*t);assert.ok(Math.abs(p.y-(160-.12*volume))<1e-9);
}
const ru=moduleSix('glossary',0),kz=moduleSix('glossary',2);
assert.ok(ru.includes('сопротивление дыхательных путей'));assert.ok(!ru.includes('тыныс жолдарының'));
assert.ok(kz.includes('тыныс жолдарының'));
for(let L=0;L<3;L++){const h=moduleSix('clinical',L);assert.ok(h.includes(['к рту','toward the mouth','ауызға қарай'][L]));const chart=moduleSeven('interactive',L);assert.ok(chart.includes(['Время, с','Time, s','Уақыт, с'][L]));assert.ok(chart.includes('1000</text>'));}
assert.match(readFileSync('source-revision.txt','utf8').trim(),/^(?:\$Format:%H\$|[a-f0-9]{40})$/);
assert.match(readFileSync('.gitattributes','utf8'),/source-revision\.txt export-subst/);
console.log(`R7.8: 20 independent lab examples, ${points} projected points, localized units, pH grading, RU glossary, compression direction, and actual time/volume axes passed.`);
