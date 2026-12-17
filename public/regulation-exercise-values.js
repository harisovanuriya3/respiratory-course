// Educational models. All inputs and outputs are checked; units are as labelled.
import {bicarbonatePH} from './co2-steady-values.js';
export function acidBasePanel(pco2,hco3,na,cl,primaryMetabolicAcidosis=false){
 const ph=bicarbonatePH(pco2,hco3);
 if(![na,cl].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('Invalid electrolytes');
 const ag=na-cl-hco3,ratio=hco3/(.03*pco2);
 return {ph,ag,ratio,winter:primaryMetabolicAcidosis&&hco3<22?1.5*hco3+8:null};
}
export function respiratoryFeedbackValues(prod,vent,gain){
 if(![prod,vent,gain].every(Number.isFinite)||prod<=0||vent<=0||gain<0)throw new RangeError('Invalid feedback inputs');
 const K=.863*prod,B=vent-40*gain,D=Math.hypot(B,2*Math.sqrt(gain*K));
 const p=gain===0?K/vent:B>=0?2*K/(D+B):(D-B)/(2*gain),va=K/p;
 if(![p,va].every(x=>Number.isFinite(x)&&x>0))throw new RangeError('Invalid feedback result');
 return {p,va};
}
export function inflationReflexValues(vt,vagus){
 if(!Number.isFinite(vt)||vt<250||vt>1400||![0,1].includes(vagus))throw new RangeError('Outside teaching domain');
 // Relative position of the volume slider, NOT a measured neural response.
 const relativeInflation=(vt-250)/1150;
 return {relativeInflation,signal:vagus*relativeInflation};
}
export function chemoreflexGraphPoint(va,p){
 if(![va,p].every(Number.isFinite)||va<2||va>10||p<0||p>160)throw new RangeError('Outside graph domain');
 return [40+(va-2)*46.25,165-p/160*145];
}
export function exerciseValues(vt,f,vd,vo2,vco2,hr){
 if(![vt,f,vd,vo2,vco2,hr].every(Number.isFinite)||vt<=vd||vd<0||[f,vo2,vco2,hr].some(x=>x<=0))throw new RangeError('Invalid exercise inputs');
 const ve=vt*f,va=(vt-vd)*f,rer=vco2/vo2,eq=ve/vco2,pulse=vo2*1000/hr;
 if(![ve,va,rer,eq,pulse].every(Number.isFinite))throw new RangeError('Invalid exercise result');
 return {ve,va,rer,eq,pulse};
}
export function exerciseGraphPoint(vo2,ve){
 if(![vo2,ve].every(Number.isFinite)||vo2<0||vo2>4||ve<0||ve>165)throw new RangeError('Outside graph domain');
 return [40+vo2/4*390,175-ve/165*155];
}
