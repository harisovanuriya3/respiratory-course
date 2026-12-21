// R7. Teaching models: pressures mmHg, flows as labelled, volumes L.
import {oxygenDeliveryValues} from './oxygen-delivery-station.js';
import {bicarbonatePH} from './co2-steady-values.js';
const finite=(...xs)=>xs.every(Number.isFinite);
export function alveolarGasValues(pb,fio2,paco2,rq=.8){
 if(!finite(pb,fio2,paco2,rq)||pb<=47||fio2<=0||fio2>1||paco2<0||rq<=0)throw new RangeError('Invalid gas inputs');
 const pio2=fio2*(pb-47),pao2=pio2-paco2*(fio2+(1-fio2)/rq);
 if(!finite(pio2,pao2))throw new RangeError('Gas result overflow');
 return {pio2,pao2};
}
export function altitudeValues(pb,fio2,paco2){
 return {...alveolarGasValues(pb,fio2,paco2),ph:bicarbonatePH(paco2,24)};
}
export function sleepValues(va,vco2,events,hours){
 if(!finite(va,vco2,events,hours)||va<=0||vco2<0||!Number.isInteger(events)||events<0||hours<=0||hours>24)throw new RangeError('Invalid sleep model inputs');
 const paco2=.863*vco2/va,ahi=events/hours;
 if(!finite(paco2,ahi))throw new RangeError('Sleep result overflow');
 return {paco2,ahi};
}
export function sleepGraphPoint(va,paco2){return [50+(va-2)/7*540,204-paco2/160*184];}
export function divingValues(depth,fio2,surfaceVolume){
 if(!finite(depth,fio2,surfaceVolume)||depth<0||depth>40||fio2<=0||fio2>1||surfaceVolume<=0)throw new RangeError('Invalid closed-gas inputs');
 const pressure=1+depth/10,vdepth=surfaceVolume/pressure;
 return {pressure,po2:pressure*fio2,vdepth,vascent:vdepth*pressure,ratio:1/pressure};
}
export function spirometryValues(fev,fvc,tlc,rv){
 if(!finite(fev,fvc,tlc,rv)||fev<=0||fvc<=0||tlc<=0||rv<0)throw new RangeError('Invalid volume inputs');
 return {ratio:fev/fvc,rvtlc:rv/tlc,valid:fev<=fvc&&rv<tlc&&fvc+rv<=tlc+1e-9};
}
export function expiratoryVolume(time,fev,fvc){
 if(!finite(time,fev,fvc)||time<0||fev<=0||fvc<=0||fev>fvc)throw new RangeError('Invalid illustrative curve inputs');
 // A schematic limit at ratio=1; no arbitrary 0.95 clipping of valid FEV1.
 if(fev===fvc)return fvc*Math.min(time,1);
 return fvc*(-Math.expm1(Math.log1p(-fev/fvc)*time));
}
export function oxygenFailureValues(hb,sat,pao,co,paco,fio2){
 const {cao,do2}=oxygenDeliveryValues(hb,sat,pao,co),{pao2}=alveolarGasValues(760,fio2,paco);
 return {cao,do2,pao2,aa:pao2-pao};
}
export function oxygenBarScale(cao,do2){
 if(!finite(cao,do2)||cao<0||do2<0)throw new RangeError('Invalid oxygen bars');
 const contentMax=Math.max(30,Math.ceil(cao/10)*10),deliveryMax=Math.max(3000,Math.ceil(do2/1000)*1000);
 return {contentMax,deliveryMax,contentWidth:390*cao/contentMax,deliveryWidth:390*do2/deliveryMax};
}
