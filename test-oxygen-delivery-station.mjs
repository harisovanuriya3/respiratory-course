import assert from 'node:assert/strict';
import {oxygenDeliveryValues,oxygenDeliveryStation} from './public/oxygen-delivery-station.js';
const baseline=oxygenDeliveryValues(15,98,100,5);
assert.ok(Math.abs(baseline.cao-19.998)<.001);
assert.ok(Math.abs(baseline.do2-999.9)<.01);
assert.ok(oxygenDeliveryValues(7,98,100,5).cao<baseline.cao);
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 for(const section of ['theory','practice','interactive','media'])assert.ok(oxygenDeliveryStation(14,section,L,lang).includes('data-oxygen-station'));
 assert.equal(oxygenDeliveryStation(13,'theory',L,lang),'');
}
console.log('Oxygen delivery model calculation and trilingual section integration passed.');

// Nonphysical and nonnumeric input must not produce plausible-looking clinical output.
for(const values of [[-1,98,100,5],[15,101,100,5],[15,98,-1,5],[15,98,100,0],[15,NaN,100,5],[15,0,0,5]])assert.throws(()=>oxygenDeliveryValues(...values),RangeError);
const oxygenFreeHemoglobin=oxygenDeliveryValues(15,0,100,5);
assert.equal(oxygenFreeHemoglobin.cao,.3);assert.equal(oxygenFreeHemoglobin.boundFraction,0);
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 const html=oxygenDeliveryStation(14,'interactive',L,lang);
 assert.ok(html.includes('data-l="'+L+'"'));
 assert.ok(html.includes(['Доли кислорода','Hemoglobin-bound and dissolved','Гемоглобинмен байланысқан'][L]));
}
