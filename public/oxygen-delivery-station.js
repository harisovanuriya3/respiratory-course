const t=(L,ru,en,kz)=>[ru,en,kz][L];
export function oxygenDeliveryStation(mid,section,L,lang){
 if(mid!==14||!['theory','practice','interactive','media'].includes(section))return '';
 return '<section class="lesson-card oxygen-delivery-station alveolar-ventilation-station" data-oxygen-station data-l="'+L+'"><h3>'+t(L,'Основная лаборатория: содержание и доставка кислорода','Core laboratory: oxygen content and delivery','Негізгі зертхана: оттегі мөлшері мен жеткізілуі')+'</h3>'+
 '<p>'+t(L,'Измените гемоглобин, сатурацию, PaO₂ и сердечный выброс. Рассчитайте содержание O₂ в артериальной крови и глобальную доставку O₂.','Adjust hemoglobin, saturation, PaO₂ and cardiac output. Calculate arterial oxygen content and global oxygen delivery.','Гемоглобинді, сатурацияны, PaO₂ және жүректің минуттық көлемін өзгертіңіз. Артериялық қандағы оттегі мөлшерін және жалпы жеткізілуін есептеңіз.')+'</p>'+
 '<div class="vent-controls">'+
 '<label>Hb ('+t(L,'г/дл','g/dL','г/дл')+') <output data-hb-value>15</output><input data-hb type="range" min="5" max="20" step="0.5" value="15"></label>'+
 '<label>SaO₂ (%) <output data-sat-value>98</output><input data-sat type="range" min="60" max="100" step="1" value="98"></label>'+
 '<label>PaO₂ ('+t(L,'мм рт. ст.','mmHg','мм сын. бағ.')+') <output data-pao-value>100</output><input data-pao type="range" min="40" max="150" step="5" value="100"></label>'+
 '<label>CO ('+t(L,'л/мин','L/min','л/мин')+') <output data-co-value>5</output><input data-co type="range" min="2" max="12" step="0.5" value="5"></label></div>'+
 '<div class="vent-results" aria-live="polite"><p>CaO₂ = <strong data-cao>20.00</strong> '+t(L,'мл O₂/дл','mL O₂/dL','мл O₂/дл')+'</p><p>DO₂ = <strong data-do>1000</strong> '+t(L,'мл O₂/мин','mL O₂/min','мл O₂/мин')+'</p><div class="vent-bar" role="img" aria-label="'+t(L,'Доли кислорода, связанного с гемоглобином и растворённого в плазме','Hemoglobin-bound and dissolved oxygen fractions','Гемоглобинмен байланысқан және плазмада еріген оттегі үлестері')+'"><span data-bound-bar style="width:98%"></span><span data-dissolved-bar style="width:2%"></span></div><p data-bound-fraction>98.5%</p><p>'+t(L,'Связанный O₂','Bound O₂','Байланысқан O₂')+': <strong data-bound-content>19.70</strong> · '+t(L,'Растворённый O₂','Dissolved O₂','Еріген O₂')+': <strong data-dissolved-content>0.30</strong> '+t(L,'мл O₂/дл','mL O₂/dL','мл O₂/дл')+'</p></div>'+
 '<p>CaO₂ = 1.34 × Hb × (SaO₂ / 100) + 0.003 × PaO₂; DO₂ = CO × CaO₂ × 10.</p>'+
 '<p>'+t(L,'Модель предполагает независимые значения PaO₂ и SaO₂, хотя в организме они связаны кривой диссоциации гемоглобина. Результат не предназначен для клинических решений.','This teaching model allows PaO₂ and SaO₂ to vary independently, although physiological values are linked by the oxyhemoglobin dissociation curve. Do not use for clinical decisions.','Оқу моделі PaO₂ мен SaO₂ тәуелсіз өзгертуге мүмкіндік береді, бірақ ағзада олар гемоглобин диссоциациясы қисығымен байланысты. Нәтижені клиникалық шешім үшін қолданбаңыз.')+'</p>'+
 '<p><a href="/modules/14/theory?lang='+lang+'">'+t(L,'Теория модуля 14','Module 14 theory','14-модуль теориясы')+'</a> · <a href="/media-library?lang='+lang+'">'+t(L,'Медиатека','Media library','Медиатека')+'</a></p></section>';
}
export function oxygenDeliveryValues(hb,sat,pao,co){
 if(![hb,sat,pao,co].every(Number.isFinite)||hb<=0||sat<0||sat>100||pao<0||co<=0||(sat===0&&pao===0))throw new RangeError('Invalid oxygen delivery input');
 const bound=1.34*hb*sat/100,dissolved=.003*pao;
 const cao=bound+dissolved,do2=co*cao*10;
 if(![cao,do2].every(Number.isFinite)||cao<=0)throw new RangeError("Out of range");
 return {cao,do2,boundFraction:100*(bound/cao),bound,dissolved};
}
export function initOxygenDeliveryStations(){
 document.querySelectorAll('[data-oxygen-station]').forEach(root=>{
  if(root.dataset.initialized)return;root.dataset.initialized='yes';
  const L=Number(root.dataset.l),names=['hb','sat','pao','co'],els=names.map(n=>root.querySelector('[data-'+n+']'));
  const update=()=>{
   const [hb,sat,pao,co]=els.map(el=>Number(el.value));
   const out=oxygenDeliveryValues(hb,sat,pao,co);
   names.forEach((name,i)=>root.querySelector('[data-'+name+'-value]').textContent=String(els[i].value));
   root.querySelector('[data-cao]').textContent=out.cao.toFixed(2);
   root.querySelector('[data-do]').textContent=out.do2.toFixed(0);
   root.querySelector('[data-bound-content]').textContent=out.bound.toFixed(2);
   root.querySelector('[data-dissolved-content]').textContent=out.dissolved.toFixed(2);
   root.querySelector('[data-bound-bar]').style.width=out.boundFraction.toFixed(2)+'%';
   root.querySelector('[data-dissolved-bar]').style.width=(100-out.boundFraction).toFixed(2)+'%';
   root.querySelector('[data-bound-fraction]').textContent=out.boundFraction.toFixed(1)+'% '+ t(L,'O₂, связанного с Hb','Hb-bound O₂','Hb-мен байланысқан O₂');
  };
  els.forEach(el=>el.addEventListener('input',update));update();
 });
}

