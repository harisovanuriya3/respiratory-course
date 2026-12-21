import assert from 'node:assert/strict';
import {dlcoModel,dlcoResistanceStation} from './public/dlco-resistance-r78.js';
import {moduleEleven} from './public/module-eleven.js';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-10);
near(dlcoModel(40,80).dlco,20);
near(dlcoModel(20,80).dlco,40/3);
near(dlcoModel(40,40).dlco,40/3);
for(let dm=10;dm<=80;dm+=5)for(let vc=20;vc<=120;vc+=5){
 const v=dlcoModel(dm,vc);near(v.dlco,dm*.5*vc/(dm+.5*vc));assert.ok(v.dlco<dm&&v.dlco<.5*vc);assert.ok(v.membraneFraction>0&&v.membraneFraction<1);
}
assert.throws(()=>dlcoModel(0,80));assert.throws(()=>dlcoModel(40,NaN));
for(let L=0;L<3;L++){
 const h=dlcoResistanceStation(L);assert.ok(h.includes('data-dlco-reset')&&h.includes('13993003.00016-2016'));
 assert.ok(moduleEleven('interactive',L).includes('data-dlco-model'));
}
console.log('DLCO: 315 parameter pairs independently checked, baseline and two predictions confirmed; trilingual station retained alongside Fick model.');
