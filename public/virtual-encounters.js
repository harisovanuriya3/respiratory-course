import {optimizePageMedia} from './mobile-media-r716.js';
import {chooseSpeechVoice,speechPitch,speechVoiceStorage} from './course-speech.js';
import {stopLecturerVideos} from './lecturer-video-r69.js';
import {encounterPatients} from './virtual-encounter-data.js';
import {patientById,createEncounter,performEncounterAction,encounterFrame,encounterReview,finishEncounter,serializeEncounter,restoreEncounter,encounterAction} from './virtual-encounter-engine.js';
const A=s=>s.split('|');
const words={
 title:A('Пять виртуальных пациентов|Five virtual patients|Бес виртуалды пациент'),
 intro:A('Проведите приём: разговаривайте, осматривайте, запрашивайте исследования, принимайте решения и оценивайте ответ. История ваших действий влияет на ход сценария.|Conduct an encounter: interview, examine, request investigations, decide and reassess. Your sequence of actions changes the scenario.|Қабылдау өткізіңіз: сөйлесіңіз, қараңыз, зерттеу сұраңыз, шешім қабылдап, жауапты бағалаңыз. Әрекет реті сценарийді өзгертеді.'),
 notice:A('Все персонажи и показатели вымышлены. Темп и изменения состояния учебные; это не прогноз ответа реального пациента. Действуйте в роли студента с клиническим руководителем.|All characters and findings are fictional. Timing and state changes are educational, not predictions for real patients. Act as a student with a clinical supervisor.|Барлық кейіпкер мен көрсеткіштер ойдан алынған. Уақыт пен күй өзгерісі оқу үшін, нақты пациентке болжам емес. Клиникалық жетекшісі бар студент ретінде әрекет етіңіз.'),
 old:A('Сохранённые клинические задачи|Preserved clinical cases|Сақталған клиникалық есептер'),
 open:A('Начать / продолжить приём|Start / resume encounter|Қабылдауды бастау / жалғастыру'),
 gallery:A('К пяти пациентам|Back to five patients|Бес пациентке оралу'),
 history:A('Диалог|Interview|Сұхбат'),exam:A('Осмотр и повторная оценка|Examination and reassessment|Қарау және қайта бағалау'),tests:A('Исследования|Investigations|Зерттеулер'),care:A('Решения и помощь|Decisions and care|Шешімдер мен көмек'),
 steps:A('Условные шаги приёма|Illustrative encounter steps|Қабылдаудың шартты қадамдары'),
 speak:A('Озвучить реплику|Read the patient’s reply|Пациент жауабын дыбыстау'),noVoice:A('Голос этого языка недоступен; прочитайте текст.|No voice for this language; text remains available.|Бұл тілдің дауысы жоқ; мәтінді оқыңыз.'),
 portrait:A('Учебный синтетический портрет, не фотография пациента|Synthetic teaching portrait, not a patient photograph|Оқу синтетикалық портреті, пациент фотосы емес'),
 rr:A('ЧД /мин|RR /min|ТЖ /мин'),hr:A('Пульс /мин|Pulse /min|Пульс /мин'),bp:A('АД мм рт. ст.|BP mmHg|АҚ мм сын. бағ.'),
 baseline:A('Жалоба при поступлении|Presenting complaint|Бастапқы шағым'),
 stateInitial:A('Исходное состояние|Initial state|Бастапқы күй'),stateWorse:A('Учебная ветвь ухудшения|Deterioration branch|Нашарлау оқу тармағы'),stateSupported:A('Помощь / план организованы; наблюдение продолжается|Support / plan arranged; observation continues|Көмек / жоспар ұйымдастырылды; бақылау жалғасады'),stateMasked:A('Оксигенация не равна устранению причины|Oxygenation does not establish resolution|Оксигенация себептің жойылуын білдірмейді'),
 recheck:A('Повторно оценить пациента|Reassess the patient|Пациентті қайта бағалау'),
 wait:A('Отложить активные действия|Defer active action|Белсенді әрекетті кейінге қалдыру'),
 waited:A('Прошло несколько условных шагов. Проверьте пациента и приоритеты.|Several illustrative steps passed. Review the patient and priorities.|Бірнеше шартты қадам өтті. Пациент пен басымдықтарды қайта қараңыз.'),
 pending:A('Сначала необходимо: |First complete: |Алдымен орындаңыз: '),
 acquired:A('Получено / выполнено|Obtained / completed|Алынды / орындалды'),
 hypothesis:A('Рабочая гипотеза|Working hypothesis|Жұмыс гипотезасы'),choose:A('Пока не определена|Not yet decided|Әзірше анықталмады'),
 reasoning:A('Передача пациента: механизм, приоритет и ограничения вывода|Handover: mechanism, priority and limits of inference|Пациентті тапсыру: механизм, басымдық және қорытынды шектеулері'),
 privacy:A('Записи остаются в этом браузере. Не вводите сведения о реальных пациентах.|Notes stay in this browser. Do not enter real patient information.|Жазбалар осы браузерде қалады. Нақты пациент деректерін енгізбеңіз.'),
 finish:A('Завершить приём и получить разбор|Finish encounter and review|Қабылдауды аяқтап, талдауды көру'),
 resume:A('Вернуться к приёму|Return to encounter|Қабылдауға оралу'),
 review:A('Разбор приёма|Encounter review|Қабылдау талдауы'),
 evidence:A('Собраны ключевые сведения|Key evidence obtained|Негізгі деректер жиналды'),
 hypothesisCheck:A('Рабочая гипотеза соответствует сценарию|Hypothesis fits the scenario|Гипотеза сценарийге сәйкес'),
 management:A('Организована подходящая помощь / врачебный маршрут|Appropriate support / clinician-led pathway arranged|Тиісті көмек / дәрігерлік маршрут ұйымдастырылған'),
 reassessment:A('Повторная оценка после помощи|Reassessment after support|Көмектен кейін қайта бағалау'),
 priority:A('Соблюдён учебный приоритет срочной помощи|Urgent-care learning priority met|Шұғыл көмектің оқу басымдығы сақталған'),
 priorityHint:A('В острых сценариях помощь организуют в начале приёма, не откладывая ради полного обследования. Порог условных шагов — правило тренажёра, не медицинский таймер.|In acute scenarios arrange support early rather than waiting for a complete workup. The step threshold is a teaching rule, not a clinical timer.|Жедел сценарийде толық тексеруді күтпей, көмекті қабылдау басында ұйымдастырады. Шартты қадам шегі — тренажёр ережесі, медициналық таймер емес.'),
 checklist:A('Выполнено этапов; это не оценка допуска к клинической практике|Completed learning steps; not a clinical competency certification|Орындалған оқу кезеңдері; клиникалық тәжірибеге жіберу бағасы емес'),
 reflection:A('Текст обоснования сохраняется для преподавателя и не оценивается автоматически.|Reasoning is retained for the teacher and is not automatically graded.|Негіздеме оқытушыға сақталады және автоматты бағаланбайды.'),
 missing:A('Что ещё уточнить: |Still needed: |Әлі нақтылау қажет: '),
 actual:A('Гипотеза учебного сценария: |Scenario hypothesis: |Оқу сценарийінің гипотезасы: '),
 log:A('Журнал решений|Decision log|Шешімдер журналы'),
 export:A('Скачать журнал приёма (.txt)|Download encounter log (.txt)|Қабылдау журналын жүктеу (.txt)'),
 reset:A('Начать этот сценарий заново|Restart this encounter|Осы сценарийді қайта бастау'),
 confirm:A('Удалить только ход этого нового сценария и его заметку? Старые задачи и записи учебника сохранятся.|Clear only this new encounter and its note? Existing course cases and notes remain.|Тек осы жаңа сценарийдің барысы мен жазбасын өшіру керек пе? Бұрынғы есептер мен оқулық жазбалары сақталады.'),
 storage:A('Сохранение в браузере недоступно. Перед уходом скачайте журнал.|Browser saving is unavailable. Download the log before leaving.|Браузерде сақтау қолжетімсіз. Кетер алдында журналды жүктеңіз.'),
 done:A('Да|Yes|Иә'),notDone:A('Нужно дополнить|Needs work|Толықтыру қажет'),
 repeat:A('Повторить|Repeat|Қайталау'),empty:A('Пока действий нет. Выберите, что спросить или сделать.|No actions yet. Choose what to ask or do.|Әзірше әрекет жоқ. Не сұрауды немесе істеуді таңдаңыз.')
};
const diagnoses={obstruction:A('Бронхиальная обструкция|Airway obstruction|Бронх обструкциясы'),anemia:A('Анемическое снижение содержания O₂|Anemic reduction in O₂ content|Анемиядан O₂ мөлшерінің азаюы'),embolism:A('Подозрение на тромбоэмболию лёгочной артерии|Suspected pulmonary embolism|Өкпе артериясының тромбоэмболиясына күдік'),hypoventilation:A('Лекарственно-ассоциированная гиповентиляция|Medication-associated hypoventilation|Дәрімен байланысты гиповентиляция'),osa:A('Обструктивные события во сне|Obstructive sleep events|Ұйқыдағы обструктивті оқиғалар')};
const e=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const w=(key,L)=>words[key][L];
const url=(id,lang)=>'/patients/simulation?lang='+lang+'&patient='+encodeURIComponent(id);
export function encounterModuleLink(mid,section,L,lang){
 const patient=encounterPatients.find(p=>p.module===mid);
 return section==='virtual-patient'&&patient?`<section class="vp-launch"><h2>${w('title',L)}</h2><p>${e(patient.title[L])}</p><a class="button" href="${url(patient.id,lang)}">${w('open',L)}</a></section>`:'';
}
export function virtualPatientPage(L,lang){
 return `<main id="main" class="vp-page wrap"><p><a href="/patients?lang=${lang}">${w('old',L)}</a></p><h1>${w('title',L)}</h1><p>${w('intro',L)}</p><p class="vp-notice">${w('notice',L)}</p><div data-virtual-encounters data-language="${L}"></div></main>`;
}
function actionLabel(a,L){return a.label?.[L]||w(a.id,L);}
function replyFor(event,state,L){
 const p=patientById(state.id),a=encounterAction(state.id,event.id);
 if(!event.ready)return w('pending',L)+(a.requires||[]).map(id=>actionLabel(encounterAction(state.id,id),L)).join('; ');
 if(event.id==='wait')return w('waited',L);
 if(event.id==='recheck')return `${w('recheck',L)}: ${event.snapshot.rr}/min · SpO₂ ${event.snapshot.spo2}% · ${event.snapshot.bp} mmHg. ${event.snapshot.speech[L]}`;
 return (a.replyStates?.[event.snapshot.branch]||a.reply)[L];
}
// Reconstruct snapshots from the action sequence, not from editable cached vitals.
function logRows(state){let cursor=createEncounter(state.id);return state.events.map(ev=>{cursor=performEncounterAction(cursor,ev.id);return {...ev,snapshot:encounterFrame(cursor)};});}
export function encounterLogText(state,L){
 const p=patientById(state.id),review=encounterReview(state);
 return [p.name[L],p.title[L],w('notice',L),'',...logRows(state).map(ev=>`${ev.at}. ${actionLabel(encounterAction(state.id,ev.id),L)}\n${replyFor(ev,state,L)}`),'',w('hypothesis',L)+': '+(diagnoses[state.hypothesis]?.[L]||w('choose',L)),w('reasoning',L)+': '+state.reasoning,w('reflection',L),state.finished?`${w('checklist',L)}: ${review.completed}/${review.total}`:'',...p.sources.map(([title,link])=>title+' '+link)].join('\n');
}
export function initVirtualEncounters(L,lang){
 const root=document.querySelector('[data-virtual-encounters]');if(!root)return;
 const requested=new URLSearchParams(location.search).get('patient');let p=patientById(requested),state=null,group='history',saveError=false;
 if(p){try{state=restoreEncounter(localStorage.getItem('neuro-resp-vp1:'+p.id),p.id);}catch{state=createEncounter(p.id);saveError=true;}}
 document.title=(p?p.name[L]+' · ':'')+w('title',L);
 const save=()=>{if(!state)return;try{localStorage.setItem('neuro-resp-vp1:'+state.id,serializeEncounter(state));}catch{saveError=true;}};
 const textState=()=>{const hypothesis=root.querySelector('[data-hypothesis]'),reasoning=root.querySelector('[data-reasoning]');if(hypothesis)state.hypothesis=hypothesis.value;if(reasoning)state.reasoning=reasoning.value;};
 function render(){
  if(!p){root.innerHTML=optimizePageMedia(`<div class="vp-gallery">${encounterPatients.map(x=>`<article><img src="/assets/clinical/${x.portrait}.webp" alt="${e(x.name[L])}" loading="lazy"><p class="vp-setting">${e(x.setting[L])}</p><h2>${e(x.name[L])}</h2><h3>${e(x.title[L])}</h3><p>${e(x.complaint[L])}</p><a class="button" href="${url(x.id,lang)}">${w('open',L)}</a></article>`).join('')}</div>`);return;}
  document.querySelectorAll('.languages a').forEach(a=>{const u=new URL(a.href,location.href);u.searchParams.set('patient',p.id);a.href=u.pathname+u.search;});
  const f=encounterFrame(state),events=logRows(state),last=events.at(-1),patientSpeech=last&&encounterAction(p.id,last.id).group==='history'&&last.ready?encounterAction(p.id,last.id).reply[L]:f.speech[L];
  const stateLabel=f.masked?'stateMasked':f.branch==='worse'?'stateWorse':f.branch==='supported'?'stateSupported':'stateInitial';
  const current=p.actions.filter(a=>a.group===group),extra=group==='exam'?[{id:'recheck',repeatable:true}]:group==='care'?[{id:'wait',repeatable:true}]:[];
  const tabs=['history','exam','tests','care'].map(g=>`<button type="button" data-group="${g}" aria-pressed="${g===group}">${w(g,L)}</button>`).join('');
  const actions=[...current,...extra].map(a=>{const used=state.done.includes(a.id),pending=(a.requires||[]).filter(id=>!state.done.includes(id));const event=[...events].reverse().find(x=>x.id===a.id);return `<article class="vp-action"><button type="button" data-action="${a.id}" ${state.finished||used&&!a.repeatable?'disabled':''}>${used&&a.repeatable?w('repeat',L)+': ':''}${e(actionLabel(a,L))}</button>${pending.length?`<small>${w('pending',L)}${pending.map(id=>e(actionLabel(encounterAction(p.id,id),L))).join('; ')}</small>`:''}${event?`<div class="vp-result"><small>${w('steps',L)}: ${event.at}</small>${e(replyFor(event,state,L))}</div>`:''}</article>`;}).join('');
  const summary=state.finished?reviewHtml():'';
  root.innerHTML=optimizePageMedia(`<p><a href="/patients/simulation?lang=${lang}">← ${w('gallery',L)}</a> · <a href="/modules/${p.module}/theory?lang=${lang}">${L===0?'Теория':L===1?'Theory':'Теория'} ${p.module}</a></p>
  <div class="vp-layout"><aside class="vp-person"><div class="vp-portrait"><img src="/assets/clinical/${p.portrait}.webp" alt="${e(p.name[L])}" style="--vp-breath:${Math.max(1,60/f.rr).toFixed(2)}s"><span class="vp-live" aria-hidden="true"></span></div><small>${w('portrait',L)}</small><h2>${e(p.name[L])}</h2><p>${e(p.setting[L])}</p><p class="vp-status ${f.branch==='worse'?'vp-danger':''}">${w(stateLabel,L)}</p><div class="vp-vitals"><span>${w('rr',L)}<b>${f.rr}</b></span><span>${w('hr',L)}<b>${f.hr}</b></span><span>SpO₂<b>${f.spo2}%</b></span><span>${w('bp',L)}<b>${f.bp}</b></span></div><blockquote>${e(patientSpeech)}</blockquote><button type="button" data-speak>${w('speak',L)}</button><small data-voice-notice></small><p>${w('steps',L)}: <strong>${state.clock}</strong></p></aside>
  <section class="vp-work"><h2>${w('baseline',L)}</h2><p>${e(p.complaint[L])}</p><nav class="vp-tabs" aria-label="${w('title',L)}">${tabs}</nav><section class="vp-actions" aria-label="${w(group,L)}">${actions}</section><p class="vp-update" role="status" tabindex="-1">${last?e(actionLabel(encounterAction(p.id,last.id),L))+': '+e(replyFor(last,state,L)):w('empty',L)}</p>
  <section class="vp-handover"><h2>${w('hypothesis',L)}</h2><label>${w('hypothesis',L)}<select data-hypothesis ${state.finished?'disabled':''}><option value="">${w('choose',L)}</option>${Object.entries(diagnoses).map(([id,label])=>`<option value="${id}" ${state.hypothesis===id?'selected':''}>${label[L]}</option>`).join('')}</select></label><label>${w('reasoning',L)}<textarea rows="4" maxlength="6000" data-reasoning ${state.finished?'readonly':''}>${e(state.reasoning)}</textarea></label><small>${w('privacy',L)}</small><button type="button" data-finish ${state.finished?'hidden':''}>${w('finish',L)}</button>${state.finished?`<button type="button" data-resume>${w('resume',L)}</button>`:''}</section>${summary}
  <details><summary>${w('log',L)} (${state.events.length})</summary><ol>${events.map(ev=>`<li><strong>${ev.at}: ${e(actionLabel(encounterAction(p.id,ev.id),L))}</strong><p>${e(replyFor(ev,state,L))}</p></li>`).join('')}</ol></details><div class="vp-tools"><button type="button" data-export>${w('export',L)}</button><button type="button" data-reset>${w('reset',L)}</button></div><p ${saveError?'':'hidden'}>${w('storage',L)}</p></section></div>`);
 }
 function reviewHtml(){
  const r=encounterReview(state),labels={evidence:'evidence',hypothesis:'hypothesisCheck',management:'management',reassessment:'reassessment',priority:'priority'};
  return `<section class="vp-review"><h2>${w('review',L)}</h2><p>${w('checklist',L)}: ${r.completed}/${r.total}</p><ul>${Object.entries(r.checks).map(([id,done])=>`<li>${done?'✓':'○'} ${w(labels[id],L)} — ${w(done?'done':'notDone',L)}</li>`).join('')}</ul>${p.critical?`<p>${w('priorityHint',L)}</p>`:''}<p>${w('actual',L)}${diagnoses[p.diagnosis][L]}</p><p>${e(p.mechanism[L])}</p>${r.missing.length?`<p>${w('missing',L)}${r.missing.map(id=>e(actionLabel(encounterAction(p.id,id),L))).join('; ')}</p>`:''}<p>${w('reflection',L)}</p><ul>${p.sources.map(([title,link])=>`<li><a href="${link}" target="_blank" rel="noopener noreferrer">${e(title)} ↗</a></li>`).join('')}</ul></section>`;
 }
 root.addEventListener('input',ev=>{if(ev.target.matches('[data-reasoning],[data-hypothesis]')){textState();save();}});
 root.addEventListener('change',ev=>{if(ev.target.matches('[data-hypothesis]')){textState();save();}});
 root.addEventListener('click',ev=>{
  const button=ev.target.closest('button');if(!button||!p)return;
  textState();
  if(button.dataset.group){group=button.dataset.group;render();root.querySelector(`[data-group="${group}"]`)?.focus();return;}
  if(button.dataset.action){state=performEncounterAction(state,button.dataset.action);save();render();root.querySelector('.vp-update')?.focus({preventScroll:true});return;}
  if(button.hasAttribute('data-finish')){state=finishEncounter(state,state.hypothesis,state.reasoning);save();render();root.querySelector('.vp-review')?.scrollIntoView({block:'nearest',behavior:'smooth'});return;}
  if(button.hasAttribute('data-resume')){state={...state,finished:false};save();render();return;}
  if(button.hasAttribute('data-reset')){if(confirm(w('confirm',L))){state=createEncounter(p.id);save();render();}return;}
  if(button.hasAttribute('data-export')){save();const blob=new Blob([encounterLogText(state,L)],{type:'text/plain;charset=utf-8'}),link=document.createElement('a');link.href=URL.createObjectURL(blob);link.download='respiratory-patient-'+p.id+'-'+lang+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),1000);return;}
  if(button.hasAttribute('data-speak')){
   const speech=window.speechSynthesis,voice=chooseSpeechVoice(speech?.getVoices()||[],L,(()=>{try{return localStorage.getItem(speechVoiceStorage(lang))||'';}catch{return '';}})());
   if(!speech||!voice){root.querySelector('[data-voice-notice]').textContent=w('noVoice',L);return;}
   const f=encounterFrame(state),last=state.events.at(-1),a=last&&encounterAction(p.id,last.id),utterance=new SpeechSynthesisUtterance(a?.group==='history'&&last.ready?a.reply[L]:f.speech[L]);utterance.voice=voice;utterance.lang=voice.lang;utterance.volume=1;utterance.pitch=speechPitch(voice);utterance.rate=1.1;stopLecturerVideos(document);speech.cancel();speech.speak(utterance);
  }
 });
 window.addEventListener('pagehide',()=>{if(state){textState();save();}window.speechSynthesis?.cancel();});
 render();
}
