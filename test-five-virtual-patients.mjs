import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {encounterPatients} from './public/virtual-encounter-data.js';
import {createEncounter,performEncounterAction,encounterFrame,encounterReview,finishEncounter,serializeEncounter,restoreEncounter,encounterAction} from './public/virtual-encounter-engine.js';
import {virtualPatientPage,encounterModuleLink,encounterLogText} from './public/virtual-encounters.js';
import {patientCases} from './public/patient-cases.js';
const run=(state,ids)=>ids.reduce((s,id)=>performEncounterAction(s,id),state);
assert.equal(encounterPatients.length,5);assert.equal(new Set(encounterPatients.map(p=>p.id)).size,5);
assert.equal(new Set(encounterPatients.map(p=>p.portrait)).size,5);
assert.equal(patientCases.length,25);
for(const p of encounterPatients){
 assert.ok(existsSync('public/assets/clinical/'+p.portrait+'.webp'));
 for(const key of ['name','title','setting','complaint','mechanism'])assert.ok(p[key].length===3&&p[key].every(x=>x.trim().length>5));
 for(const frame of Object.values(p.frames)){
  assert.equal(frame.speech.length,3);assert.ok(frame.spo2>0&&frame.spo2<=100&&frame.rr>0&&frame.hr>0);
 }
 for(const a of p.actions){
  assert.equal(a.label.length,3);assert.equal(a.reply.length,3);
  for(let L=0;L<3;L++)assert.ok(a.label[L].length>8&&a.reply[L].length>35);
  for(const id of a.requires||[])assert.ok(encounterAction(p.id,id));
 }
 // Successful clinical sequence: early escalation for urgent patients,
 // targeted evidence, appropriate plan, reassessment, explicit handover.
 let s=createEncounter(p.id);
 if(p.critical)s=performEncounterAction(s,'support');
 s=run(s,p.required);
 if(!p.critical)s=performEncounterAction(s,'plan');
 assert.equal(encounterReview(s).checks.reassessment,false);
 s=performEncounterAction(s,'recheck');
 s=finishEncounter(s,p.diagnosis,'Механизм и план переданы преподавателю.');
 assert.equal(encounterReview(s).completed,5,p.id);
 assert.equal(encounterFrame(s).branch,'supported');
 assert.throws(()=>performEncounterAction(s,'wait'),RangeError);
 assert.deepEqual(restoreEncounter(serializeEncounter(s),p.id),s);
 for(let L=0;L<3;L++){
  const text=encounterLogText(s,L);assert.ok(text.includes(p.name[L])&&text.includes('5/5'));
  assert.ok(virtualPatientPage(L,['RU','EN','KZ'][L]).includes('data-virtual-encounters'));
  assert.ok(encounterModuleLink(p.module,'virtual-patient',L,['RU','EN','KZ'][L]).includes('patient='+p.id));
 }
 assert.equal(encounterModuleLink(p.module,'tests',0,'RU'),'');
 // Oximetry-only branch does not resolve the mechanism or pass management.
 let masked=performEncounterAction(createEncounter(p.id),'oxygen');
 assert.equal(masked.managed,false);assert.equal(encounterReview(masked).checks.management,false);
 assert.equal(encounterFrame(masked).rr,p.frames.initial.rr);
 if(p.critical){
  let delayed=run(createEncounter(p.id),['wait','wait','wait']);
  assert.equal(encounterFrame(delayed).branch,'worse');
  const lowRate=encounterFrame(delayed).rr;delayed=performEncounterAction(delayed,'oxygen');
  assert.equal(encounterFrame(delayed).rr,lowRate); // oxygen must not repair ventilation
  delayed=performEncounterAction(delayed,'support');
  assert.equal(encounterFrame(delayed).branch,'supported');
  assert.equal(encounterReview(delayed).checks.priority,false); // rescue does not erase delay
 }else{
  const premature=performEncounterAction(createEncounter(p.id),'plan');
  assert.equal(premature.events[0].ready,false);assert.equal(premature.managed,false);
 }
}
// Investigation availability and state recovery must be real, not cached scores.
let pe=performEncounterAction(createEncounter('perfusion'),'imaging');assert.equal(pe.done.includes('imaging'),false);
pe=run(pe,['support','imaging']);assert.ok(pe.done.includes('imaging'));
assert.throws(()=>performEncounterAction(pe,'imaging'),RangeError);
const poisoned=JSON.stringify({version:1,id:'ventilation',events:[],hypothesis:'',reasoning:'',finished:false,managed:true,clock:-10});
assert.equal(restoreEncounter(poisoned,'ventilation').managed,false);
assert.deepEqual(restoreEncounter('{bad json','sleep'),createEncounter('sleep'));
assert.deepEqual(restoreEncounter(serializeEncounter(pe),'sleep'),createEncounter('sleep'));
assert.throws(()=>createEncounter('unknown'),RangeError);
assert.throws(()=>performEncounterAction(createEncounter('sleep'),'invalid-action'),RangeError);
// Independent checks of the two reported physiological arithmetic examples.
assert.equal((1.34*7*.98+.003*100).toFixed(2),'9.49');
assert.equal((6.1+Math.log10(28/(.03*68))).toFixed(2),'7.24');
assert.equal(120/(300/60),24);
assert.ok(readFileSync('build.mjs','utf8').includes("'patients/simulation'"));
assert.ok(existsSync('dist/patients/simulation/index.html'));
const css=readFileSync('public/virtual-encounters.css','utf8');assert.ok(css.includes('prefers-reduced-motion')&&css.includes('@media(max-width:800px)'));
console.log('Five virtual encounters: trilingual content, distinct portraits, 5 complete paths, masking, delay/rescue, prerequisites, secure resume, export and preserved 25 cases verified.');

assert.ok(readFileSync('public/figure-viewer.js','utf8').includes('.vp-person,.vp-gallery'));

let ventilation=createEncounter('ventilation');ventilation=run(ventilation,['support','exam']);
assert.ok(encounterLogText(ventilation,0).includes('Контакт после помощи лучше'));
assert.ok(encounterLogText(ventilation,1).includes('After support the patient is more alert'));
