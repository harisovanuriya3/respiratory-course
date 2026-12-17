import {encounterPatients} from './virtual-encounter-data.js';
export const encounterVersion=1;
export const patientById=id=>encounterPatients.find(p=>p.id===id);
export function createEncounter(id){
 if(!patientById(id))throw new RangeError('Unknown encounter');
 return {version:encounterVersion,id,clock:0,events:[],done:[],managed:false,managedAt:null,lastManagedAt:null,recheckedAt:null,oxygenOnly:false,hypothesis:'',reasoning:'',finished:false};
}
const shared={wait:{id:'wait',group:'care',cost:3,repeatable:true},recheck:{id:'recheck',group:'exam',cost:1,repeatable:true}};
export const encounterAction=(id,action)=>patientById(id)?.actions.find(a=>a.id===action)||shared[action];
export function performEncounterAction(state,id){
 const patient=patientById(state.id),a=encounterAction(state.id,id);
 if(!patient||!a||state.finished||state.version!==encounterVersion)throw new RangeError('Invalid encounter transition');
 if(state.done.includes(id)&&!a.repeatable)throw new RangeError('Action already completed');
 const next={...state,events:[...state.events],done:[...state.done],clock:state.clock+a.cost};
 const ready=(a.requires||[]).every(required=>state.done.includes(required));
 next.events.push({id,at:next.clock,ready});
 if(!ready)return next; // No investigation result or therapeutic effect before prerequisites.
 if(!next.done.includes(id))next.done.push(id);
 if(a.effect==='support'||a.effect==='plan'){
  next.managed=true;next.oxygenOnly=false;next.lastManagedAt=next.clock;
  if(next.managedAt===null)next.managedAt=next.clock;
 }
 if(a.effect==='mask'&&!next.managed)next.oxygenOnly=true;
 if(id==='recheck')next.recheckedAt=next.clock;
 return next;
}
export function encounterFrame(state){
 const p=patientById(state.id);if(!p)throw new RangeError('Unknown encounter');
 const branch=state.managed?'supported':p.critical&&state.clock>=8?'worse':'initial';
 const frame={...p.frames[branch],branch};
 // Oxygen can mask desaturation while slow breathing or distress persists.
 if(state.oxygenOnly){frame.spo2=Math.max(frame.spo2,p.frames.masked.spo2);frame.speech=p.frames.masked.speech;frame.masked=true;}
 return frame;
}
export function encounterReview(state){
 const p=patientById(state.id);if(!p)throw new RangeError('Unknown encounter');
 const missing=p.required.filter(id=>!state.done.includes(id));
 const checks={evidence:missing.length===0,hypothesis:state.hypothesis===p.diagnosis,management:state.managed,reassessment:state.managedAt!==null&&state.recheckedAt>state.lastManagedAt,priority:!p.critical||(state.managedAt!==null&&state.managedAt<=4)};
 return {checks,missing,completed:Object.values(checks).filter(Boolean).length,total:5,hasReasoning:state.reasoning.trim().length>0,branch:encounterFrame(state).branch};
}
export function finishEncounter(state,hypothesis,reasoning){
 const allowed=['','obstruction','anemia','embolism','hypoventilation','osa'];
 if(!allowed.includes(hypothesis)||typeof reasoning!=='string')throw new RangeError('Invalid handover');
 return {...state,hypothesis,reasoning:reasoning.slice(0,6000),finished:true};
}
export function serializeEncounter(state){
 return JSON.stringify({version:encounterVersion,id:state.id,events:state.events.map(e=>e.id),hypothesis:state.hypothesis,reasoning:state.reasoning,finished:state.finished});
}
export function restoreEncounter(raw,id){
 try{
  const d=JSON.parse(raw);if(d.version!==encounterVersion||d.id!==id||!Array.isArray(d.events)||d.events.length>100)return createEncounter(id);
  let state=createEncounter(id);for(const action of d.events)state=performEncounterAction(state,action);
  if(typeof d.reasoning!=='string'||typeof d.hypothesis!=='string')return createEncounter(id);
  const checked=finishEncounter(state,d.hypothesis,d.reasoning);
  return {...checked,finished:d.finished===true};
 }catch{return createEncounter(id);}
}