export function oxygenStudyGuide(L){
 return '<section class="lesson-card" data-oxygen-study-guide><h3>'+t(L,'Порядок выполнения лабораторий','Laboratory study sequence','Зертханаларды орындау реті')+'</h3><ol>'+
 '<li>'+t(L,'Основная модель (ниже): независимо измените Hb, SaO₂, PaO₂, CO. Сначала рассчитайте CaO₂ и DO₂; затем уменьшите Hb до 8 г/дл при неизменной сатурации. Это изолированный учебный эксперимент.','Core model (below): vary Hb, SaO₂, PaO₂ and CO independently. Calculate CaO₂ and DO₂, then reduce Hb to 8 g/dL at unchanged saturation. This is an isolated teaching experiment.','Негізгі модельде (төменде) Hb, SaO₂, PaO₂ және CO-ны тәуелсіз өзгертіңіз. CaO₂ мен DO₂ есептеп, сатурация өзгермегенде Hb-ны 8 г/дл-ге азайтыңыз. Бұл оқшауланған оқу тәжірибесі.')+'</li>'+
 '<li>'+t(L,'Дополнительная модель кривой Hb–O₂: измените P50 и PaO₂; SaO₂ вычисляется по уравнению Хилла (n = 2,7), а не вводится вручную. Поэтому значения могут отличаться от основной модели.','Supplemental Hb–O₂ curve model: vary P50 and PaO₂; SaO₂ is calculated with the Hill equation (n = 2.7), not entered manually. Outputs may therefore differ from the core model.','Қосымша Hb–O₂ қисығы моделінде P50 мен PaO₂-ні өзгертіңіз; SaO₂ қолмен енгізілмей, Хилл теңдеуімен (n = 2,7) есептеледі. Сондықтан нәтиже негізгі модельден өзгеше болуы мүмкін.')+'</li>'+
 '<li>'+t(L,'Дополнительный числовой калькулятор: воспроизведите те же входные значения основной модели для проверки расчёта.','Supplemental numerical calculator: repeat the same core-model inputs to cross-check the calculation.','Қосымша сандық калькулятор: есептеуді тексеру үшін негізгі модельдің дәл сол бастапқы мәндерін енгізіңіз.')+'</li></ol>'+
 '<p>'+t(L,'Единое приближение для учебных расчётов: 1,34 мл O₂/г Hb и 0,003 мл O₂/(дл·мм рт. ст.). При Hb=15, SaO₂=98%, PaO₂=100 и CO=5: CaO₂=20,00 мл/дл, DO₂≈1000 мл/мин; при Hb=8: 10,81 и 540.','Shared teaching approximation: 1.34 mL O₂/g Hb and 0.003 mL O₂/(dL·mmHg). With Hb=15, SaO₂=98%, PaO₂=100 and CO=5: CaO₂=20.00 mL/dL, DO₂≈1000 mL/min; at Hb=8: 10.81 and 540.','Оқу есептеріне ортақ жуықтау: 1,34 мл O₂/г Hb, 0,003 мл O₂/(дл·мм сын. бағ.). Hb=15, SaO₂=98%, PaO₂=100, CO=5 кезінде CaO₂=20,00 мл/дл, DO₂≈1000 мл/мин; Hb=8 кезінде 10,81 және 540.')+'</p></section>';
}
