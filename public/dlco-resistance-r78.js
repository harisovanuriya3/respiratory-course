import {evidenceR66} from './theory-evidence-r66.js';
const T=(L,...x)=>x[L];
export function dlcoModel(dm,vc,theta=.5){
 if(![dm,vc,theta].every(v=>Number.isFinite(v)&&v>0))throw new RangeError('Positive finite conductances required');
 const rm=1/dm,rb=1/(theta*vc);
 return {dm,vc,theta,rm,rb,dlco:1/(rm+rb),membraneFraction:rm/(rm+rb)};
}
export function dlcoResistanceStation(L){
 const t=(...x)=>T(L,...x),v=dlcoModel(40,80);
 return `<section class="lesson-card" data-dlco-model aria-labelledby="dlco-r78-title">
 <h3 id="dlco-r78-title">${t('DLCO · опыт 1: два последовательных сопротивления','DLCO · experiment 1: two resistances in series','DLCO · 1-тәжірибе: тізбектелген екі кедергі')}</h3>
 <p>${t('Мембрана и связывание CO с гемоглобином ограничивают перенос последовательно. Измените Dₘ и Vc по одному; сравните DLCO и долю каждого сопротивления.','Membrane transfer and CO binding to hemoglobin limit uptake in series. Change Dₘ and Vc separately; compare DLCO and each resistance fraction.','Мембрана арқылы өту және CO-ның гемоглобинмен байланысуы тасымалды тізбектей шектейді. Dₘ мен Vc-ны жеке өзгертіп, DLCO мен әр кедергінің үлесін салыстырыңыз.')}</p>
 <p><strong>1/DLCO = 1/Dₘ + 1/(θ × Vc)</strong></p>
 <div class="vent-controls"><label>${t('Мембранная проводимость','Membrane conductance','Мембраналық өткізгіштік')} Dₘ (mL/min/mmHg): <output data-dlco-dm-out>40</output><input type="range" data-dlco-dm min="10" max="80" step="5" value="40"></label>
 <label>${t('Объём капиллярной крови','Capillary blood volume','Қылтамырлық қан көлемі')} Vc (mL): <output data-dlco-vc-out>80</output><input type="range" data-dlco-vc min="20" max="120" step="5" value="80"></label></div>
 <p>θ = 0.5 mL CO/(mL blood · min · mmHg) <span>— ${t('фиксированное учебное значение; в опыте 2 параметр θ изменяемый','fixed illustrative value; experiment 2 also varies θ','тұрақты оқу мәні; 2-тәжірибеде θ өзгереді')}</span>.</p>
 <p role="status"><strong>DLCO = <output data-dlco-result>${v.dlco.toFixed(2)}</output> mL/min/mmHg</strong></p>
 <div class="dlco-bar" role="img" aria-label="${t('Доли общего сопротивления','Fractions of total resistance','Жалпы кедергі үлестері')}" style="display:flex;width:100%;height:24px;border-radius:6px;overflow:hidden;background:#dce7e3"><div data-dlco-m-bar style="width:50%;background:#2b7666"></div><div data-dlco-b-bar style="width:50%;background:#ae5364"></div></div>
 <p><span style="color:#236152">●</span> ${t('Мембрана','Membrane','Мембрана')}: <output data-dlco-mfrac>50.0%</output> · <span style="color:#9b4052">●</span> ${t('Кровь','Blood','Қан')}: <output data-dlco-bfrac>50.0%</output></p>
 <button type="button" data-dlco-reset>${t('Исходные значения','Reset values','Бастапқы мәндер')}</button>
 <p class="small-note">${t('Числа условны, не референсные нормы и не результат функционального исследования. θ в реальности зависит, в частности, от условий связывания и PO₂. Модель изолирует два сопротивления; она не вычисляет PaO₂ или фактический DLCO пациента.','Illustrative inputs, not reference ranges or test results. Actual θ depends in part on binding conditions and PO₂. This model isolates two resistances; it does not compute patient PaO₂ or measured DLCO.','Мәндер шартты, референстік норма не зерттеу нәтижесі емес. Нақты θ байланысу шарттары мен PO₂-ге тәуелді. Модель екі кедергіні оқшаулайды; науқастың PaO₂ немесе өлшенген DLCO мәнін есептемейді.')}</p>
 <p><a href="${evidenceR66.dlco.url}" target="_blank" rel="noopener noreferrer">ERS/ATS DLCO 2017 — Roughton–Forster (eq. 3)</a></p>
 </section>`;
}
export function initDlcoResistanceStations(){
 document.querySelectorAll('[data-dlco-model]').forEach(root=>{
  if(root.dataset.initialized)return;root.dataset.initialized='yes';
  const q=s=>root.querySelector(s),dm=q('[data-dlco-dm]'),vc=q('[data-dlco-vc]');
  const update=()=>{
   const v=dlcoModel(+dm.value,+vc.value),m=v.membraneFraction*100,b=100-m;
   q('[data-dlco-dm-out]').textContent=dm.value;q('[data-dlco-vc-out]').textContent=vc.value;
   q('[data-dlco-result]').textContent=v.dlco.toFixed(2);
   q('[data-dlco-mfrac]').textContent=m.toFixed(1)+'%';q('[data-dlco-bfrac]').textContent=b.toFixed(1)+'%';
   q('[data-dlco-m-bar]').style.width=m+'%';q('[data-dlco-b-bar]').style.width=b+'%';
  };
  dm.addEventListener('input',update);vc.addEventListener('input',update);
  q('[data-dlco-reset]').addEventListener('click',()=>{dm.value='40';vc.value='80';update();});update();
 });
}
