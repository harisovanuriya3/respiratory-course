// Consistent educational alveolar ventilation and Henderson–Hasselbalch equations.
export function bicarbonatePH(pco2,hco3){
 if(![pco2,hco3].every(Number.isFinite)||pco2<=0||hco3<=0)throw new RangeError('Invalid gas/bicarbonate inputs');
 const ph=6.1+Math.log10(hco3/(.03*pco2));
 if(!Number.isFinite(ph))throw new RangeError('Out of range');
 return ph;
}
export function co2SteadyValues(vco2,va,hco3){
 if(![vco2,va,hco3].every(Number.isFinite)||vco2<=0||va<=0||hco3<=0)throw new RangeError('Invalid steady state inputs');
 const pco2=.863*vco2/va,ph=bicarbonatePH(pco2,hco3);
 return {pco2,ph};
}
// Calibration for the displayed slider domain: VA 2-10 L/min, VCO2 100-400 mL/min.
export function co2GraphPoint(va,pco2){
 if(![va,pco2].every(Number.isFinite)||va<2||va>10||pco2<0||pco2>180)throw new RangeError('Graph outside display range');
 return [45+(va-2)/8*285,130-pco2/180*112];
}
export function co2GraphPath(vco2){
 return Array.from({length:81},(_,i)=>{
  const va=2+i/10,[x,y]=co2GraphPoint(va,.863*vco2/va);
  return (i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2);
 }).join(' ');
}
