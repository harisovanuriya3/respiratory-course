const tr=(L,ru,en,kz)=>[ru,en,kz][L];
export function alveolarVentilationValues(vt,f,vd){
 if(![vt,f,vd].every(Number.isFinite)||vt<=0||f<=0||vd<0||!Number.isFinite(vt*f))throw new RangeError('Invalid ventilation inputs');
 const minute=vt*f/1000,alveolar=Math.max(0,vt-vd)*f/1000;
 return {minute,alveolar,fraction:100*Math.max(0,vt-vd)/vt,noFreshGas:vt<=vd};
}
export function alveolarVentilationStation(mid,section,L,lang){
 if(mid!==8||!['theory','interactive','practice','media'].includes(section))return '';
 const id='alveolar-ventilation-station';
 return '<section class="lesson-card alveolar-ventilation-station" id="'+id+'" data-alveolar-station data-language-index="'+L+'">'+
 '<h3>'+tr(L,'Интерактивная модель альвеолярной вентиляции','Interactive alveolar ventilation model','Альвеолалық желдетілудің интерактивті моделі')+'</h3>'+
 '<p>'+tr(L,'Изменяйте дыхательный объём, частоту и анатомическое мёртвое пространство. Сравните общую и эффективную альвеолярную вентиляцию.','Change tidal volume, respiratory frequency and anatomical dead space. Compare total and effective alveolar ventilation.','Тыныс көлемін, жиілігін және анатомиялық өлі кеңістікті өзгертіңіз. Жалпы және альвеолалық желдетілуді салыстырыңыз.')+'</p>'+
 '<div class="vent-controls">'+
 '<label>'+tr(L,'Дыхательный объём (мл)','Tidal volume (mL)','Тыныс көлемі (мл)')+' <output data-vt-value>500</output><input type="range" data-vt min="200" max="1000" step="25" value="500"></label>'+
 '<label>'+tr(L,'Частота (/мин)','Frequency (/min)','Жиілік (/мин)')+' <output data-f-value>12</output><input type="range" data-f min="6" max="35" step="1" value="12"></label>'+
 '<label>'+tr(L,'Мёртвое пространство (мл)','Dead space (mL)','Өлі кеңістік (мл)')+' <output data-vd-value>150</output><input type="range" data-vd min="50" max="250" step="25" value="150"></label></div>'+
 '<div class="vent-results" aria-live="polite"><p>VE = <strong data-ve>6.00</strong> L/min · VA = <strong data-va>4.20</strong> L/min</p><div class="vent-bar" role="img" aria-label="'+tr(L,'Доли альвеолярной вентиляции и вентиляции мёртвого пространства','Alveolar and dead-space ventilation fractions','Альвеолалық және өлі кеңістік желдетілуінің үлестері')+'"><span data-alveolar-bar style="width:70%"></span><span data-dead-bar style="width:30%"></span></div><p data-fraction>VA / VE = 70.0%</p><p data-vent-note></p></div>'+
 '<p>'+tr(L,'Формулы: VE=VT×f; VA=(VT−VD)×f при VT>VD. Модель предполагает постоянное анатомическое мёртвое пространство и не учитывает альвеолярный компонент физиологического мёртвого пространства или неоднородность V/Q.','Equations: VE=VT×f; VA=(VT−VD)×f for VT>VD. The model assumes fixed anatomical dead space and does not account for the alveolar component of physiological dead space or V/Q heterogeneity.','Формулалар: VE=VT×f; VT>VD болса VA=(VT−VD)×f. Модель анатомиялық өлі кеңістік тұрақты деп алады және физиологиялық өлі кеңістіктің альвеолалық бөлігін не V/Q әркелкілігін есептемейді.')+'</p>'+
 '<p><a href="/media-library?lang='+lang+'">'+tr(L,'Каталог медиатеки','Media catalogue','Медиатека каталогы')+'</a> · <a href="/modules/8/theory?lang='+lang+'">'+tr(L,'Исходная теория: модуль 8','Source theory: module 8','Бастапқы теория: 8-модуль')+'</a></p></section>';
}
export function initAlveolarVentilationStations(){
 document.querySelectorAll('[data-alveolar-station]').forEach(root=>{
  if(root.dataset.initialized)return;root.dataset.initialized='yes';
  const vt=root.querySelector('[data-vt]'),f=root.querySelector('[data-f]'),vd=root.querySelector('[data-vd]');
  const update=()=>{
   const v=Number(vt.value),freq=Number(f.value),dead=Number(vd.value);
   const {minute,alveolar,fraction,noFreshGas}=alveolarVentilationValues(v,freq,dead);
   root.querySelector('[data-vt-value]').textContent=String(v);
   root.querySelector('[data-f-value]').textContent=String(freq);
   root.querySelector('[data-vd-value]').textContent=String(dead);
   root.querySelector('[data-ve]').textContent=minute.toFixed(2);
   root.querySelector('[data-va]').textContent=alveolar.toFixed(2);
   
   root.querySelector('[data-alveolar-bar]').style.width=fraction.toFixed(1)+'%';
   root.querySelector('[data-dead-bar]').style.width=(100-fraction).toFixed(1)+'%';
   root.querySelector('[data-fraction]').textContent='VA / VE = '+fraction.toFixed(1)+'%';
   const L=Number(root.dataset.languageIndex||0);
   root.querySelector('[data-vent-note]').textContent=noFreshGas?tr(L,'VT ≤ VD: в геометрической модели свежий газ не достигает альвеол. Это не означает полного прекращения реального газообмена.','VT ≤ VD: in this geometric model fresh gas does not reach alveoli. This does not imply complete cessation of actual gas exchange.','VT ≤ VD: геометриялық модельде жаңа газ альвеолаларға жетпейді. Бұл нақты газ алмасу толық тоқтады деген сөз емес.'):'';

  };
  for(const el of [vt,f,vd])el.addEventListener('input',update);
  update();
 });
}
