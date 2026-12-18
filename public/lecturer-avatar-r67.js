import {lecturerVideo} from './lecturer-video-r69.js';
import {academicTopicText} from './academic-master-chapters.js';
import {modules} from './content.js';
import {r2Previews} from './r2-media-previews.js';
const T=(L,...texts)=>texts[L];
const e=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const lecturerPortrait='/assets/lecturer/kharissova-portrait-r67.webp';
export const lecturerMimic='/assets/lecturer/kharissova-mimic-r68.webp';
const name=['Харисова Нурия Мансуровна','Nuriya Mansurovna Kharissova','Харисова Нурия Мансуровна'];
export function lectureParts(mid,L){
 const raw=academicTopicText(mid,L).trim();if(!raw)return [];
 const locale=['ru','en','kk'][L];
 // Use sentence boundaries, without introducing novel physiological assertions.
 const parts=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(locale,{granularity:'sentence'}).segment(raw)].map(s=>s.segment.trim()).filter(Boolean):raw.match(/[^.!?]+(?:[.!?]+|$)/g)?.map(x=>x.trim()).filter(Boolean)||[raw];
 return parts;
}
export function lecturerAvatarCard(mid,L,lang){
 const t=(...a)=>T(L,...a),parts=lectureParts(mid,L),topic=modules.find(m=>m.id===mid)?.title[L];
 if(!parts.length||!topic)return '';
 const label=t('Объяснение с аватаром преподавателя','Explanation with the lecturer avatar','Оқытушы аватарымен түсіндіру');
 const reviewed=r2Previews[mid];
 return '<details class="lesson-card lecturer-avatar" data-lecturer-avatar="'+mid+'" data-lang="'+L+'" data-avatar-portrait="animated" data-avatar-demo="false"><summary class="lecturer-summary"><span class="lecturer-portrait" role="img" aria-label="'+e(name[L])+'" style="--lecturer-static:url('+lecturerPortrait+');--lecturer-mimic:url('+lecturerMimic+')"></span><span class="lecturer-title"><strong>'+label+'</strong><span>'+name[L]+'</span><small>'+t('Краткий обзор темы','Brief topic overview','Тақырыпқа қысқаша шолу')+'</small></span><span class="lecturer-chevron" aria-hidden="true">⌄</span></summary>'+
 '<div class="lecturer-panel"><p class="lecturer-disclosure">'+t('Видеофрагмент автора воспроизводится отдельно от текста. Цифровой портрет создан по фотографиям автора. Пробная мимика — покадровая анимация, не видео и не точная синхронизация губ. Озвучка синтетическая, не голос автора; доступность голосов зависит от браузера.','The supplied video clip plays separately from the text. Digital likeness based on the author’s photographs. Trial facial motion uses frames, not video or precise lip-sync. Narration is synthetic, not the author’s voice; available voices depend on the browser.','Автор ұсынған бейне үзінді мәтіннен бөлек көрсетіледі. Цифрлық бейне автор фотосуреттерінен жасалған. Сынақ мимикасы кадрлық анимация, бейне де, еріннің дәл синхрондалуы да емес. Дыбыс синтетикалық, автордың дауысы емес; дауыс браузерге тәуелді.')+'</p>'+
 '<div class="lecturer-motion-controls"><label>'+t('Вариант портрета','Portrait version','Портрет нұсқасы')+' <select data-avatar-portrait-select><option value="animated">'+t('Анимированный (новый)','Animated (new)','Анимациялық (жаңа)')+'</option><option value="static">'+t('Предыдущий (статический)','Previous (still)','Алдыңғы (қозғалыссыз)')+'</option></select></label><button type="button" data-avatar-demo-button aria-pressed="false">'+t('Показать мимику (без звука)','Preview facial movement (silent)','Мимиканы көрсету (дыбыссыз)')+'</button><span data-avatar-demo-status role="status" aria-live="polite"></span></div>'+
 '<div class="lecturer-lesson">' + lecturerVideo(L) + '<div class="lecturer-explanation"><p class="lecturer-topic">'+e(topic)+'</p><div class="lecturer-progress"><span data-avatar-position aria-live="polite">'+t('Фрагмент','Part','Үзінді')+' 1 / '+parts.length+'</span><progress data-avatar-progress max="'+parts.length+'" value="1" aria-label="'+t('Прогресс объяснения','Explanation progress','Түсіндіру барысы')+'"></progress></div><p class="lecturer-caption" data-avatar-caption>'+e(parts[0])+'</p><div class="lecturer-controls"><button type="button" data-avatar-play>'+t('▶ Слушать объяснение','▶ Listen to explanation','▶ Түсіндіруді тыңдау')+'</button><button type="button" data-avatar-pause disabled>'+t('Пауза / продолжить','Pause / resume','Кідірту / жалғастыру')+'</button><button type="button" data-avatar-stop disabled>'+t('Остановить','Stop','Тоқтату')+'</button></div><div class="lecturer-controls"><button type="button" data-avatar-prev disabled>'+t('← Предыдущий','← Previous','← Алдыңғы')+'</button><button type="button" data-avatar-next '+(parts.length<2?'disabled':'')+'>'+t('Следующий →','Next →','Келесі →')+'</button><label>'+t('Скорость','Speed','Жылдамдық')+' <select data-avatar-rate><option value=".8">0.8×</option><option value="1" selected>1×</option><option value="1.2">1.2×</option></select></label></div><p data-avatar-status role="status" aria-live="polite"></p></div>'+
 (reviewed?'<figure class="lecturer-figure"><a href="/modules/'+mid+'/media?lang='+lang+'"><img src="'+e(reviewed.src)+'" alt="'+e(reviewed.title[L])+'" loading="lazy" decoding="async"></a><figcaption>'+e(reviewed.title[L])+' · <a href="/modules/'+mid+'/media?lang='+lang+'">'+t('Подробности','Details','Толығырақ')+'</a></figcaption></figure>':'')+'</div>'+
 '<details class="lecturer-transcript"><summary>'+t('Полный текст краткого объяснения','Full transcript of the short explanation','Қысқаша түсіндірудің толық мәтіні')+'</summary><ol>'+parts.map(p=>'<li>'+e(p)+'</li>').join('')+'</ol></details><nav class="lecturer-links" aria-label="'+t('Материалы для углубления','Further study','Тереңдетіп оқу')+'"><a href="#module-theory-sources-'+mid+'">'+t('Научные источники','Scientific sources','Ғылыми дереккөздер')+'</a><a href="#theory-media-quicklinks">'+t('Рисунки и анимации','Figures and animations','Суреттер және анимациялар')+'</a><a href="/modules/'+mid+'/voice?lang='+lang+'">'+t('Устный ответ студента','Student oral response','Студенттің ауызша жауабы')+'</a></nav></div></details>';
}
export function initLecturerAvatar(root,controller){
 if(!root||root.dataset.avatarReady)return;
 root.dataset.avatarReady='true';
 const L=Number(root.dataset.lang),mid=Number(root.dataset.lecturerAvatar),parts=lectureParts(mid,L),t=(...a)=>T(L,...a),$=s=>root.querySelector(s);
 const play=$('[data-avatar-play]'),pause=$('[data-avatar-pause]'),stop=$('[data-avatar-stop]'),prev=$('[data-avatar-prev]'),next=$('[data-avatar-next]'),status=$('[data-avatar-status]'),caption=$('[data-avatar-caption]'),progress=$('[data-avatar-progress]'),position=$('[data-avatar-position]'),rate=$('[data-avatar-rate]');
 let index=0,active=false,serial=0,demoTimer=null;
 const portraitSelect=$('[data-avatar-portrait-select]'),demoButton=$('[data-avatar-demo-button]'),demoStatus=$('[data-avatar-demo-status]');
 const stopDemo=()=>{if(demoTimer!==null){clearTimeout(demoTimer);demoTimer=null;}root.dataset.avatarDemo='false';if(demoButton){demoButton.setAttribute('aria-pressed','false');demoButton.textContent=t('Показать мимику (без звука)','Preview facial movement (silent)','Мимиканы көрсету (дыбыссыз)');}if(demoStatus)demoStatus.textContent='';};
 const startDemo=()=>{if(root.dataset.avatarDemo==='true'){stopDemo();return;}if(active)interrupt();root.dataset.avatarDemo='true';demoButton.setAttribute('aria-pressed','true');demoButton.textContent=t('Остановить мимику','Stop facial movement','Мимиканы тоқтату');demoStatus.textContent=t('Пробная анимация · без звука','Trial animation · silent','Сынақ анимациясы · дыбыссыз');demoTimer=setTimeout(stopDemo,6000);};
 if(portraitSelect&&demoButton){portraitSelect.onchange=()=>{stopDemo();root.dataset.avatarPortrait=portraitSelect.value==='static'?'static':'animated';demoButton.disabled=root.dataset.avatarPortrait==='static';};demoButton.onclick=startDemo;}
 
 const update=()=>{caption.textContent=parts[index];progress.value=index+1;position.textContent=t('Фрагмент','Part','Үзінді')+' '+(index+1)+' / '+parts.length;prev.disabled=index===0;next.disabled=index>=parts.length-1;};
 const state=s=>{active=s==='reading'||s==='paused';root.dataset.avatarState=s;pause.disabled=!active;stop.disabled=!active;play.disabled=!controller.available;play.textContent=active?t('↻ Повторить с этого фрагмента','↻ Replay from this part','↻ Осы үзіндіден қайталау'):t('▶ Слушать объяснение','▶ Listen to explanation','▶ Түсіндіруді тыңдау');pause.textContent=s==='paused'?t('Продолжить','Resume','Жалғастыру'):t('Пауза','Pause','Кідірту');};
 const playCurrent=()=>{
  // Cancel previous playback before issuing a new session ID; an old completion cannot advance the new session.
  stopDemo();if(active)controller.stop(status);
  const session=++serial;update();
  controller.speak(parts[index],status,{
   rate:Number(rate.value),state:s=>{if(session===serial)state(s);},
   done:()=>{if(session!==serial)return;if(index<parts.length-1){index++;playCurrent();}else state('finished');}
  });
 };
 const interrupt=()=>{serial++;if(active)controller.stop(status);state('idle');};
 play.onclick=()=>playCurrent();
 pause.onclick=()=>{if(active)controller.pause(status);};
 stop.onclick=()=>interrupt();
 prev.onclick=()=>{interrupt();index--;update();};
 next.onclick=()=>{interrupt();index++;update();};
 root.addEventListener('toggle',()=>{if(!root.open){stopDemo();if(active)interrupt();}});
 if(!controller.available)status.textContent=t('Озвучивание недоступно. Читайте текст и переключайте фрагменты.','Read aloud unavailable. Read the text and navigate parts.','Дыбыстау қолжетімсіз. Мәтінді оқып, үзінділерді ауыстырыңыз.');
 state('idle');update();
}
