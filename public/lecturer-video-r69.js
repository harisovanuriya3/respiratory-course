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
 const src='/assets/lecturer/sneeze-lipsync-'+code+'-r72.mp4',audio='/assets/lecturer/sneeze-approved-'+code+'-r611.mp3';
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
  {src:'/assets/lecturer/kharissova-full-photo-r71.webp',width:360,height:640,label:['Портрет в полный рост','Full-length portrait','Толық бойлы портрет']},
  {src:'/assets/lecturer/kharissova-expressions-r71.webp',width:640,height:640,label:['Четыре варианта мимики','Four facial expressions','Төрт мимика нұсқасы']}
 ];
 return '<details class="lecturer-photo-gallery"><summary>'+t('Фотографии автора (5)','Author photographs (5)','Автордың фотосуреттері (5)')+'</summary><div class="lecturer-photo-grid">'+photos.map(p=>'<figure><a href="'+p.src+'" target="_blank" rel="noopener" aria-label="'+t('Открыть фото','Open photo','Фотосуретті ашу')+' — '+p.label[L]+'"><img loading="lazy" decoding="async" width="'+p.width+'" height="'+p.height+'" src="'+p.src+'" alt="'+p.label[L]+'"></a><figcaption>'+p.label[L]+'</figcaption></figure>').join('')+'</div></details>';
}
export function lecturerWelcome(L){
 const t=(...a)=>localized(L,...a);
 return '<details class="lesson-card lecturer-welcome" data-lecturer-welcome><summary>'+t('Видеоаватар автора учебника','Textbook author’s video avatar','Оқулық авторының бейнеаватары')+'</summary><div class="lecturer-welcome-body">'+lecturerLanguageSample(L)+'<div><h3>'+t('Харисова Нурия Мансуровна','Nuriya Mansurovna Kharissova','Харисова Нурия Мансуровна')+'</h3><p>'+t('В разделах теории доступен компактный видеоаватар и отдельное чтение объяснений средствами браузера.','A compact video avatar and separate browser-based narration are available in the theory sections.','Теория бөлімдерінде ықшам бейнеаватар және браузер арқылы жеке дыбыстау қолжетімді.')+'</p>'+lecturerOriginalDemo(L,'full')+lecturerPhotoGallery(L)+'</div></div></details>';
}
export function stopLecturerVideos(root){
 for(const video of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio]')){if(!video.paused)video.pause();}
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
