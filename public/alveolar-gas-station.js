const t=(L,ru,en,kz)=>[ru,en,kz][L];
export function alveolarGasValues(pb,fio2,paco2,rq){
 if(![pb,fio2,paco2,rq].every(Number.isFinite)||pb<=47||fio2<=0||fio2>1||paco2<0||rq<=0)throw new RangeError('Invalid gas inputs');
 const pio2=(pb-47)*fio2,pao2=pio2-paco2/rq,pao2Full=pio2-paco2*(fio2+(1-fio2)/rq);
 if(![pio2,pao2,pao2Full].every(Number.isFinite))throw new RangeError('Out of range');
 return {pio2,pao2,pao2Full};
}
export function alveolarGasStation(mid,section,L,lang){
 if(mid!==10||!['theory','practice','interactive','media'].includes(section))return '';
 return '<section class="lesson-card alveolar-ventilation-station" data-alveolar-gas-station data-language-index="'+L+'"><h3>'+t(L,'Виртуальная лаборатория: альвеолярное уравнение кислорода','Virtual laboratory: alveolar oxygen equation','Виртуалды зертхана: альвеолалық оттегі теңдеуі')+'</h3><p>'+t(L,'Изменяйте барометрическое давление, FiO₂, PaCO₂ и дыхательный коэффициент. Исследуйте изменение PIO₂ и PAO₂.','Change barometric pressure, FiO₂, PaCO₂ and respiratory exchange ratio. Explore PIO₂ and PAO₂.','Барометрлік қысымды, FiO₂, PaCO₂ және тыныстық коэффициентті өзгертіңіз. PIO₂ мен PAO₂ өзгерісін зерттеңіз.')+'</p>'+
 '<div class="vent-controls">'+
 '<label>PB (mmHg) <output data-pb-value>760</output><input type="range" data-pb min="400" max="800" step="10" value="760"></label>'+
 '<label>FiO₂ (%) <output data-fi-value>21</output><input type="range" data-fi min="21" max="60" step="1" value="21"></label>'+
 '<label>PaCO₂ (mmHg) <output data-co2-value>40</output><input type="range" data-co2 min="20" max="80" step="2" value="40"></label>'+
 '<label>R <output data-r-value>0.8</output><input type="range" data-r min="0.7" max="1" step="0.05" value="0.8"></label></div>'+
 '<div class="vent-results" aria-live="polite"><p>PIO₂ = <strong data-pio>149.7</strong> mmHg · PAO₂ ≈ <strong data-pao-full>101.8</strong> mmHg</p><p>'+t(L,'Упрощённое уравнение','Simplified equation','Қарапайым теңдеу')+': PAO₂ ≈ <strong data-pao>99.7</strong> mmHg</p><p data-gas-note></p></div>'+
 '<p>PIO₂ = FiO₂ × (PB − 47); PAO₂ ≈ PIO₂ − PaCO₂ × [FiO₂ + (1 − FiO₂)/R].</p><p>'+t(L,'При низкой FiO₂ часто используют сокращённое уравнение','At low FiO₂ the simplified equation is often used','FiO₂ төмен кезде қысқартылған теңдеу жиі қолданылады')+': PAO₂ ≈ PIO₂ − PaCO₂/R.</p>'+
 '<p>'+t(L,'Учебное приближение для увлажнённого газа при 37 °C, в стационарном состоянии; R — коэффициент газообмена. PaCO₂ используется как приближение альвеолярного PCO₂; модель не рассчитывает PaO₂ и не предназначена для назначения кислорода.','Teaching approximation for humidified gas at 37 °C and steady state; R is respiratory exchange ratio. PaCO₂ approximates alveolar PCO₂; this model does not calculate arterial PaO₂ or guide oxygen therapy.','37 °C температурадағы ылғалданған газдың тұрақты күйдегі оқу жуықтауы; R — газ алмасу коэффициенті. PaCO₂ альвеолалық PCO₂ орнына жуық түрде алынады; модель артериялық PaO₂ есептемейді және оттегі емін тағайындауға арналмаған.')+'</p>'+
 '<p><a href="/modules/10/theory?lang='+lang+'">'+t(L,'Теория модуля 10','Module 10 theory','10-модуль теориясы')+'</a> · <a href="/media-library?lang='+lang+'">'+t(L,'Медиатека','Media library','Медиатека')+'</a></p></section>';
}
export function initAlveolarGasStations(){
 document.querySelectorAll('[data-alveolar-gas-station]').forEach(root=>{
  if(root.dataset.initialized)return;root.dataset.initialized='yes';
  const names=['pb','fi','co2','r'],els=names.map(n=>root.querySelector('[data-'+n+']'));
  const update=()=>{
   const [pb,fi,co2,r]=els.map(e=>Number(e.value));
   names.forEach((name,i)=>root.querySelector('[data-'+name+'-value]').textContent=els[i].value);
   const values=alveolarGasValues(pb,fi/100,co2,r);
   root.querySelector('[data-pio]').textContent=values.pio2.toFixed(1);
   root.querySelector('[data-pao]').textContent=values.pao2<0?'—':values.pao2.toFixed(1);
   root.querySelector('[data-pao-full]').textContent=values.pao2Full<0?'—':values.pao2Full.toFixed(1);
   root.querySelector('[data-gas-note]').textContent=(values.pao2<=0||values.pao2Full<=0)?['Сочетание входных значений выходит за пределы применимости одного или обоих уравнений. Отрицательное давление не является физическим результатом.','Inputs exceed the useful range of one or both equations. Negative pressure is not a physical result.','Кіріс мәндерінің үйлесімі бір немесе екі теңдеудің қолданылу шегінен тыс. Теріс қысым физикалық нәтиже емес.'][Number(root.dataset.languageIndex||0)]:'';
  };
  els.forEach(e=>e.addEventListener('input',update));update();
 });
}
