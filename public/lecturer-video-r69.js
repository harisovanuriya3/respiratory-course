const localized=(L,...items)=>items[L]??items[0];
export const lecturerVideoAssets={
 full:{src:'/assets/lecturer/kharissova-video-full-r69.mp4',poster:'/assets/lecturer/kharissova-video-full-r69.webp',height:640},
 theory:{src:'/assets/lecturer/kharissova-video-theory-r69.mp4',poster:'/assets/lecturer/kharissova-video-theory-r69.webp',height:480}
};
export function lecturerVideo(L,kind='theory'){
 const t=(...a)=>localized(L,...a),asset=lecturerVideoAssets[kind];
 const label=t('Видеоаватар автора · 10 секунд','Author’s video avatar · 10 seconds','Автордың бейнеаватары · 10 секунд');
 const note=t('Демонстрационный ролик, предоставленный автором. Звук оригинальной записи; это не объяснение текущей темы и не синхронизация с текстом учебника.','Demonstration clip supplied by the author. Original recorded sound; this is not a topic-specific explanation or synchronized textbook narration.','Автор ұсынған көрсетілім бейнесі. Түпнұсқа жазбаның дыбысы; бұл ағымдағы тақырыптың түсіндірмесі емес және оқулық мәтінімен синхрондалмаған.');
 return '<figure class="lecturer-video lecturer-video--'+kind+'" data-lecturer-video-wrap><video data-lecturer-video controls playsinline muted preload="none" width="360" height="'+asset.height+'" poster="'+asset.poster+'" aria-label="'+label+'"><source src="'+asset.src+'" type="video/mp4">'+t('Браузер не поддерживает видео.','Video is not supported by this browser.','Браузер бейнені қолдамайды.')+'</video><figcaption><strong>'+label+'</strong><span>'+note+'</span></figcaption></figure>';
}
export function lecturerWelcome(L){
 const t=(...a)=>localized(L,...a);
 return '<details class="lesson-card lecturer-welcome" data-lecturer-welcome><summary>'+t('Видеоаватар автора учебника','Textbook author’s video avatar','Оқулық авторының бейнеаватары')+'</summary><div class="lecturer-welcome-body">'+lecturerVideo(L,'full')+'<div><h3>'+t('Харисова Нурия Мансуровна','Nuriya Mansurovna Kharissova','Харисова Нурия Мансуровна')+'</h3><p>'+t('В разделах теории доступен компактный видеоаватар и отдельное чтение объяснений средствами браузера.','A compact video avatar and separate browser-based narration are available in the theory sections.','Теория бөлімдерінде ықшам бейнеаватар және браузер арқылы жеке дыбыстау қолжетімді.')+'</p></div></div></details>';
}
export function stopLecturerVideos(root){
 for(const video of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio]')){if(!video.paused)video.pause();}
}
export function initLecturerVideos(root,onPlay){
 for(const video of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio]')){
  if(video.dataset.lecturerVideoReady)continue;
  video.dataset.lecturerVideoReady='true';
  video.addEventListener('play',()=>{for(const other of root.querySelectorAll('[data-lecturer-video],[data-lecturer-audio]'))if(other!==video&&!other.paused)other.pause();onPlay?.();});
  const parent=video.closest('details');
  parent?.addEventListener('toggle',()=>{if(!parent.open&&!video.paused)video.pause();});
 }
}
