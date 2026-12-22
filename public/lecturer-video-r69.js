const localized=(L,...items)=>items[L]??items[0];
const variants={
 neutral:{src:'/assets/lecturer/kharissova-avatar-neutral-mobile-r74.mp4',audio:'/assets/lecturer/kharissova-original-voice-neutral-r74.mp3',poster:'/assets/lecturer/kharissova-avatar-neutral-r71.webp',label:['Нейтральный фон · усиленный звук','Neutral background · louder audio','Бейтарап фон · күшейтілген дыбыс']},
 originalNeutral:{src:'/assets/lecturer/kharissova-avatar-neutral-r71.mp4',audio:'/assets/lecturer/kharissova-original-voice-neutral-r74.mp3',poster:'/assets/lecturer/kharissova-avatar-neutral-r71.webp',label:['Нейтральный фон · исходный звук','Neutral background · original audio','Бейтарап фон · бастапқы дыбыс']},
 green:{src:'/assets/lecturer/kharissova-avatar-green-r71.mp4',audio:'/assets/lecturer/kharissova-original-voice-green-r74.mp3',poster:'/assets/lecturer/kharissova-avatar-green-r71.webp',label:['Зелёный фон','Green background','Жасыл фон']},
 checker:{src:'/assets/lecturer/kharissova-avatar-checker-r71.mp4',audio:'/assets/lecturer/kharissova-original-voice-checker-r74.mp3',poster:'/assets/lecturer/kharissova-avatar-checker-r71.webp',label:['Шахматный фон','Checkerboard background','Торлы фон']},
 legacyFull:{src:'/assets/lecturer/kharissova-video-full-r69.mp4',audio:'/assets/lecturer/kharissova-original-voice-legacy-r74.mp3',poster:'/assets/lecturer/kharissova-video-full-r69.webp',label:['Предыдущий аватар','Earlier avatar','Алдыңғы аватар']},
 legacyTheory:{src:'/assets/lecturer/kharissova-video-theory-r69.mp4',audio:'/assets/lecturer/kharissova-original-voice-legacy-r74.mp3',poster:'/assets/lecturer/kharissova-video-theory-r69.webp',label:['Предыдущий аватар','Earlier avatar','Алдыңғы аватар']}
};
export const lecturerVideoVariants=variants;
export const lecturerVideoAssets={
 full:{...variants.neutral,height:640},
 theory:{...variants.neutral,height:640}
};
export function lecturerSoundControls(L,src,kind='video'){
 const t=(...a)=>localized(L,...a);
 const play=kind==='audio'?t('▶ Слушать аудио','▶ Play audio','▶ Аудионы тыңдау'):t('▶ Воспроизвести со звуком','▶ Play with sound','▶ Дыбыспен ойнату');
 return '<div class="lecturer-sound-actions"><button type="button" data-lecturer-sound-play>'+play+'</button><a data-lecturer-media-direct href="'+src+'" target="_blank" rel="noopener">'+t('Открыть файл отдельно','Open media separately','Файлды бөлек ашу')+'</a><span data-lecturer-sound-status role="status" aria-live="polite" data-loading="'+t('Загрузка…','Loading…','Жүктелуде…')+'" data-playing="'+t('Звук включён. Отрегулируйте громкость мультимедиа на устройстве.','Sound is enabled. Adjust media volume on your device.','Дыбыс қосулы. Құрылғының мультимедиа дыбысын реттеңіз.')+'" data-error="'+t('Не удалось воспроизвести. Откройте файл отдельно.','Unable to play. Open the media separately.','Ойнату мүмкін болмады. Файлды бөлек ашыңыз.')+'"></span></div>';
}
export function lecturerVideo(L,kind='theory'){
 const t=(...a)=>localized(L,...a),asset=lecturerVideoAssets[kind];
 const label=t('Исходное видео автора · русский звук','Original author video · Russian audio','Автордың бастапқы бейнесі · орысша дыбыс');
 const note=t('Демонстрационный видеоролик, предоставленный автором. Сохранён голос автора; в мобильной версии громкость увеличена на 6 дБ. Исходный ролик на русском языке не переводится при смене языка сайта и не является объяснением текущей темы.','Demonstration clip supplied by the author. The author’s voice is unchanged; mobile audio is amplified by 6 dB. The original Russian recording does not change with the site language and is not a topic-specific explanation.','Автор ұсынған көрсетілім бейнесі. Автордың дауысы өзгермеген; мобильді нұсқада дыбыс 6 дБ күшейтілді. Сайт тілі ауысқанда орысша бастапқы жазба аударылмайды және ағымдағы тақырыптың түсіндірмесі болып табылмайды.');
 const keys=['neutral','originalNeutral','green','checker',kind==='full'?'legacyFull':'legacyTheory'];
 const select='<label class="lecturer-video-select">'+t('Вариант видеоаватара','Video avatar version','Бейнеаватар нұсқасы')+' <select data-lecturer-video-select>'+keys.map(key=>'<option value="'+key+'">'+variants[key].label[L]+'</option>').join('')+'</select></label>';
 const originalAudio='<div class="lecturer-original-audio" data-lecturer-sound-wrap><strong>'+t('Исходный русский звук аватара (отдельная запись, громче)','Original Russian avatar audio (separate recording, louder)','Аватардың бастапқы орысша дыбысы (жеке, күшейтілген жазба)')+'</strong><audio data-lecturer-audio data-lecturer-original-audio controls preload="none" src="'+asset.audio+'" aria-label="'+t('Исходный голос автора','Author’s original voice','Автордың бастапқы дауысы')+'"></audio>'+lecturerSoundControls(L,asset.audio,'audio')+'</div>';

 return '<figure class="lecturer-video lecturer-video--'+kind+'" data-lecturer-video-wrap data-lecturer-sound-wrap><video data-lecturer-video controls playsinline preload="none" width="360" height="'+asset.height+'" poster="'+asset.poster+'" aria-label="'+label+'"><source src="'+asset.src+'" type="video/mp4">'+t('Браузер не поддерживает видео.','Video is not supported by this browser.','Браузер бейнені қолдамайды.')+'</video><figcaption><strong>'+label+'</strong>'+lecturerSoundControls(L,asset.src)+select+originalAudio+'<span>'+note+'</span></figcaption></figure>';
}
export function lecturerLanguageSample(L){
 const t=(...a)=>localized(L,...a),code=['ru','en','kz'][L]??'ru';
 const title=t('Русская озвучка · чихательный рефлекс','English narration · sneeze reflex','Қазақша дыбыстау · түшкіру рефлексі');
 const src='/assets/lecturer/sneeze-lipsync-'+code+'-r714.mp4',audio='/assets/lecturer/sneeze-approved-'+code+'-r714.mp3';
 return '<figure class="lecturer-language-sample" data-lecturer-sound-wrap data-lecturer-language-sample="'+code+'"><video data-lecturer-video controls playsinline preload="none" width="360" height="640" poster="/assets/lecturer/kharissova-avatar-neutral-r71.webp" aria-label="'+title+'"><source src="'+src+'" type="video/mp4"></video><figcaption><strong>'+title+'</strong>'+lecturerSoundControls(L,src)+'<p>'+t('Пробное синхронизированное объяснение одного рефлекса, модуль 18.','Pilot synchronized explanation of one reflex, module 18.','Бір рефлекстің синхрондалған сынақ түсіндірмесі, 18-модуль.')+'</p><a href="'+audio+'" target="_blank" rel="noopener">'+t('Отдельная запись на русском','Separate English recording','Жеке қазақша аудиожазба')+'</a></figcaption></figure>';
}
export function lecturerOriginalDemo(L,kind='theory',showSampleLink=false){
 const t=(...a)=>localized(L,...a),lang=['RU','EN','KZ'][L]??'RU';
 const link=showSampleLink?'<a class="lecturer-language-link" href="/modules/18/theory?lang='+lang+'">'+t('Открыть образец синхронной озвучки на русском','Open the English synchronized narration sample','Қазақша синхрондалған дыбыстау үлгісін ашу')+'</a>':'';
 return '<div class="lecturer-original-block">'+link+'<details class="lecturer-original-demo"><summary>'+t('Исходный видеоаватар (на русском языке)','Original video avatar (Russian audio)','Бастапқы бейнеаватар (орысша дыбыс)')+'</summary>'+lecturerVideo(L,kind)+'</details></div>';
}
export const lecturerOfficePortraits=[
 {id:'office-a',src:'/assets/lecturer/kharissova-office-portrait-a-r74.webp',label:['Портрет в кабинете — у книжного шкафа','Office portrait — beside the bookcase','Кабинеттегі портрет — кітап шкафының жанында']},
 {id:'office-b',src:'/assets/lecturer/kharissova-office-portrait-b-r74.webp',label:['Портрет в кабинете — второй ракурс','Office portrait — alternate angle','Кабинеттегі портрет — екінші ракурс']},
 {id:'office-c',src:'/assets/lecturer/kharissova-office-portrait-c-r74.jpeg',label:['Портрет за столом','Portrait at the desk','Үстел басындағы портрет']}
];
export function lecturerPhotoGallery(L){
 const t=(...a)=>localized(L,...a);
 const photos=[...lecturerOfficePortraits.map(x=>({...x,width:720,height:960})),
  {src:'/assets/lecturer/kharissova-full-photo-neutral-r712.webp',width:756,height:1344,label:['Портрет в полный рост','Full-length portrait','Толық бойлы портрет']},
  {src:'/assets/lecturer/kharissova-expressions-open-eyes-r714.webp',width:900,height:900,label:['Мимика автора · фото обработано','Author expressions · edited photographs','Автор мимикасы · өңделген суреттер']}
 ];
 return '<section class="lecturer-photo-gallery" aria-label="'+t('Фотографии автора','Author photographs','Автордың фотосуреттері')+'"><h4>'+t('Галерея фотографий автора','Author photo gallery','Автордың фотогалереясы')+'</h4><div class="lecturer-photo-grid">'+photos.map(p=>'<figure><a href="'+p.src+'" target="_blank" rel="noopener" aria-label="'+t('Открыть фото','Open photo','Фотосуретті ашу')+' — '+p.label[L]+'"><img loading="lazy" decoding="async" width="'+p.width+'" height="'+p.height+'" src="'+p.src+'" alt="'+p.label[L]+'"></a><figcaption>'+p.label[L]+'</figcaption></figure>').join('')+'</div></section>';
}
const authorGreetings=[
 'Здравствуйте, уважаемые студенты! Я рада приветствовать вас на лекции по физиологии. Сегодня мы подробно разберём работу дыхательной системы. Желаю вам успешного и продуктивного занятия.',
 'Hello, dear students. I am glad to welcome you to the lecture on physiology. Today we will analyze the respiratory system in detail. I wish you a successful and productive lesson.',
 'Сәлеметсіздер ме, құрметті студенттер! Мен сіздерді физиология лекциясында көргеніме қуаныштымын. Бүгін біз тыныс алу жүйесінің жұмысын зерттейміз. Сіздерге сәтті және нәтижелі сабақ тілеймін.'
];
// Audio languages independently verified from the supplied recordings, 21 December 2026.
// original 10.12.16 = RU (neutral video 2); 10.12.17 = EN (neutral video 3); 10.12.15 = KK (neutral video 1).
const authorIntroSources=[
 '/assets/lecturer/author-neutral-welcome-2-r716.mp4',
 '/assets/lecturer/author-neutral-welcome-3-r716.mp4',
 '/assets/lecturer/author-neutral-welcome-1-r716.mp4'
];
const welcomeNumber=[2,3,1];
const mobileWelcome=L=>'/assets/lecturer/author-mobile-welcome-'+welcomeNumber[L]+'-r716.mp4';
const welcomePoster=L=>'/assets/lecturer/author-welcome-poster-'+welcomeNumber[L]+'-r716.jpg';
const audioWelcome=L=>'/assets/lecturer/author-audio-welcome-'+welcomeNumber[L]+'-r714.mp3';
export function authorRecordedWelcome(L){
 const t=(...a)=>localized(L,...a);
 return '<p class="lecturer-intro-disclosure">'+t('Оригинальный голос автора на выбранном языке. Если интернет медленный, выберите «Только аудио».','The author’s original voice in the selected language. On a slow connection, choose Audio only.','Таңдалған тілдегі автордың түпнұсқа дауысы. Интернет баяу болса, «Тек аудио» түймесін таңдаңыз.')+'</p>';
}
export function lecturerWelcome(L){
 const t=(...a)=>localized(L,...a);
 return '<section class="lesson-card lecturer-welcome lecturer-welcome-r713 lecturer-welcome-r714" data-lecturer-welcome><h2>'+t('Приветственное слово автора','Welcome from the author','Автордың құттықтау сөзі')+'</h2>'+
 '<div class="lecturer-welcome-body"><div class="lecturer-welcome-video"><video data-author-intro-video controls playsinline preload="none" poster="'+welcomePoster(L)+'" src="'+mobileWelcome(L)+'" width="270" height="480" aria-label="'+t('Приветствие автора со звуком','Welcome video with audio','Дыбысы бар автордың сәлемдесуі')+'"></video></div><div><h3>'+t('Харисова Нурия Мансуровна','Nuriya Mansurovna Kharissova','Харисова Нурия Мансуровна')+'</h3>'+
 '<div class="author-greeting-languages" role="group" aria-label="'+t('Язык приветствия','Greeting language','Сәлемдесу тілі')+'">'+['Русский','English','Қазақша'].map((n,i)=>'<button type="button" data-author-greeting-lang="'+i+'" aria-pressed="'+(i===L)+'">'+n+'</button>').join('')+'</div>'+
 '<p data-author-greeting-text lang="'+['ru','en','kk'][L]+'">'+authorGreetings[L]+'</p><div class="lecturer-sound-actions author-welcome-actions"><button type="button" data-author-greeting-play>'+t('▶ Смотреть и слушать видео','▶ Watch video with sound','▶ Бейнені дыбыспен көру')+'</button><button type="button" data-author-greeting-audio>'+t('♫ Только аудио (79 КБ)','♫ Audio only (79 KB)','♫ Тек аудио (79 КБ)')+'</button><button type="button" data-author-greeting-stop>'+t('■ Остановить','■ Stop','■ Тоқтату')+'</button><audio data-author-intro-audio controls preload="none" src="'+audioWelcome(L)+'" aria-label="'+t('Оригинальный голос автора','Original author voice','Автордың түпнұсқа дауысы')+'"></audio><span role="status" data-author-greeting-status aria-live="polite"></span><div class="welcome-direct-links"><a data-author-audio-link href="'+audioWelcome(L)+'" target="_blank" rel="noopener">'+t('Открыть аудио отдельно','Open audio separately','Аудионы бөлек ашу')+'</a><a data-author-video-link href="'+authorIntroSources[L]+'" target="_blank" rel="noopener">'+t('Видео высокого качества','High-quality video','Жоғары сапалы бейне')+'</a></div></div>'+authorRecordedWelcome(L)+'</div></div>'+lecturerPhotoGallery(L)+
 '<details class="lecturer-original-demo"><summary>'+t('Архивные видеоматериалы преподавателя','Archived lecturer recordings','Оқытушының мұрағат бейнелері')+'</summary>'+lecturerVideo(L,'full')+'</details></section>';
}
export function initAuthorGreeting(root){
 const section=root.querySelector('[data-lecturer-welcome]');if(!section||section.dataset.greetingReady)return;
 section.dataset.greetingReady='1';
 let language=Number(section.querySelector('[aria-pressed="true"]')?.dataset.authorGreetingLang??0);
 const uiLanguage=language, t=(...a)=>localized(uiLanguage,...a);
 const text=section.querySelector('[data-author-greeting-text]'),status=section.querySelector('[data-author-greeting-status]'),video=section.querySelector('[data-author-intro-video]'),audio=section.querySelector('[data-author-intro-audio]');
 let activeMedia=null;
 const stop=()=>{activeMedia=null;video.pause();audio.pause();status.textContent='';};
 const failure=media=>{status.textContent=media===video?t('Видео не загрузилось. Нажмите «Только аудио» или откройте аудио отдельно.','Video could not load. Choose Audio only or open the audio separately.','Бейне жүктелмеді. «Тек аудио» түймесін басыңыз немесе аудионы бөлек ашыңыз.'):t('Аудио не загрузилось. Откройте аудио отдельно.','Audio could not load. Open the audio separately.','Аудио жүктелмеді. Аудионы бөлек ашыңыз.');};
 section.querySelectorAll('[data-author-greeting-lang]').forEach(button=>button.addEventListener('click',()=>{
   stop();language=Number(button.dataset.authorGreetingLang);text.textContent=authorGreetings[language];text.lang=['ru','en','kk'][language];
   video.poster=welcomePoster(language);video.src=mobileWelcome(language);audio.src=audioWelcome(language);
   section.querySelector('[data-author-audio-link]').href=audioWelcome(language);
   section.querySelector('[data-author-video-link]').href=authorIntroSources[language];
   section.querySelectorAll('[data-author-greeting-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 }));
 const play=media=>{
   stop();window.speechSynthesis?.cancel();stopLecturerVideos(root);activeMedia=media;
   media.muted=false;media.defaultMuted=false;try{media.volume=1;if(media.ended)media.currentTime=0;}catch{}
   status.textContent=t('Загрузка записи…','Loading recording…','Жазба жүктелуде…');
   try{media.play()?.catch?.(err=>{if(activeMedia===media&&err?.name!=='AbortError')failure(media);});}catch{failure(media);}
 };
 section.querySelector('[data-author-greeting-play]').addEventListener('click',()=>play(video));
 section.querySelector('[data-author-greeting-audio]').addEventListener('click',()=>play(audio));
 section.querySelector('[data-author-greeting-stop]').addEventListener('click',stop);
 for(const media of [video,audio]){
   media.addEventListener('play',()=>{activeMedia=media;(media===video?audio:video).pause();window.speechSynthesis?.cancel();});
   media.addEventListener('playing',()=>{if(activeMedia===media)status.textContent=t('Оригинальная запись воспроизводится со звуком.','Playing the original recording with sound.','Түпнұсқа жазба дыбыспен ойнатылуда.');});
   media.addEventListener('waiting',()=>{if(activeMedia===media&&!media.paused)status.textContent=t('Загрузка… При медленном интернете выберите аудио.','Loading… Choose audio on a slow connection.','Жүктелуде… Интернет баяу болса, аудионы таңдаңыз.');});
   media.addEventListener('ended',()=>{if(activeMedia===media){activeMedia=null;status.textContent='';}});media.addEventListener('pause',()=>{if(activeMedia===media){activeMedia=null;status.textContent='';}});media.addEventListener('error',()=>{if(activeMedia===media)failure(media);});
 }
}
export function stopLecturerVideos(root){
 for(const video of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio],[data-author-intro-video],[data-author-intro-audio]')){if(!video.paused)video.pause();}
}
export function initLecturerVideos(root,onPlay){
 for(const video of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio]')){
  if(video.dataset.lecturerVideoReady)continue;
  video.dataset.lecturerVideoReady='true';
  const wrap=video.tagName==='AUDIO'?null:video.closest('[data-lecturer-video-wrap]'),select=wrap?.querySelector?.('[data-lecturer-video-select]');
  const sound=video.closest('[data-lecturer-sound-wrap]'),button=sound?.querySelector?.('[data-lecturer-sound-play]'),direct=sound?.querySelector?.('[data-lecturer-media-direct]'),status=sound?.querySelector?.('[data-lecturer-sound-status]');
  // Mobile browsers require a real user gesture for audible media. Do not await anything before play().
  if(button?.addEventListener)button.addEventListener('click',()=>{
   video.muted=false;video.defaultMuted=false;try{video.volume=1;}catch{}
   if(status)status.textContent=status.dataset.loading;
   try{const playback=video.play();playback?.catch?.(()=>{if(status)status.textContent=status.dataset.error;});}
   catch{if(status)status.textContent=status.dataset.error;}
  });
  if(status?.dataset){
   video.addEventListener('playing',()=>{status.textContent=status.dataset.playing;});
   video.addEventListener('error',()=>{status.textContent=status.dataset.error;});
   video.addEventListener('pause',()=>{status.textContent='';});
  }

  if(select)select.addEventListener('change',()=>{
   const asset=variants[select.value];if(!asset)return;
   video.pause();video.poster=asset.poster;video.src=asset.src;video.muted=false;video.defaultMuted=false;if(direct)direct.href=asset.src;video.load();
   const audio=wrap?.querySelector?.('[data-lecturer-original-audio]');if(audio?.tagName==='AUDIO'){audio.pause();audio.src=asset.audio;const audioLink=audio.closest('[data-lecturer-sound-wrap]')?.querySelector('[data-lecturer-media-direct]');if(audioLink)audioLink.href=asset.audio;audio.load();}
  });
  video.addEventListener('play',()=>{for(const other of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio]'))if(other!==video&&!other.paused)other.pause();onPlay?.();});
  for(let parent=video.closest('details');parent;parent=parent.parentElement?.closest('details')){const disclosure=parent;disclosure.addEventListener('toggle',()=>{if(!disclosure.open&&!video.paused)video.pause();});}
 }
}
