const tr=(L,ru,en,kz)=>[ru,en,kz][L];
export function complianceValues(deltaVolume,deltaPressure){
 if(![deltaVolume,deltaPressure].every(Number.isFinite)||deltaVolume<0||deltaPressure<=0)throw new RangeError('Invalid compliance inputs');
 return {compliance:deltaVolume/deltaPressure};
}
export function complianceStation(mid,section,L,lang){
 if(mid!==5||!['theory','practice','interactive','media'].includes(section))return '';
 return '<section class="lesson-card alveolar-ventilation-station" data-compliance-station data-language-index="'+L+'"><h3>'+tr(L,'Виртуальная лаборатория: растяжимость лёгких','Virtual laboratory: lung compliance','Виртуалды зертхана: өкпе созылғыштығы')+'</h3><p>'+tr(L,'Изменяйте прирост объёма и транспульмонального давления. Рассчитайте статическую растяжимость для выбранного участка кривой давление–объём.','Adjust volume and transpulmonary pressure changes. Calculate static compliance over the selected pressure–volume segment.','Көлем мен транспульмоналдық қысым өзгерістерін реттеңіз. Қысым–көлем қисығының таңдалған бөлігі үшін статикалық созылғыштықты есептеңіз.')+'</p>'+
 '<div class="vent-controls"><label>ΔV ('+tr(L,'мл','mL','мл')+') <output data-volume-out>400</output><input type="range" data-volume min="100" max="1000" step="50" value="400"></label><label>ΔPtp ('+tr(L,'см вод. ст.','cm H₂O','см су бағ.')+') <output data-pressure-out>4</output><input type="range" data-pressure min="1" max="15" step="1" value="4"></label></div>'+
 '<div class="vent-results" aria-live="polite"><p>C = <strong data-compliance>0.100</strong> '+tr(L,'л/см вод. ст.','L/cm H₂O','л/см су бағ.')+'</p><div class="vent-bar" role="img" aria-label="'+tr(L,'Относительный комплаенс (шкала учебной модели)','Relative compliance (teaching-model scale)','Салыстырмалы комплаенс (оқу моделінің шкаласы)')+'"><span data-compliance-bar style="width:50%"></span></div></div>'+
 '<p>Cᴸ = ΔV / ΔPtp.</p><p>'+tr(L,'Рассчитывается комплаенс самого лёгкого Cᴸ = ΔV/ΔPtp, где Ptp = Palv − Ppl. Сурфактант, открытие альвеол и упругость ткани влияют на Cᴸ. Комплаенс всей дыхательной системы дополнительно зависит от грудной стенки: 1/Crs = 1/Cᴸ + 1/Ccw в локальном линейном приближении. Модель не предназначена для клинических решений.','This calculates compliance of the lung itself, Cᴸ = ΔV/ΔPtp, where Ptp = Palv − Ppl. Surfactant, alveolar recruitment and tissue elasticity affect Cᴸ. Total respiratory-system compliance also depends on the chest wall: 1/Crs = 1/Cᴸ + 1/Ccw in a local linear approximation. Not for clinical decisions.','Өкпенің өзінің комплаенсі Cᴸ = ΔV/ΔPtp есептеледі, мұнда Ptp = Palv − Ppl. Cᴸ сурфактантқа, альвеолалардың ашылуына және тін серпімділігіне тәуелді. Жалпы тыныс жүйесінің комплаенсі кеуде қабырғасына да тәуелді: жергілікті сызықтық жуықтауда 1/Crs = 1/Cᴸ + 1/Ccw. Клиникалық шешімге арналмаған.')+'</p>'+
 '<p><a href="/modules/5/theory?lang='+lang+'">'+tr(L,'Теория','Theory','Теория')+'</a> · <a href="/media-library?lang='+lang+'">'+tr(L,'Медиатека','Media library','Медиатека')+'</a></p></section>';
}
export function initComplianceStations(){
 document.querySelectorAll('[data-compliance-station]').forEach(root=>{
  if(root.dataset.initialized)return;root.dataset.initialized='yes';
  const volume=root.querySelector('[data-volume]'),pressure=root.querySelector('[data-pressure]');
  const update=()=>{
   const v=Number(volume.value),p=Number(pressure.value),result=complianceValues(v/1000,p);
   root.querySelector('[data-volume-out]').textContent=String(v);
   root.querySelector('[data-pressure-out]').textContent=String(p);
   root.querySelector('[data-compliance]').textContent=result.compliance.toFixed(3);
   root.querySelector('[data-compliance-bar]').style.width=Math.min(100,result.compliance*500).toFixed(1)+'%';
  };
  volume.addEventListener('input',update);pressure.addEventListener('input',update);update();
 });
}
