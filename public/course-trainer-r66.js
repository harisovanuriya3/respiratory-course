import {courseQuestions,supplementalQuestions} from './course-assessment-bank.js';
import {theoryQuestionsR66} from './theory-question-bank-r66.js';
import {evidenceR66,topicEvidenceR66} from './theory-evidence-r66.js';
import {modules} from './content.js';
const T=(L,ru,en,kz)=>[ru,en,kz][L],esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const langFor=L=>['RU','EN','KZ'][L];
const norm=s=>String(s).normalize('NFKC').replace(/\s+/g,' ').trim();
const category=q=>q.meta||q.kind==='calculation'||q.options.filter(x=>/^[-+]?\d+([.,]\d+)?\s*(?:[а-яa-z%/]|$)/iu.test(x[0].trim())).length>=2||/чему равна|рассчитайте|вычислите|во сколько раз|вдвое.*(как|что)|с \d+ до \d+/i.test(q.q[0])?'calculation':'theory';
function inferredLevel(q){
 if(q.meta)return ['calculation','comparison'].includes(q.kind)?2:3;
 if(['prediction','limitation','interpretation','experimental-design','error-analysis'].includes(q.kind))return 3;
 if(['mechanism','sequence','comparison','application'].includes(q.kind)||category(q)==='calculation')return 2;
 if(/пациент|какой вывод|наблюдени|изолирован|у двух|у одного|несмотря|одновременн/i.test(q.q[0]))return 3;
 if(/^(почему|как измен|как влияет|как связ|как объяс|чем отличается|какое изменение|что произойд)/i.test(q.q[0]))return 2;
 return 1;
}
export function trainerPool(mid=0){
 const result=[];
 for(const module of mid?[mid]:Array.from({length:25},(_,i)=>i+1)){
  const prior=[...courseQuestions(module,'tests'),...supplementalQuestions(module,'tests')];
  const seen=new Set();
  for(const [i,item] of prior.entries()){
   const key=norm(item.q[0]);if(seen.has(key))continue;seen.add(key);
   result.push({...item,id:'legacy-'+module+'-'+i,module,level:inferredLevel(item),levelEstimated:true,category:category(item),original:true});
  }
  for(const item of theoryQuestionsR66[module]){
   const key=norm(item.q[0]);if(seen.has(key))throw Error('New duplicate prompt '+item.id);seen.add(key);
   result.push({...item,category:'theory',original:false,levelEstimated:false});
  }
 }
 return result;
}
export function filterTrainerPool(items,{type='all',level='all',mode='practice'}={}){
 return items.filter(x=>(mode!=='written'||!x.original)&&(type==='all'||x.category===type)&&(level==='all'||Number(level)===x.level));
}
export function shuffle(items,random=Math.random){const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function selectTrainerItems(items,count,type='all',random=Math.random){
 const n=Math.min(Math.max(0,Number(count)||0),items.length);
 if(type!=='all'||n===items.length)return shuffle(items,random).slice(0,n);
 // In a mixed attempt prefer two theory questions per one computational/model question
 // when both types are available; unused slots are filled from the other category.
 const theory=shuffle(items.filter(x=>x.category==='theory'),random),calc=shuffle(items.filter(x=>x.category==='calculation'),random);
 const tn=Math.min(theory.length,Math.ceil(n*2/3)),cn=Math.min(calc.length,n-tn);
 return shuffle([...theory.slice(0,tn),...calc.slice(0,cn),...shuffle([...theory.slice(tn),...calc.slice(cn)],random).slice(0,n-tn-cn)],random);
}
export function trainerScore(items,answers){const correct=items.reduce((n,item,i)=>n+(answers[i]===item.answer?1:0),0);return {correct,total:items.length,percent:items.length?Math.round(100*correct/items.length):0};}
const levelNames=[null,['Базовый','Basic','Базалық'],['Средний','Intermediate','Орташа'],['Продвинутый','Advanced','Жоғары']];
export function enhancedTrainer(mid,L){
 const t=(...x)=>T(L,...x),sel=(value,text)=>'<option value="'+value+'">'+esc(text)+'</option>';
 return '<section class="lesson-card r66-trainer" data-r66-trainer="'+mid+'" data-lang="'+L+'"><h3>'+t('Расширенный тренажёр: теория и расчёты','Extended practice: theory and calculations','Кеңейтілген жаттықтырғыш: теория және есептер')+'</h3><p>'+t('Выберите формат, тип и сложность задач. Основные 20 заданий и дополнительные прежние задания сохранены отдельно.','Choose the format, question type and difficulty. The original 20 questions and additional earlier questions remain separate.','Пішінді, тапсырма түрін және күрделілігін таңдаңыз. Бастапқы 20 тапсырма мен қосымша бұрынғы тапсырмалар бөлек сақталған.')+'</p><div class="r66-settings">'+(!mid?'<label>'+t('Модуль','Module','Модуль')+'<select data-r66-module>'+sel('0',t('Все 25 модулей','All 25 modules','Барлық 25 модуль'))+modules.map(m=>sel(m.id,m.id+'. '+m.title[L])).join('')+'</select></label>':'')+
 '<label>'+t('Тип заданий','Question type','Тапсырма түрі')+'<select data-r66-type>'+sel('all',t('Смешанные (теория и расчёты)','Mixed (theory and calculations)','Аралас (теория және есептер)'))+sel('theory',t('Только теория','Theory only','Тек теория'))+sel('calculation',t('Расчётные и модельные','Calculations and models','Есептеу және модельдер'))+'</select></label>'+
 '<label>'+t('Уровень сложности','Difficulty','Күрделілік деңгейі')+'<select data-r66-level>'+sel('all',t('Все уровни','All levels','Барлық деңгей'))+[1,2,3].map(i=>sel(i,levelNames[i][L])).join('')+'</select></label>'+
 '<label>'+t('Режим оценивания','Assessment mode','Бағалау режимі')+'<select data-r66-mode>'+sel('practice',t('Обучение — обратная связь сразу','Learning — immediate feedback','Оқу — бірден кері байланыс'))+sel('control',t('Контроль — результат в конце','Assessment — feedback at end','Бақылау — соңында нәтиже'))+sel('written',t('Устный / письменный разбор — самооценка','Oral / written reasoning — self-assessment','Ауызша / жазбаша талдау — өзіндік бағалау'))+'</select></label>'+
 '<label>'+t('Число заданий','Number of questions','Тапсырма саны')+'<select data-r66-count>'+[5,10,15,20].map(i=>sel(i,i)).join('')+sel('all',t('Все доступные','All available','Барлық қолжетімді'))+'</select></label></div><p data-r66-available role="status"></p><p class="r66-note">'+t('Уровни прежних вопросов ориентировочные, по виду задачи; новые вопросы размечены методически. Не являются психометрически валидированными.','Earlier item levels are indicative, based on task type; new items have instructional levels. They are not psychometrically validated.','Бұрынғы сұрақ деңгейлері тапсырма түріне негізделген бағдар; жаңа сұрақтар әдістемелік деңгейге бөлінген. Психометриялық тексеруден өтпеген.')+'</p><button type="button" data-r66-start>'+t('Начать новую попытку','Start a new attempt','Жаңа әрекетті бастау')+'</button><div data-r66-area></div></section>';
}
export function initEnhancedTrainer(){
 for(const root of document.querySelectorAll('[data-r66-trainer]')){
  if(root.dataset.ready)continue;root.dataset.ready='1';
  const fixed=Number(root.dataset.r66Trainer),L=Number(root.dataset.lang),t=(...x)=>T(L,...x),$=s=>root.querySelector(s),area=$('[data-r66-area]'),key='respiratory-r66-trainer-v1:'+fixed+':'+L;
  const pool=trainerPool(fixed),byId=new Map(pool.map(x=>[x.id,x]));let state=null;
  const getConfig=()=>({module:fixed||Number($('[data-r66-module]').value),type:$('[data-r66-type]').value,level:$('[data-r66-level]').value,mode:$('[data-r66-mode]').value,count:$('[data-r66-count]').value});
  const filtered=()=>{const c=getConfig();return filterTrainerPool(pool.filter(x=>!c.module||x.module===c.module),c);};
  const availability=()=>{const c=getConfig();$('[data-r66-type]').disabled=c.mode==='written';if(c.mode==='written')$('[data-r66-type]').value='theory';const found=filtered();const th=found.filter(x=>x.category==='theory').length;
   $('[data-r66-available]').textContent=t('Доступно: '+found.length+' · теория '+th+' · расчёты/модели '+(found.length-th),'Available: '+found.length+' · theory '+th+' · calculations/models '+(found.length-th),'Қолжетімді: '+found.length+' · теория '+th+' · есеп/модель '+(found.length-th));$('[data-r66-start]').disabled=!found.length;
  };
  const persist=()=>{try{localStorage.setItem(key,JSON.stringify(state));}catch{}};
  const valid=s=>s&&['practice','control','written'].includes(s.mode)&&Array.isArray(s.ids)&&s.ids.length>0&&new Set(s.ids).size===s.ids.length&&s.ids.every(id=>byId.has(id))&&Array.isArray(s.orders)&&s.orders.length===s.ids.length&&s.orders.every(o=>Array.isArray(o)&&o.length===4&&[0,1,2,3].every(i=>o.includes(i)))&&Number.isInteger(s.index)&&s.index>=0&&s.index<s.ids.length&&typeof s.finished==='boolean'&&Array.isArray(s.answers)&&s.answers.length===s.ids.length&&s.answers.every(a=>a===null||[0,1,2,3].includes(a))&&Array.isArray(s.revealed)&&s.revealed.length===s.ids.length&&s.revealed.every(v=>typeof v==='boolean')&&Array.isArray(s.notes)&&s.notes.length===s.ids.length&&s.notes.every(x=>typeof x==='string'&&x.length<=10000)&&Array.isArray(s.ratings)&&s.ratings.length===s.ids.length&&s.ratings.every(r=>Array.isArray(r)&&r.length===3&&r.every(x=>x===null||[0,1,2].includes(x)));
  try{const s=JSON.parse(localStorage.getItem(key)||'null');if(valid(s))state=s;}catch{}
  const typeLabel=item=>item.category==='theory'?t('Теория','Theory','Теория'):t('Расчёт / модель','Calculation / model','Есеп / модель');
  const sourceLink=item=>{const src=item.reference||evidenceR66[topicEvidenceR66[item.module][0]];return '<a href="'+esc(src.url)+'" target="_blank" rel="noopener noreferrer">'+(item.reference?t('Источник принципа: ','Principle source: ','Қағида дереккөзі: '):t('Тематическое чтение (не прямая цитата): ','Topic reading (not a direct citation): ','Тақырып бойынша оқу (тікелей дәйексөз емес): '))+esc(src.title)+'</a>';};
  const topicLinks=item=>'<p class="r66-topic-links">'+sourceLink(item)+' · <a href="/modules/'+item.module+'/theory?lang='+langFor(L)+'">'+t('Теория модуля','Module theory','Модуль теориясы')+'</a> · <a href="/modules/'+item.module+'/media?lang='+langFor(L)+'">'+t('Медиа','Media','Медиа')+'</a></p>';
  const rubricNames=[t('Физиологический вывод','Physiological conclusion','Физиологиялық қорытынды'),t('Механизм и причинная связь','Mechanism and causal link','Механизм және себептік байланыс'),t('Точность терминов и условий','Accuracy of terms and conditions','Терминдер мен шарттардың дәлдігі')];
  const feedback=(item,i)=>'<div class="assessment-feedback '+(state.mode==='written'?'':state.answers[i]===item.answer?'assessment-correct':'assessment-incorrect')+'"><p><strong>'+ (state.mode==='written'?t('Эталонный вариант','Model answer','Үлгі жауап'):state.answers[i]===item.answer?t('Верно','Correct','Дұрыс'):t('Неверно','Incorrect','Қате'))+'</strong></p><p>'+t('Правильный ответ: ','Correct answer: ','Дұрыс жауап: ')+esc(item.options[item.answer][L])+'</p><p>'+esc(item.explain[L])+'</p>'+topicLinks(item)+'</div>';
  const render=()=>{
   if(!state){area.innerHTML='';return;}
   const items=state.ids.map(id=>byId.get(id)),i=state.index,item=items[i],written=state.mode==='written',control=state.mode==='control';
   if(state.finished){
    const score=trainerScore(items,state.answers),total=state.ratings.flat().reduce((a,b)=>a+(b||0),0);
    const scoreText=written?t('Самооценка: '+total+' из '+items.length*6+' баллов','Self-assessment: '+total+' of '+items.length*6+' points','Өзіндік бағалау: '+total+' / '+items.length*6+' балл'):t('Результат: '+score.correct+' / '+score.total+' · '+score.percent+'%','Result: '+score.correct+' / '+score.total+' · '+score.percent+'%','Нәтиже: '+score.correct+' / '+score.total+' · '+score.percent+'%');
    const breakdown=written?'': ['theory','calculation'].map(type=>{const sub=items.map((q,j)=>({q,j})).filter(x=>x.q.category===type);return sub.length?'<li>'+typeLabel({category:type})+': '+sub.filter(x=>state.answers[x.j]===x.q.answer).length+'/'+sub.length+'</li>':'';}).join('');
    area.innerHTML='<section class="r66-result"><h4>'+scoreText+'</h4>'+(written?'<p>'+t('Это ручная самооценка, не оценка преподавателя или ИИ.','This is manual self-assessment, not instructor or AI grading.','Бұл қолмен өзіндік бағалау, оқытушы не ЖИ бағасы емес.')+'</p>':'<ul>'+breakdown+'</ul>')+items.map((q,j)=>'<details><summary>'+ (j+1)+'. '+esc(q.q[L])+'</summary>'+(written?'<p>'+t('Ваш ответ: ','Your response: ','Жауабыңыз: ')+esc(state.notes[j])+'</p>':'<p>'+t('Ваш ответ: ','Your answer: ','Жауабыңыз: ')+esc(q.options[state.answers[j]]?.[L]||'—')+'</p>')+feedback(q,j)+'</details>').join('')+'</section>';return;
   }
   const locked=state.revealed[i],type=typeLabel(item),level=levelNames[item.level][L],meta=(fixed?'':t('Модуль ','Module ','Модуль ')+item.module+' · ')+type+' · '+level+(item.levelEstimated?'*':'');
   area.innerHTML='<fieldset class="assessment-question r66-question"><legend tabindex="-1"><strong>'+ (i+1)+' / '+items.length+' · '+esc(meta)+'</strong><span class="assessment-prompt">'+esc(item.q[L])+'</span></legend>'+
   (written?'<label>'+t('Сформулируйте ответ самостоятельно (можно диктовать)','Write or dictate your own explanation','Өз түсіндірмеңізді жазыңыз не диктант жасаңыз')+'<textarea data-r66-note rows="4" maxlength="10000" '+(locked?'readonly':'')+'>'+esc(state.notes[i])+'</textarea></label>':
    state.orders[i].map(j=>'<label class="assessment-option"><input type="radio" name="r66-'+fixed+'-'+i+'" value="'+j+'" '+(state.answers[i]===j?'checked ':'')+(locked?'disabled':'')+'><span>'+esc(item.options[j][L])+'</span></label>').join(''))+
   (!control&&!locked?'<button type="button" data-r66-check>'+t(written?'Сравнить с эталоном':'Проверить ответ',written?'Compare with model':'Check answer',written?'Үлгімен салыстыру':'Жауапты тексеру')+'</button>':'')+
   (locked?feedback(item,i):'')+
   (written&&locked?'<div class="r66-rubric"><h5>'+t('Самооценка (0 — нет, 1 — частично, 2 — полно)','Self-assessment (0 absent, 1 partial, 2 complete)','Өзіндік бағалау (0 жоқ, 1 жартылай, 2 толық)')+'</h5>'+rubricNames.map((name,k)=>'<label>'+esc(name)+'<select data-r66-rating="'+k+'"><option value="">—</option>'+[0,1,2].map(n=>'<option value="'+n+'" '+(state.ratings[i][k]===n?'selected':'')+'>'+n+'</option>').join('')+'</select></label>').join('')+'</div>':'')+
   '<p data-r66-status role="status" aria-live="polite"></p><button type="button" data-r66-next '+(!control&&!locked?'disabled':'')+'>'+(i===items.length-1?t('Завершить и получить итог','Finish and review','Аяқтау және қорытынды'):t('Следующее задание','Next question','Келесі тапсырма'))+'</button></fieldset>';
  };
  root.addEventListener('change',e=>{
   if(e.target.matches('.r66-settings select')){availability();return;}
   if(!state||state.finished)return;
   if(e.target.matches('.r66-question input[type="radio"]')&&!state.revealed[state.index]){state.answers[state.index]=Number(e.target.value);persist();}
   if(e.target.matches('[data-r66-rating]')){state.ratings[state.index][Number(e.target.dataset.r66Rating)]=e.target.value===''?null:Number(e.target.value);persist();}
  });
  root.addEventListener('input',e=>{if(state&&!state.finished&&!state.revealed[state.index]&&e.target.matches('[data-r66-note]')){state.notes[state.index]=e.target.value.slice(0,10000);persist();}});
  root.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
   if(b.hasAttribute('data-r66-start')){
    const c=getConfig(),available=filtered(),count=c.count==='all'?available.length:Number(c.count),items=selectTrainerItems(available,count,c.type);
    if(!items.length)return;
    state={mode:c.mode,ids:items.map(x=>x.id),orders:items.map(()=>shuffle([0,1,2,3])),index:0,answers:items.map(()=>null),notes:items.map(()=>''),revealed:items.map(()=>false),ratings:items.map(()=>[null,null,null]),finished:false};
    persist();render();area.querySelector('legend')?.focus();return;
   }
   if(!state||state.finished)return;const i=state.index,status=$('[data-r66-status]');
   if(b.hasAttribute('data-r66-check')){
    if(state.mode==='control'||state.revealed[i])return;
    if(state.mode==='written'?state.notes[i].trim().length<20:state.answers[i]===null){status.textContent=state.mode==='written'?t('Сначала запишите содержательный ответ (не менее 20 символов).','Write a meaningful answer first (at least 20 characters).','Алдымен мазмұнды жауап жазыңыз (кемінде 20 таңба).'):t('Выберите вариант ответа.','Choose an answer.','Жауап нұсқасын таңдаңыз.');return;}
    state.revealed[i]=true;persist();render();return;
   }
   if(b.hasAttribute('data-r66-next')){
    if(state.mode==='control'&&state.answers[i]===null){status.textContent=t('Выберите вариант перед переходом.','Choose an option before continuing.','Өтпес бұрын нұсқаны таңдаңыз.');return;}
    if(state.mode!=='control'&&!state.revealed[i])return;
    if(state.mode==='written'&&state.ratings[i].some(v=>v===null)){status.textContent=t('Оцените все три критерия.','Rate all three criteria.','Үш критерийді де бағалаңыз.');return;}
    if(state.mode==='control')state.revealed[i]=true;
    if(i===state.ids.length-1)state.finished=true;else state.index++;
    persist();render();area.querySelector('legend')?.focus();
   }
  });
  availability();render();
 }
}
