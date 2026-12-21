import {readdirSync,readFileSync,writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
// Source audit of short literal teaching examples, not a blood-gas diagnostic tool.
// Coefficients at 37 C: apparent pK=6.1; CO2 solubility=.03 mmol/L/mmHg.
export function bloodGasTriplets(source,file=''){
 const rows=[];
 for(const literal of source.matchAll(/"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g)){
  const text=literal[0].slice(1,-1);
  for(const match of text.matchAll(/pH\s*[=≈:]?\s*(7[.,]\d{1,3})/g)){
   const context=text.slice(Math.max(0,match.index-140),match.index+match[0].length+170);
   const co=context.match(/(?:PaCO₂|PCO₂|PaCO2)\s*[=≈:]?\s*(\d{2,3}(?:[.,]\d+)?)/),hc=context.match(/(?:HCO₃⁻|HCO3)\s*[=≈:]?\s*(\d{1,2}(?:[.,]\d+)?)/);
   if(!co||!hc)continue;
   const ph=Number(match[1].replace(',','.')),pco2=Number(co[1].replace(',','.')),hco3=Number(hc[1].replace(',','.'));
   // Do not mistake the formula coefficient .03 for a stated bicarbonate value.
   if(pco2<=0||hco3<1)continue;
   const calculated=6.1+Math.log10(hco3/(.03*pco2));
   rows.push({file,ph,pco2,hco3,calculated,delta:ph-calculated,context});
  }
 }
 return rows;
}
export function scanBloodGases(directory='public'){
 const rows=readdirSync(directory).filter(x=>x.endsWith('.js')).flatMap(file=>bloodGasTriplets(readFileSync(directory+'/'+file,'utf8'),file));
 return {scope:'Bounded JS string literals with a stated pH in 7.x and neighboring numeric PaCO2/HCO3; not an exhaustive parser or clinical tolerance.',threshold:.025,checked:rows.length,candidates:rows.filter(r=>Math.abs(r.delta)>.025),rows};
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const result=scanBloodGases();writeFileSync('docs/science-r79/ABG_SCAN.json',JSON.stringify(result,null,2)+'\n');
 console.log(`Teaching blood-gas scan: ${result.checked} literal triplets; ${result.candidates.length} candidates beyond audit threshold.`);
 if(result.candidates.length)process.exitCode=1;
}
