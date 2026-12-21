const localized=(L,...items)=>items[L]??items[0];
const variants={
 neutral:{src:'/assets/lecturer/kharissova-avatar-neutral-r71.mp4',poster:'/assets/lecturer/kharissova-avatar-neutral-r71.webp',label:['Нейтральный фон','Neutral background','Бейтарап фон']},
 green:{src:'/assets/lecturer/kharissova-avatar-green-r71.mp4',poster:'/assets/lecturer/kharissova-avatar-green-r71.webp',label:['Зелёный фон','Green background','Жасыл фон']},
 checker:{src:'/assets/lecturer/kharissova-avatar-checker-r71.mp4',poster:'/assets/lecturer/kharissova-avatar-checker-r71.webp',label:['Шахматный фон','Checkerboard background','Торлы фон']},
 legacyFull:{src:'/assets/lecturer/kharissova-video-full-r69.mp4',poster:'/assets/lecturer/kharissova-video-full-r69.webp',label:['Предыдущий аватар','Earlier avatar','Алдыңғы аватар']},
 legacyTheory:{src:'/assets/lecturer/kharissova-video-theory-r69.mp4',poster:'/assets/lecturer/kharissova-video-theory-r69.webp',label:['Предыдущий аватар','Earlier avatar','Алдыңғы аватар']}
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
 const label=t('Видеоаватар автора · 10 секунд','Author’s video avatar · 10 seconds','Автордың бейнеаватары · 10 секунд');
 const note=t('Демонстрационный видеоролик, предоставленный автором. Сохранён исходный звук ролика; это не объяснение текущей темы и не синхронизация с текстом учебника.','Demonstration clip supplied by the author. The clip retains its original audio; it is not a topic-specific explanation or synchronized textbook narration.','Автор ұсынған көрсетілім бейнесі. Бейненің бастапқы дыбысы сақталған; бұл ағымдағы тақырыптың түсіндірмесі емес және оқулық мәтінімен синхрондалмаған.');
 const keys=['neutral','green','checker',kind==='full'?'legacyFull':'legacyTheory'];
 const select='<label class="lecturer-video-select">'+t('Вариант видеоаватара','Video avatar version','Бейнеаватар нұсқасы')+' <select data-lecturer-video-select>'+keys.map(key=>'<option value="'+key+'">'+variants[key].label[L]+'</option>').join('')+'</select></label>';
 return '<figure class="lecturer-video lecturer-video--'+kind+'" data-lecturer-video-wrap data-lecturer-sound-wrap><video data-lecturer-video controls playsinline preload="none" width="360" height="'+asset.height+'" poster="'+asset.poster+'" aria-label="'+label+'"><source src="'+asset.src+'" type="video/mp4">'+t('Браузер не поддерживает видео.','Video is not supported by this browser.','Браузер бейнені қолдамайды.')+'</video><figcaption><strong>'+label+'</strong>'+lecturerSoundControls(L,asset.src)+select+'<span>'+note+'</span></figcaption></figure>';
}
export function lecturerPhotoGallery(L){
 const t=(...a)=>localized(L,...a);
 return '<details class="lecturer-photo-gallery"><summary>'+t('Дополнительные фотографии автора','Additional author photos','Автордың қосымша фотосуреттері')+'</summary><div class="lecturer-photo-grid"><img loading="lazy" width="360" height="640" src="/assets/lecturer/kharissova-full-photo-r71.webp" alt="'+t('Портрет автора в полный рост','Full-length portrait of the author','Автордың толық бойлы портреті')+'"><img loading="lazy" src="/assets/lecturer/kharissova-expressions-r71.webp" alt="'+t('Четыре варианта мимики автора','Four facial expressions of the author','Автордың төрт мимика нұсқасы')+'"></div></details>';
}
export function lecturerWelcome(L){
 const t=(...a)=>localized(L,...a);
 return '<details class="lesson-card lecturer-welcome" data-lecturer-welcome><summary>'+t('Видеоаватар автора учебника','Textbook author’s video avatar','Оқулық авторының бейнеаватары')+'</summary><div class="lecturer-welcome-body">'+lecturerVideo(L,'full')+'<div><h3>'+t('Харисова Нурия Мансуровна','Nuriya Mansurovna Kharissova','Харисова Нурия Мансуровна')+'</h3><p>'+t('В разделах теории доступен компактный видеоаватар и отдельное чтение объяснений средствами браузера.','A compact video avatar and separate browser-based narration are available in the theory sections.','Теория бөлімдерінде ықшам бейнеаватар және браузер арқылы жеке дыбыстау қолжетімді.')+'</p>'+lecturerPhotoGallery(L)+'</div></div></details>';
}
export function stopLecturerVideos(root){
 for(const video of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio]')){if(!video.paused)video.pause();}
}
export function initLecturerVideos(root,onPlay){
 for(const video of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio]')){
  if(video.dataset.lecturerVideoReady)continue;
  video.dataset.lecturerVideoReady='true';
  const wrap=video.closest('[data-lecturer-video-wrap]'),select=wrap?.querySelector?.('[data-lecturer-video-select]');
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
  });
  video.addEventListener('play',()=>{for(const other of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio]'))if(other!==video&&!other.paused)other.pause();onPlay?.();});
  const parent=video.closest('details');
  parent?.addEventListener('toggle',()=>{if(!parent.open&&!video.paused)video.pause();});
 }
}
