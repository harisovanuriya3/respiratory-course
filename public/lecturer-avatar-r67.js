import {lecturerOriginalDemo,lecturerSoundControls,lecturerOfficePortraits} from './lecturer-video-r69.js';
import {academicTopicText} from './academic-master-chapters.js';
import {modules,sections} from './content.js';
import {sectionLectureParts,lecturerReflexChoices,reflexLectureParts} from './lecturer-section-guides-r610.js';
import {r2Previews} from './r2-media-previews.js';
const T=(L,...texts)=>texts[L];
const e=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const lecturerPortrait='/assets/lecturer/kharissova-portrait-r67.webp';
export const lecturerVideoPortrait='/assets/lecturer/kharissova-avatar-portrait-r71.webp';
export const lecturerMimic='/assets/lecturer/kharissova-mimic-r68.webp';
const name=['Харисова Нурия Мансуровна','Nuriya Mansurovna Kharissova','Харисова Нурия Мансуровна'];
export function lectureParts(mid,L){
 const raw=academicTopicText(mid,L).trim();if(!raw)return [];
 const locale=['ru','en','kk'][L];
 // Use sentence boundaries, without introducing novel physiological assertions.
 const parts=typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(locale,{granularity:'sentence'}).segment(raw)].map(s=>s.segment.trim()).filter(Boolean):raw.match(/[^.!?]+(?:[.!?]+|$)/g)?.map(x=>x.trim()).filter(Boolean)||[raw];
 return parts;
}
export function recordedSneezePreview(L){
 const t=(...a)=>T(L,...a),file=['ru','en','kz'][L];
 if(!file)return '';
 const title=t('Чихательный рефлекс — короткая одобренная озвучка','Sneeze reflex — approved short narration','Түшкіру рефлексі — мақұлданған қысқа дыбыстау');
 const transcript=t('Чихательный рефлекс — защитная реакция организма. Раздражение рецепторов слизистой носа передаётся по тройничному нерву в ствол мозга и вызывает резкий выдох.','The sneeze reflex is a protective response. Irritation of receptors in the nasal mucosa sends signals through the trigeminal nerve to the brainstem, triggering a forceful expiration.','Түшкіру рефлексі — ағзаның қорғаныш реакциясы. Мұрынның шырышты қабығындағы рецепторлар тітіркенгенде, сигнал үшкіл жүйке арқылы ми бағанына беріліп, күрт дем шығаруды туғызады.');
 const videoTitle=t('Видеообъяснение преподавателя — чихательный рефлекс','Lecturer video explanation — sneeze reflex','Оқытушының бейнетүсіндірмесі — түшкіру рефлексі');
 const video='<figure class="lecturer-lipsync-preview" data-lecturer-sound-wrap><video data-lecturer-video data-lipsync-sneeze controls playsinline preload="none" width="360" height="640" poster="/assets/lecturer/kharissova-avatar-neutral-r71.webp" aria-label="'+e(videoTitle)+'"><source src="/assets/lecturer/sneeze-lipsync-'+file+'-r714.mp4" type="video/mp4">'+t('Браузер не поддерживает видео.','Video is not supported by this browser.','Браузер бейнені қолдамайды.')+'</video><figcaption>'+e(videoTitle)+lecturerSoundControls(L,'/assets/lecturer/sneeze-lipsync-'+file+'-r714.mp4')+'</figcaption></figure>';
 return '<section class="lecturer-recorded-speech" id="lecturer-recorded-sneeze" data-recorded-sneeze><strong>'+e(title)+'</strong><div class="lecturer-lipsync-layout">'+video+'<div class="lecturer-lipsync-description"><p>'+t('Пробный видеофрагмент с синхронизацией губ и ранее одобренной синтетической озвучкой. Голос не заменён. Видеоролик содержит водяной знак сервиса. Для остальных объяснений пока используется отдельная озвучка средствами браузера.','Pilot video with lip synchronization and the previously approved synthetic narration. The voice has not been replaced. The service watermark is retained. Other explanations currently use separate browser-based narration.','Ерін қимылымен синхрондалған, бұрын мақұлданған синтетикалық дыбыстауы бар сынақ бейнесі. Дауыс ауыстырылған жоқ. Бейнеде сервис сутаңбасы сақталған. Басқа түсіндірмелер әзірше браузер арқылы бөлек дыбысталады.')+'</p><div data-lecturer-sound-wrap><label class="lecturer-audio-label">'+t('Слушать только аудио','Listen to audio only','Тек аудионы тыңдау')+'</label><audio data-lecturer-audio controls preload="none" aria-label="'+e(title)+'" src="/assets/lecturer/sneeze-approved-'+file+'-r714.mp3"></audio>'+lecturerSoundControls(L,'/assets/lecturer/sneeze-approved-'+file+'-r714.mp3','audio')+'</div><details><summary>'+t('Текст записи','Recording transcript','Жазба мәтіні')+'</summary><p>'+e(transcript)+'</p></details></div></div></section>';
}
export function lecturerAvatarCard(mid,L,lang,section='theory'){
 const t=(...a)=>T(L,...a),parts=sectionLectureParts(mid,L,section),topic=modules.find(m=>m.id===mid)?.title[L],sectionTitle=sections.find(s=>s[0]===section)?.[L+1];
 if(!parts.length||!topic||!sectionTitle)return '';
 const label=t('Сопровождение преподавателя','Lecturer guidance','Оқытушының нұсқауы');
 const reviewed=['theory','media','interactive'].includes(section)?r2Previews[mid]:null;
 const link=(s)=>'/modules/'+mid+'/'+s+'?lang='+lang;
 const sources=section==='theory'?'#module-theory-sources-'+mid:link('references');
 const media=section==='theory'?'#theory-media-quicklinks':link('media');
 const reflexSelect=mid===18&&['theory','media'].includes(section)?'<div class="lecturer-reflex-select"><label>'+t('Выберите объяснение рефлекса','Choose a reflex explanation','Рефлекс түсіндірмесін таңдаңыз')+' <select data-avatar-reflex><option value="overview">'+t('Обзор раздела','Section overview','Бөлімге шолу')+'</option>'+lecturerReflexChoices.map(p=>'<option value="'+e(p.id)+'">'+e(p.title[L])+'</option>').join('')+'</select></label><a href="#scientifically-reviewed-reflex-figures">'+t('Перейти к схемам пяти рефлексов','Go to the five reflex diagrams','Бес рефлекс сызбасына өту')+'</a></div>':'';
 return '<details class="lesson-card lecturer-avatar" data-lecturer-avatar="'+mid+'" data-lang="'+L+'" data-avatar-section="'+e(section)+'" data-avatar-portrait="video" data-avatar-demo="false"><summary class="lecturer-summary"><span class="lecturer-portrait" role="img" aria-label="'+e(name[L])+'" style="--lecturer-video-portrait:url('+lecturerVideoPortrait+');--lecturer-static:url('+lecturerPortrait+');--lecturer-mimic:url('+lecturerMimic+')"></span><span class="lecturer-title"><strong>'+label+'</strong><span>'+name[L]+'</span><small>'+e(sectionTitle)+'</small></span><span class="lecturer-chevron" aria-hidden="true">⌄</span></summary>'+
 '<div class="lecturer-panel"><p class="lecturer-disclosure">'+t('Учебные подсказки и краткое объяснение относятся к этому разделу. Объяснение раздела озвучивается голосом браузера на выбранном языке. Во время озвучивания воспроизводится короткая бесшумная видеозапись движения автора. Движение иллюстративное, губы не синхронизированы с текстом. Синхронная видеозапись пока доступна только для чихательного рефлекса; исходный русский ролик находится в отдельном блоке.','The study guidance and brief explanation apply to this section. Section guidance uses the browser voice for the selected language. During narration a short silent video shows natural author movement. The motion is illustrative, not synchronized with the spoken text. Synchronized video is currently available only for the sneeze reflex; the original Russian clip is in a separate panel.','Оқу нұсқауы мен қысқаша түсіндірме осы бөлімге арналған. Бөлім нұсқауы таңдалған тілдегі браузер дауысымен дыбысталады. Дыбыстау кезінде автордың қысқа дыбыссыз бейнесі көрсетіледі. Қимыл мәтінмен синхрондалмайды. Синхрондалған бейне әзірше тек түшкіру рефлексіне арналған; орысша бастапқы бейне бөлек бөлімде.')+'</p>'+
 '<details class="lecturer-legacy"><summary>'+t('Дополнительные варианты портрета','Additional portrait versions','Қосымша портрет нұсқалары')+'</summary><div class="lecturer-motion-controls"><label>'+t('Вариант портрета','Portrait version','Портрет нұсқасы')+' <select data-avatar-portrait-select><option value="video">'+t('Кадр видеоаватара автора','Author video still','Автор бейнеаватарының кадры')+'</option>'+lecturerOfficePortraits.map(p=>'<option value="'+p.id+'">'+e(p.label[L])+'</option>').join('')+'<option value="animated">'+t('Пробная покадровая мимика','Trial frame-based motion','Сынақ кадрлық мимика')+'</option><option value="static">'+t('Предыдущий портрет','Previous portrait','Алдыңғы портрет')+'</option></select></label><button type="button" data-avatar-demo-button aria-pressed="false" disabled>'+t('Показать мимику (без звука)','Preview facial movement (silent)','Мимиканы көрсету (дыбыссыз)')+'</button><span data-avatar-demo-status role="status" aria-live="polite"></span><p class="lecturer-disclosure">'+t('Покадровая мимика не синхронизируется с речью.','Frame-based motion is not synchronized with speech.','Кадрлық мимика сөйлеумен синхрондалмайды.')+'</p></div></details>'+
 reflexSelect+(mid===18&&['theory','media'].includes(section)?recordedSneezePreview(L):'')+'<div class="lecturer-lesson">' + lecturerOriginalDemo(L,'theory',!(mid===18&&['theory','media'].includes(section))) + '<div class="lecturer-guidance-motion" data-guidance-motion><div class="lecturer-guidance-face" role="img" aria-label="'+e(name[L])+'" style="--guidance-face:url('+lecturerMimic+')"><video data-guidance-motion-video data-src="/assets/lecturer/author-motion-r716.mp4" playsinline loop preload="none" poster="/assets/lecturer/author-welcome-poster-1-r716.jpg" aria-hidden="true" width="270" height="480"></video></div><label><input type="checkbox" data-guidance-motion-toggle checked> '+t('Движение аватара при озвучке','Avatar movement during narration','Дыбыстау кезіндегі аватар қозғалысы')+'</label><small>'+t('Видео без собственной звуковой дорожки; движение не синхронизировано с фразами.','Silent video; movement is not synchronized with the phrases.','Дыбыссыз бейне; қимыл айтылған сөздермен синхрондалмайды.')+'</small></div><div class="lecturer-explanation"><p class="lecturer-topic" data-avatar-topic>'+e(topic)+' · '+e(sectionTitle)+'</p><div class="lecturer-progress"><span data-avatar-position aria-live="polite">'+t('Фрагмент','Part','Үзінді')+' 1 / '+parts.length+'</span><progress data-avatar-progress max="'+parts.length+'" value="1" aria-label="'+t('Прогресс объяснения','Explanation progress','Түсіндіру барысы')+'"></progress></div><p class="lecturer-caption" data-avatar-caption>'+e(parts[0])+'</p><div class="lecturer-controls"><button type="button" data-avatar-play>'+t('▶ Слушать сопровождение','▶ Listen to guidance','▶ Нұсқауды тыңдау')+'</button><button type="button" data-avatar-pause disabled>'+t('Пауза / продолжить','Pause / resume','Кідірту / жалғастыру')+'</button><button type="button" data-avatar-stop disabled>'+t('Остановить','Stop','Тоқтату')+'</button></div><div class="lecturer-controls"><button type="button" data-avatar-prev disabled>'+t('← Предыдущий','← Previous','← Алдыңғы')+'</button><button type="button" data-avatar-next '+(parts.length<2?'disabled':'')+'>'+t('Следующий →','Next →','Келесі →')+'</button><label>'+t('Скорость','Speed','Жылдамдық')+' <select data-avatar-rate><option value=".9">0.9×</option><option value="1">1×</option><option value="1.1" selected>1.1×</option><option value="1.2">1.2×</option></select></label></div><p data-avatar-status role="status" aria-live="polite"></p></div>'+
 (reviewed?'<figure class="lecturer-figure"><a href="/modules/'+mid+'/media?lang='+lang+'"><img src="'+e(reviewed.src)+'" alt="'+e(reviewed.title[L])+'" loading="lazy" decoding="async"></a><figcaption>'+e(reviewed.title[L])+' · <a href="/modules/'+mid+'/media?lang='+lang+'">'+t('Подробности','Details','Толығырақ')+'</a></figcaption></figure>':'')+'</div>'+
 '<details class="lecturer-transcript"><summary>'+t('Текст сопровождения раздела','Section guidance transcript','Бөлім нұсқауының мәтіні')+'</summary><ol data-avatar-transcript-list>'+parts.map(p=>'<li>'+e(p)+'</li>').join('')+'</ol></details><nav class="lecturer-links" aria-label="'+t('Материалы для углубления','Further study','Тереңдетіп оқу')+'"><a href="'+sources+'">'+t('Научные источники','Scientific sources','Ғылыми дереккөздер')+'</a><a href="'+media+'">'+t('Рисунки и анимации','Figures and animations','Суреттер және анимациялар')+'</a><a href="/modules/'+mid+'/voice?lang='+lang+'">'+t('Устный ответ студента','Student oral response','Студенттің ауызша жауабы')+'</a></nav></div></details>';
}
export function initLecturerAvatar(root,controller){
 if(!root||root.dataset.avatarReady)return;
 root.dataset.avatarReady='true';
 const L=Number(root.dataset.lang),mid=Number(root.dataset.lecturerAvatar),section=root.dataset.avatarSection||'theory',t=(...a)=>T(L,...a),$=s=>root.querySelector(s);
 let parts=sectionLectureParts(mid,L,section);
 const play=$('[data-avatar-play]'),pause=$('[data-avatar-pause]'),stop=$('[data-avatar-stop]'),prev=$('[data-avatar-prev]'),next=$('[data-avatar-next]'),status=$('[data-avatar-status]'),caption=$('[data-avatar-caption]'),progress=$('[data-avatar-progress]'),position=$('[data-avatar-position]'),rate=$('[data-avatar-rate]');
 let index=0,active=false,serial=0,demoTimer=null;
 const motion=$('[data-guidance-motion-toggle]'),motionVideo=$('[data-guidance-motion-video]');
 const motionSync=()=>{
  if(!motionVideo)return;
  const allow=motion?.checked&&root.dataset.avatarState==='reading'&&root.open&&!globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  if(!allow){motionVideo.pause();return;}
  if(!motionVideo.getAttribute('src'))motionVideo.src=motionVideo.dataset.src;
  motionVideo.muted=true;motionVideo.defaultMuted=true;
  motionVideo.play()?.then(()=>{if(root.dataset.avatarState==='reading')root.dataset.motionLoaded='true';else motionVideo.pause();}).catch(()=>{root.dataset.motionLoaded='false';});
 };
 if(motion){motion.onchange=()=>{root.dataset.guidanceMotion=motion.checked?'on':'off';motionSync();};root.dataset.guidanceMotion='on';}
 const portraitSelect=$('[data-avatar-portrait-select]'),demoButton=$('[data-avatar-demo-button]'),demoStatus=$('[data-avatar-demo-status]');
 const stopDemo=()=>{if(demoTimer!==null){clearTimeout(demoTimer);demoTimer=null;}root.dataset.avatarDemo='false';if(demoButton){demoButton.setAttribute('aria-pressed','false');demoButton.textContent=t('Показать мимику (без звука)','Preview facial movement (silent)','Мимиканы көрсету (дыбыссыз)');}if(demoStatus)demoStatus.textContent='';};
 const startDemo=()=>{if(root.dataset.avatarDemo==='true'){stopDemo();return;}if(active)interrupt();root.dataset.avatarDemo='true';demoButton.setAttribute('aria-pressed','true');demoButton.textContent=t('Остановить мимику','Stop facial movement','Мимиканы тоқтату');demoStatus.textContent=t('Пробная анимация · без звука','Trial animation · silent','Сынақ анимациясы · дыбыссыз');demoTimer=setTimeout(stopDemo,6000);};
 if(portraitSelect&&demoButton){try{const saved=localStorage.getItem('respiratory-lecturer-portrait-r74');if(['video','static','animated',...lecturerOfficePortraits.map(p=>p.id)].includes(saved)){portraitSelect.value=saved;root.dataset.avatarPortrait=saved;}}catch{}portraitSelect.onchange=()=>{stopDemo();root.dataset.avatarPortrait=['video','static','animated',...lecturerOfficePortraits.map(p=>p.id)].includes(portraitSelect.value)?portraitSelect.value:'video';try{localStorage.setItem('respiratory-lecturer-portrait-r74',root.dataset.avatarPortrait);}catch{}demoButton.disabled=root.dataset.avatarPortrait!=='animated';};demoButton.onclick=startDemo;demoButton.disabled=root.dataset.avatarPortrait!=='animated';}
 
 const update=()=>{caption.textContent=parts[index];progress.max=parts.length;progress.value=index+1;position.textContent=t('Фрагмент','Part','Үзінді')+' '+(index+1)+' / '+parts.length;prev.disabled=index===0;next.disabled=index>=parts.length-1;};
 const state=s=>{active=s==='reading'||s==='paused'||s==='waiting';root.dataset.avatarState=s;motionSync();pause.disabled=!active||s==='waiting';stop.disabled=!active;play.disabled=!controller.available;play.textContent=active?t('↻ Повторить с этого фрагмента','↻ Replay from this part','↻ Осы үзіндіден қайталау'):t('▶ Слушать сопровождение','▶ Listen to guidance','▶ Нұсқауды тыңдау');pause.textContent=s==='paused'?t('Продолжить','Resume','Жалғастыру'):t('Пауза','Pause','Кідірту');};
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
 const reflex=$('[data-avatar-reflex]');
 if(reflex){reflex.onchange=()=>{
  interrupt();stopDemo();index=0;
  const selected=lecturerReflexChoices.find(p=>p.id===reflex.value);
  parts=selected?reflexLectureParts(selected.id,L):sectionLectureParts(mid,L,section);
  const title=$('[data-avatar-topic]'),list=$('[data-avatar-transcript-list]'),preview=$('.lecturer-figure');
  if(preview)preview.hidden=Boolean(selected);
  if(title)title.textContent=selected?.title[L]||(modules.find(m=>m.id===mid)?.title[L]+' · '+sections.find(s=>s[0]===section)?.[L+1]);
  if(list)list.replaceChildren(...parts.map(part=>{const li=document.createElement('li');li.textContent=part;return li;}));
  update();
 };}

 play.onclick=()=>playCurrent();
 pause.onclick=()=>{if(active)controller.pause(status);};
 stop.onclick=()=>interrupt();
 prev.onclick=()=>{interrupt();index--;update();};
 next.onclick=()=>{interrupt();index++;update();};
 root.querySelector('.lecturer-legacy')?.addEventListener('toggle',event=>{if(!event.currentTarget.open)stopDemo();});
 for(const video of root.querySelectorAll('[data-lecturer-video]'))video.addEventListener('play',stopDemo);
 root.querySelector('[data-lecturer-audio]')?.addEventListener('play',stopDemo);
 root.addEventListener('toggle',()=>{if(!root.open){stopDemo();if(active)interrupt();}});
 if(!controller.available)status.textContent=t('Озвучивание недоступно. Читайте текст и переключайте фрагменты.','Read aloud unavailable. Read the text and navigate parts.','Дыбыстау қолжетімсіз. Мәтінді оқып, үзінділерді ауыстырыңыз.');
 state('idle');update();
}
