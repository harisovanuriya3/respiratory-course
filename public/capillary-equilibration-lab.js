// Dimensionless first-order demonstration, not a patient gas-exchange model.
const t=(L,ru,en,kz)=>[ru,en,kz][L];
export function capillaryEquilibration(transit,tau){
 if(![transit,tau].every(Number.isFinite)||transit<0||tau<=0)throw new RangeError('Invalid time');
 const remaining=Math.exp(-transit/tau);
 return {remaining,closed:1-remaining};
}
const point=(time,tau)=>[52+time/1.2*320,180-150*capillaryEquilibration(time,tau).closed];
export function equilibrationPath(tau){
 return Array.from({length:121},(_,i)=>{const [x,y]=point(i/100,tau);return (i?'L':'M')+x.toFixed(2)+' '+y.toFixed(2)}).join(' ');
}
export function capillaryEquilibrationStation(L){
 return `<section class="lesson-card alveolar-ventilation-station" data-equilibration data-language-index="${L}"><h3>${t(L,'Лаборатория: время контакта крови и диффузионный резерв','Laboratory: capillary contact time and diffusion reserve','Зертхана: қанның жанасу уақыты және диффузиялық қор')}</h3>
 <p>${t(L,'Сравните скорость приближения к равновесию и время прохождения крови. Сначала сократите время контакта, затем увеличьте условную постоянную времени.','Compare the rate of approach to equilibrium and blood transit time. First shorten transit time, then increase the illustrative time constant.','Тепе-теңдікке жақындау жылдамдығы мен қанның өту уақытын салыстырыңыз. Алдымен жанасу уақытын қысқартып, кейін шартты уақыт тұрақтысын арттырыңыз.')}</p>
 <div class="vent-controls"><label>${t(L,'Время контакта t (с)','Contact time t (s)','Жанасу уақыты t (с)')} <output data-t-out>0.75</output><input data-t type="range" min="0.15" max="1.2" step="0.05" value="0.75"></label><label>${t(L,'Условная постоянная времени τ (с)','Illustrative time constant τ (s)','Шартты уақыт тұрақтысы τ (с)')} <output data-tau-out>0.15</output><input data-tau type="range" min="0.05" max="0.5" step="0.05" value="0.15"></label></div>
 <svg viewBox="0 0 400 220" role="img" aria-label="${t(L,'Приближение к равновесию во времени','Approach to equilibrium over time','Уақыт бойынша тепе-теңдікке жақындау')}" style="width:100%;max-width:650px;background:#f4f8fb;border-radius:12px;color:#213f53">
 <path d="M52 30V180H372" fill="none" stroke="#35526b" stroke-width="2"/><path d="M52 30H372M52 105H372" stroke="#c6dce9" stroke-dasharray="4 4"/><g fill="#213f53" font-size="12"><text x="8" y="33">100%</text><text x="15" y="109">50%</text><text x="30" y="183">0%</text><text x="49" y="197">0</text><text x="202" y="197">0.6</text><text x="350" y="197">1.2</text><text x="300" y="212">t (s)</text></g>
 <path data-equil-curve d="${equilibrationPath(.15)}" fill="none" stroke="#167b9c" stroke-width="3"/><circle data-equil-dot cx="${point(.75,.15)[0]}" cy="${point(.75,.15)[1]}" r="6" fill="#b83954"/></svg>
 <p aria-live="polite">${t(L,'Доля устранённого начального градиента','Fraction of initial gradient eliminated','Бастапқы градиенттің жойылған үлесі')}: <strong data-equil-closed>99.3%</strong> · ${t(L,'Остаточный градиент','Remaining gradient','Қалған градиент')}: <strong data-equil-remaining>0.7%</strong></p>
 <p>f = 1 − exp(−t/τ).</p><p>${t(L,'Условная модель первого порядка, τ не является измеренным параметром пациента. В реальности гемоглобин, переменный градиент, V/Q и рекрутирование капилляров делают перенос нелинейным. Модель не рассчитывает PaO₂, DLCO или сатурацию.','Illustrative first-order model; τ is not a measured patient parameter. Hemoglobin, changing gradients, V/Q and recruitment make actual transfer nonlinear. This model does not calculate PaO₂, DLCO or saturation.','Бірінші ретті шартты модель; τ науқаста өлшенген параметр емес. Нақты тасымал гемоглобин, өзгеретін градиент, V/Q және қылтамырлардың қосылуына байланысты сызықтық емес. Модель PaO₂, DLCO немесе қанығуды есептемейді.')}</p></section>`;
}
export function initCapillaryEquilibrationStations(){
 document.querySelectorAll('[data-equilibration]').forEach(root=>{
  if(root.dataset.initialized)return;root.dataset.initialized='yes';
  const t=root.querySelector('[data-t]'),tau=root.querySelector('[data-tau]');
  const update=()=>{const T=Number(t.value),K=Number(tau.value),v=capillaryEquilibration(T,K),xy=point(T,K);
   root.querySelector('[data-t-out]').textContent=T.toFixed(2);root.querySelector('[data-tau-out]').textContent=K.toFixed(2);
   root.querySelector('[data-equil-closed]').textContent=(100*v.closed).toFixed(1)+'%';root.querySelector('[data-equil-remaining]').textContent=(100*v.remaining).toFixed(1)+'%';
   root.querySelector('[data-equil-curve]').setAttribute('d',equilibrationPath(K));root.querySelector('[data-equil-dot]').setAttribute('cx',xy[0]);root.querySelector('[data-equil-dot]').setAttribute('cy',xy[1]);
  };t.addEventListener('input',update);tau.addEventListener('input',update);update();
 });
}
