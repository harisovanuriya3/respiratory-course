import {initLecturerVideos,stopLecturerVideos,initAuthorGreeting} from './lecturer-video-r69.js';
import {initLecturerAvatar} from './lecturer-avatar-r67.js';
const T=(L,ru,en,kk)=>[ru,en,kk][L];
export function speechLocale(L){return ['ru-RU','en-US','kk-KZ'][L]||'ru-RU';}
// The utterance language tag alone does not guarantee a matching installed voice.
export const voiceKey=v=>String(v?.voiceURI||v?.name||'');
const normalizedLocale=v=>String(v||'').replace(/_/g,'-').toLowerCase();
export const speechVoiceStorage=lang=>'respiratory-voice-preference-r716:'+lang;
export function speechVoiceQuality(v){
 const n=String(v?.name||'')+' '+voiceKey(v);
 if(/espeak|festival|flite|robot|compact|mbrola/i.test(n))return 'basic';
 if(/neural|natural|premium|enhanced|online|google|aigul|айг[үу]л|siri|elevenlabs/i.test(n))return 'natural';
 return 'standard';
}
export function matchingSpeechVoices(voices,L){
 const locale=normalizedLocale(speechLocale(L)),primary=locale.split('-')[0];
 const compatible=Array.from(voices||[]).filter(v=>normalizedLocale(v.lang).split('-')[0]===primary);
 const score=v=>{
  const n=String(v.name||'')+' '+voiceKey(v),quality=speechVoiceQuality(v);
  const preferred=L===0?/svetlana|светлана|milena|милена|irina|ирина/i:L===1?/jenny|aria|emma|ava|samantha|zira|female|serena|karen/i:/aigul|айг[үу]л/i;
  return (quality==='natural'?800:quality==='basic'?-1000:0)+(preferred.test(n)?150:0)+(L===2&&/aigul|айг[үу]л/i.test(n)?500:0)+(L===2&&/daulet|дәулет|даулет/i.test(n)?100:0)+(normalizedLocale(v.lang)===locale?20:0)+(v.default?1:0);
 };
 return compatible.sort((a,b)=>score(b)-score(a)||String(a.name).localeCompare(String(b.name)));
}
export function chooseSpeechVoice(voices,L,preferred='',role=0){
 const matching=matchingSpeechVoices(voices,L);
 const natural=matching.filter(v=>speechVoiceQuality(v)==='natural'),pool=natural.length?natural:matching;
 return matching.find(v=>preferred&&voiceKey(v)===preferred)||pool[Math.min(Math.max(0,role),pool.length-1)]||null;
}
export const speechPitch=v=>speechVoiceQuality(v)==='natural'?1:0.96;
// Do not silently truncate long lessons. Break at word boundaries where possible.
export function speechChunks(text){
 const words=String(text).replace(/\s+/g,' ').trim().split(' '),chunks=[];let chunk='';
 for(const word of words){if(!word)continue;if((chunk.length+word.length+1>260||(chunk.length>=120&&/[.!?…]$/.test(chunk)))&&chunk){chunks.push(chunk);chunk='';}
  if(word.length>260){for(let i=0;i<word.length;i+=260)chunks.push(word.slice(i,i+260));}
  else chunk+=(chunk?' ':'')+word;
 }
 if(chunk)chunks.push(chunk);return chunks;
}
export function appendDictation(value,spoken,maxLength=12000){
 const transcript=String(spoken).trim();if(!transcript)return String(value);
 const existing=String(value),separator=existing&&!/\s$/.test(existing)?' ':'';
 return (existing+separator+transcript).slice(0,maxLength>=0?maxLength:12000);
}
export function initCourseSpeech(){
 const main=document.querySelector('#main');if(!main||document.querySelector('[data-course-speech]'))return;
 const route=location.pathname.replace(/\/+$/,'')||'/',lang=new URLSearchParams(location.search).get('lang')||'RU',L=Math.max(0,['RU','EN','KZ'].indexOf(lang)),t=(ru,en,kk)=>T(L,ru,en,kk);
 const root=document.createElement('details');root.className='lesson-card course-speech';root.dataset.courseSpeech='';root.open=route.endsWith('/voice');
 root.innerHTML=`<summary>${t('Озвучивание и голосовой ввод','Read aloud and voice input','Дыбыстау және дауыстық енгізу')}</summary>
 <p class="speech-help">${t('Язык речи соответствует языку страницы. Голоса и распознавание зависят от браузера и установленных языков. Микрофон включается только по вашей кнопке; распознавание может использовать внешний сервис браузера. Проверьте распознанный текст перед отправкой.','Speech follows the page language. Voices and recognition depend on the browser and installed languages. The microphone starts only when requested; recognition may use the browser’s external service. Check the transcript before submitting.','Сөйлеу тілі бет тіліне сәйкес. Дауыс пен тану браузерге және орнатылған тілдерге тәуелді. Микрофон батырманы басқанда ғана қосылады; тану браузердің сыртқы сервисін қолдануы мүмкін. Жібермес бұрын танылған мәтінді тексеріңіз.')}</p>
 <p class="speech-help">${t('Распознавание может выполняться внешним сервисом браузера. Не диктуйте реальные персональные или медицинские данные; письменный ввод доступен всегда.','Speech recognition may use an external browser service. Do not dictate real personal or medical data; typed input is always available.','Сөйлеуді тану браузердің сыртқы қызметінде орындалуы мүмкін. Нақты жеке немесе медициналық деректерді айтпаңыз; мәтіндік енгізу әрқашан қолжетімді.')}</p>
 <div class="speech-actions"><button type="button" data-speech-read>${t('Читать материал','Read material','Материалды оқу')}</button><button type="button" data-speech-selection>${t('Читать выделенное','Read selection','Белгіленгенді оқу')}</button><button type="button" data-speech-pause>${t('Пауза / продолжить','Pause / resume','Кідірту / жалғастыру')}</button><button type="button" data-speech-stop>${t('Остановить','Stop','Тоқтату')}</button></div>
 <div class="speech-voice-settings"><label for="speech-device-voice">${t('Голос для чтения','Reading voice','Оқу дауысы')}</label><div class="speech-voice-row"><select id="speech-device-voice" data-speech-voice aria-label="${t('Голос для чтения','Reading voice','Оқу дауысы')}"></select><button type="button" data-speech-test-voice>${t('Проверить голос','Test voice','Дауысты тексеру')}</button></div><p class="speech-help" data-speech-voice-info></p>${L===2?'<p class="speech-help"><a href="/modules/18/theory?lang=KZ#lecturer-recorded-sneeze">Мақұлданған қазақша дыбыс үлгісі</a> · <a target="_blank" rel="noopener noreferrer" href="https://learn.microsoft.com/en-us/azure/ai-services/speech-service/language-support?tabs=text-to-speech">Aigul / Daulet (Microsoft)</a></p>':''}</div>
 <div class="speech-actions speech-settings"><label>${t('Скорость','Speed','Жылдамдық')} <input data-speech-rate type="range" min="0.8" max="1.4" step="0.1" value="1.1"> <output data-speech-rate-label>1.1×</output></label><label>${t('Громкость','Volume','Дыбыс деңгейі')} <input data-speech-volume type="range" min="0" max="1" step="0.1" value="1"> <output data-speech-volume-label>100%</output></label></div>
 <div class="speech-actions" data-speech-patient-controls hidden><button type="button" data-speech-patient>${t('Реплика пациента','Patient statement','Пациент сөзі')}</button><button type="button" data-speech-mentor>${t('Объяснение наставника','Mentor explanation','Тәлімгер түсіндірмесі')}</button></div>
 <label class="speech-draft-label">${t('Свободный устный или письменный ответ','Your spoken or typed response','Ауызша не жазбаша жауабыңыз')}<textarea data-speech-draft rows="3" maxlength="12000"></textarea></label>
 <div class="speech-actions"><button type="button" data-speech-dictate>${t('Диктовать','Dictate','Диктант')}</button><button type="button" data-speech-read-draft>${t('Прослушать ответ','Read response','Жауапты тыңдау')}</button><button type="button" data-speech-copy>${t('Добавить в мои заметки','Add to my notes','Жазбаларыма қосу')}</button></div><p data-speech-status role="status" aria-live="polite"></p>`;
 const heading=main.querySelector('.section-heading');if(heading)heading.after(root);else {const title=main.querySelector(':scope > .hero, :scope > .page-heading, :scope > h1');if(title)title.after(root);else main.prepend(root);}
 const $=selector=>root.querySelector(selector),status=$('[data-speech-status]'),draft=$('[data-speech-draft]'),volume=$('[data-speech-volume]'),rate=$('[data-speech-rate]'),key=route.startsWith('/modules/')?`respiratory-speech-draft:${route.slice(9)}:${lang}`:`respiratory-speech-draft:${route}:${lang}`;
 try{draft.value=localStorage.getItem(key)||'';}catch{}
 const save=()=>{try{localStorage.setItem(key,draft.value);}catch{}};draft.oninput=save;
 volume.oninput=()=>$('[data-speech-volume-label]').textContent=Math.round(+volume.value*100)+'%';
 try{const stored=localStorage.getItem('respiratory-speech-rate-v714');if(stored&&Number(stored)>=0.8&&Number(stored)<=1.4)rate.value=stored;}catch{}
 rate.oninput=()=>{try{localStorage.setItem('respiratory-speech-rate-v714',rate.value);}catch{};$('[data-speech-rate-label]').textContent=Number(rate.value).toFixed(1)+'×';};$('[data-speech-rate-label]').textContent=Number(rate.value).toFixed(1)+'×';
 const synth=window.speechSynthesis,hasSpeech=Boolean(synth&&window.SpeechSynthesisUtterance),Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
 const voiceSelect=$('[data-speech-voice]'),voiceInfo=$('[data-speech-voice-info]'),voiceTest=$('[data-speech-test-voice]'),voiceStorage=speechVoiceStorage(lang);
 let preference='';try{preference=localStorage.getItem(voiceStorage)||'';}catch{}
 const deviceVoices=()=>{try{return hasSpeech?synth.getVoices():[];}catch{return [];}};
 const noKazakhVoice='Қазақша дауыс табылмады. Құрылғыда қазақша дауысты қосыңыз немесе сақталған дыбыс үлгісін тыңдаңыз.';
 function refreshVoices(){
  const candidates=matchingSpeechVoices(deviceVoices(),L);
  const auto=document.createElement('option');auto.value='';auto.textContent=t('Автоматический выбор','Automatic selection','Автоматты таңдау')+(candidates[0]?' · '+candidates[0].name:'');
  const options=candidates.map(v=>{const o=document.createElement('option');o.value=voiceKey(v);o.textContent=v.name+' · '+v.lang+(speechVoiceQuality(v)==='natural'?' · ★':speechVoiceQuality(v)==='basic'?' · '+t('базовый','basic','негізгі'):'');return o;});
  voiceSelect.replaceChildren(auto,...options);
  voiceSelect.value=candidates.some(v=>voiceKey(v)===preference)?preference:'';
  voiceSelect.disabled=!hasSpeech||!candidates.length;
  voiceTest.disabled=!hasSpeech||!candidates.length;
  voiceInfo.textContent=L===2?
   (candidates.length?'Қазақша дауыс таңдалады. Дауысты осы жерде тексеріңіз. Aigul қолжетімді болса, автоматты түрде бірінші ұсынылады.':noKazakhVoice+' Aigul немесе Daulet дауысы браузердің тізімінде болса, осы жерден таңдауға болады.'):
   (candidates.length?t('Выбор сохраняется в этом браузере.','Selection is saved in this browser.','Таңдау осы браузерде сақталады.'):t('Русский голос не найден в браузере. Включите русский голос в настройках устройства.','No English voice is available in this browser. Enable an English voice in your device settings.','Дауыс құрылғы баптауларына тәуелді.'));
  if(candidates.length){
   const selected=chooseSpeechVoice(candidates,L,voiceSelect.value);
   const quality=speechVoiceQuality(selected);
   voiceInfo.textContent+=(quality==='natural'?' '+t('Выбран улучшенный голос.','An enhanced voice is selected.','Жақсартылған дауыс таңдалды.'): ' '+t('Устройство предлагает только обычную озвучку для выбранной настройки. Для более естественного звучания выберите голос ★ или добавьте улучшенный голос в настройках устройства.','The selected setting uses a standard device voice. Choose a ★ voice or enable an enhanced voice in device settings for more natural sound.','Таңдалған баптауда құрылғының әдеттегі дауысы қолданылады. Табиғи дыбыстау үшін ★ дауысты таңдаңыз немесе құрылғыда жақсартылған дауысты қосыңыз.'));
  }
 }
 voiceSelect.onchange=()=>{preference=voiceSelect.value;try{localStorage.setItem(voiceStorage,preference);}catch{}refreshVoices();};
 if(hasSpeech)synth.addEventListener?.('voiceschanged',refreshVoices);
 refreshVoices();
 const visible=node=>!!node?.getClientRects().length&&!node.closest('[hidden],[aria-hidden="true"],details:not([open])')&&getComputedStyle(node).visibility!=='hidden';
 const excluded='[data-course-speech],[data-lecturer-avatar],[data-lecturer-welcome],.speech-field-tools,.learning-workspace,[data-lab-notebook],[data-student-table],[data-mechanics-history],nav,textarea,button,script,style';
 const textFrom=node=>{if(!node)return '';return [...node.querySelectorAll('h1,h2,h3,h4,h5,p,legend,li,dt,dd,figcaption,th,td,label,caption')].filter(el=>!el.closest(excluded)&&visible(el)&&!el.querySelector('h1,h2,h3,h4,h5,p,li,legend,dt,dd,th,td,label')).map(el=>el.innerText?.trim()||el.textContent.trim()).filter(Boolean).join('. ');};
 let session=0,utterance=null,recognition=null,activeButton=null,activeFieldStatus=null,activeSpeechStatus=null,activeHooks=null,startTimer=null;
 const setStatus=(message,local=null)=>{status.textContent=message;if(local)local.textContent=message;};
 const dictateLabel=t('Диктовать','Dictate','Диктант'),stopLabel=t('Завершить диктовку','End dictation','Диктантты аяқтау');
 const resetButton=()=>{if(activeButton){activeButton.textContent=dictateLabel;activeButton.setAttribute('aria-pressed','false');}activeButton=null;activeFieldStatus=null;};
 const clearStartTimer=()=>{if(startTimer!==null){clearTimeout(startTimer);startTimer=null;}};
 const stop=()=>{clearStartTimer();session++;const previous=activeHooks;activeHooks=null;if(hasSpeech)synth.cancel();utterance=null;activeSpeechStatus=null;previous?.state?.('stopped');if(recognition){const old=recognition;recognition=null;try{old.abort();}catch{}}resetButton();};
 const speak=(txt,role=0,local=null,hooks=null)=>{
  stopLecturerVideos(main);stop();if(!hasSpeech){setStatus(t('Озвучивание недоступно в этом браузере.','Read aloud is unavailable in this browser.','Бұл браузерде дыбыстау қолжетімсіз.'),local);hooks?.state?.('error');return;}
  if(!txt.trim()){setStatus(t('Нет открытого текста для озвучивания.','No visible text to read.','Дыбыстайтын ашық мәтін жоқ.'),local);hooks?.state?.('error');return;}
  const chosen=chooseSpeechVoice(deviceVoices(),L,voiceSelect.value,role);
  if(L===2&&!chosen){refreshVoices();setStatus(noKazakhVoice,local);root.open=true;hooks?.state?.('error');return;}
  if(!chosen){refreshVoices();setStatus(t('Голос для русского языка не найден. Установите или включите русский голос в настройках устройства.','No English voice was found. Enable or install an English voice in your device settings.','Қазақша дауыс табылмады.'),local);root.open=true;hooks?.state?.('error');return;}
  activeSpeechStatus=local;activeHooks=hooks;const chunks=speechChunks(txt),id=session;
  const next=index=>{if(id!==session)return;if(index>=chunks.length){utterance=null;activeSpeechStatus=null;activeHooks=null;setStatus(t('Озвучивание завершено.','Reading completed.','Дыбыстау аяқталды.'),local);hooks?.state?.('finished');hooks?.done?.();return;}
   utterance=new window.SpeechSynthesisUtterance(chunks[index]);utterance.lang=speechLocale(L);utterance.volume=Number(volume.value);utterance.rate=hooks?.rate??Number(rate.value);utterance.pitch=speechPitch(chosen);if(chosen){utterance.voice=chosen;utterance.lang=chosen.lang;}const current=utterance;
   const valid=()=>id===session&&utterance===current;
   const fail=()=>{if(!valid())return;clearStartTimer();utterance=null;activeSpeechStatus=null;activeHooks=null;try{synth.cancel();}catch{}setStatus(t('Голос не начал воспроизведение. Проверьте язык и голос в настройках устройства; текст остаётся доступен.','Voice playback did not start. Check device language and voice settings; the text remains available.','Дауыс ойнатыла бастамады. Құрылғы тілі мен дауысты тексеріңіз; мәтін қолжетімді.'),local);hooks?.state?.('error');};
   // Start the portrait only after the synthesizer signals actual playback.
   current.onstart=()=>{if(valid()){clearStartTimer();setStatus(t('Читаю…','Reading…','Оқып жатыр…'),local);hooks?.state?.('reading');}};
   current.onend=()=>{if(valid()){clearStartTimer();next(index+1);}};
   current.onerror=fail;
   setStatus(t('Ожидание запуска голоса…','Waiting for voice playback…','Дауыс іске қосылуын күту…'),local);hooks?.state?.('waiting');
   startTimer=setTimeout(fail,12000);try{synth.speak(current);}catch{fail();}
  };next(0);
 };
 voiceTest.onclick=()=>speak(t('Дыхательная система обеспечивает газообмен между организмом и окружающей средой.','The respiratory system enables gas exchange between the body and the environment.','Түшкіру рефлексі — ағзаның қорғаныш реакциясы. Мұрынның шырышты қабығындағы рецепторлар тітіркенгенде, сигнал үшкіл жүйке арқылы ми бағанына беріледі.'));
 const patientSelector='.advanced-stage,[data-m3-patient],[data-m2-patient-stage],.patient-investigation';
 $('[data-speech-read]').onclick=()=>speak(textFrom(main));
 let selection='';document.addEventListener('selectionchange',()=>{const current=window.getSelection();if(current?.toString().trim()&&main.contains(current.anchorNode)&&main.contains(current.focusNode))selection=current.toString();});
 $('[data-speech-selection]').onclick=()=>speak(selection);
 $('[data-speech-patient]').onclick=()=>speak((()=>{const node=[...main.querySelectorAll(patientSelector)].find(visible);return [textFrom(node),...Array.from(node?.querySelectorAll('.patient-options button')||[]).filter(visible).map(e=>e.textContent.trim())].filter(Boolean).join('. ');})());
 $('[data-speech-mentor]').onclick=()=>speak([...main.querySelectorAll('.patient-feedback,[data-m3-patient-feedback],[data-m2-patient-feedback],.m4-feedback,.m5-feedback')].filter(visible).map(x=>x.textContent.trim()).join('. '),1);
 const stopReading=(local=activeFieldStatus||activeSpeechStatus)=>{stop();setStatus(t('Остановлено.','Stopped.','Тоқтатылды.'),local);};
 const pauseReading=(local=activeSpeechStatus)=>{if(!hasSpeech||!utterance)return;if(synth.paused){synth.resume();setStatus(t('Читаю…','Reading…','Оқып жатыр…'),local);activeHooks?.state?.('reading');}else{synth.pause();setStatus(t('Пауза.','Paused.','Кідіртілді.'),local);activeHooks?.state?.('paused');}};
 $('[data-speech-stop]').onclick=()=>stopReading();
 $('[data-speech-pause]').onclick=()=>pauseReading();
 initLecturerVideos(main,stop);
 initAuthorGreeting(main);
 function openRecordedAnchor(){if(location.hash==='#lecturer-recorded-sneeze'){const recording=main.querySelector('#lecturer-recorded-sneeze');const lecturer=recording?.closest('[data-lecturer-avatar]');if(lecturer)lecturer.open=true;recording?.scrollIntoView({block:'start'});}}
 openRecordedAnchor();window.addEventListener('hashchange',openRecordedAnchor);

 initLecturerAvatar(main.querySelector('[data-lecturer-avatar]'),{available:hasSpeech,speak:(txt,local,hooks)=>speak(txt,0,local,hooks),stop:stopReading,pause:pauseReading});
 // Direct, user-initiated entry point from the laboratory theory brief.
 const labSpeak=main.querySelector('[data-lab-brief-speak]');
 if(labSpeak)labSpeak.onclick=()=>{const avatar=main.querySelector('[data-lecturer-avatar]');if(!avatar)return;avatar.open=true;const play=avatar.querySelector('[data-avatar-play]');avatar.scrollIntoView({block:'start'});if(!play.disabled)play.click();else avatar.querySelector('summary')?.focus();};

 $('[data-speech-read-draft]').onclick=()=>speak(draft.value);
 const startDictation=(field,button,local=null)=>{
  if(!Recognition||field.disabled||field.readOnly)return;
  if(recognition&&activeButton===button){try{recognition.stop();}catch{stop();}setStatus(t('Завершаю диктовку…','Finishing dictation…','Диктант аяқталуда…'),local);return;}
  stopLecturerVideos(main);stop();const active=new Recognition();recognition=active;activeButton=button;activeFieldStatus=local;active.lang=speechLocale(L);active.continuous=false;active.interimResults=false;
  button.textContent=stopLabel;button.setAttribute('aria-pressed','true');
  active.onresult=event=>{if(recognition!==active||!field.isConnected||field.disabled||field.readOnly)return;let words='';for(let i=event.resultIndex;i<event.results.length;i++)if(event.results[i].isFinal)words+=' '+event.results[i][0].transcript;
   if(!words.trim())return;field.value=appendDictation(field.value,words,field.maxLength);field.dispatchEvent(new Event('input',{bubbles:true}));field.dispatchEvent(new Event('change',{bubbles:true}));
   setStatus(t('Текст распознан. Проверьте его перед отправкой.','Speech recognized. Review the text before submitting.','Мәтін танылды. Жібермес бұрын тексеріңіз.'),local);
  };
  active.onerror=event=>{if(recognition!==active)return;setStatus(event.error==='not-allowed'?t('Разрешите доступ к микрофону или введите текст.','Allow microphone access or type your response.','Микрофонға рұқсат беріңіз не мәтін енгізіңіз.'):t('Распознавание недоступно или речь не распознана. Введите текст.','Recognition unavailable or no speech recognized. Type the text.','Тану қолжетімсіз не сөз танылмады. Мәтін енгізіңіз.'),local);};
  active.onend=()=>{if(recognition===active){recognition=null;resetButton();}};
  try{active.start();setStatus(t('Слушаю…','Listening…','Тыңдап жатыр…'),local);}catch{recognition=null;resetButton();setStatus(t('Не удалось начать запись. Введите текст.','Could not start recording. Type the text.','Жазуды бастау мүмкін болмады. Мәтін енгізіңіз.'),local);}
 };
 $('[data-speech-dictate]').onclick=e=>startDictation(draft,e.currentTarget);
 $('[data-speech-copy]').onclick=()=>{const notes=main.querySelector('#workspace-notes');if(!notes)return;notes.value=(notes.value+(notes.value?'\n':'')+draft.value).slice(0,30000);notes.dispatchEvent(new Event('input',{bubbles:true}));main.querySelector('.workspace-save')?.click();setStatus(t('Ответ добавлен в заметки.','Response added to notes.','Жауап жазбаларға қосылды.'));};
 if(!main.querySelector('#workspace-notes'))$('[data-speech-copy]').hidden=true;
 if(!hasSpeech){root.querySelectorAll('[data-speech-read],[data-speech-selection],[data-speech-pause],[data-speech-patient],[data-speech-mentor],[data-speech-read-draft]').forEach(b=>b.disabled=true);setStatus(t('Озвучивание недоступно в этом браузере; текст остаётся доступным.','Read aloud unavailable; text remains available.','Бұл браузерде дыбыстау жоқ; мәтін қолжетімді.'));}
 if(!Recognition){$('[data-speech-dictate]').disabled=true;status.textContent+=(status.textContent?' ':'')+t('Голосовой ввод не поддерживается; введите ответ текстом.','Dictation unsupported; type your response.','Дауыстық енгізу қолдау таппайды; жауапты мәтінмен жазыңыз.');}
 // Each narrative/search field has its own voice controls, including dynamically generated tasks.
 const attached=new WeakMap(),questionAttached=new WeakSet();
 function attachFields(){
  $('[data-speech-patient-controls]').hidden=!main.querySelector(patientSelector);
  for(const field of document.querySelectorAll('#main textarea,#main input[type="search"],#study-global-search,#st-query')){
   if(field.closest('[data-course-speech]')||field.hidden)continue;
   const existing=attached.get(field);if(existing){const disabled=!Recognition||field.disabled||field.readOnly;if(existing.disabled!==disabled)existing.disabled=disabled;continue;}
   const controls=document.createElement('div');controls.className='speech-field-tools';
   const d=document.createElement('button'),s=document.createElement('button'),msg=document.createElement('span');
   d.type=s.type='button';d.textContent=dictateLabel;d.setAttribute('aria-pressed','false');d.disabled=!Recognition||field.disabled||field.readOnly;attached.set(field,d);s.textContent=t('Прослушать','Listen','Тыңдау');s.disabled=!hasSpeech;msg.setAttribute('role','status');msg.setAttribute('aria-live','polite');
   d.onclick=()=>startDictation(field,d,msg);s.onclick=()=>speak(field.value,0,msg);controls.append(d,s,msg);
   (field.closest('label')||field).after(controls);
  }
  for(const q of main.querySelectorAll('.exam-question,.assessment-question')){
   if(questionAttached.has(q))continue;questionAttached.add(q);const button=document.createElement('button');button.type='button';button.className='speech-question-button';button.textContent=t('Озвучить вопрос','Read question','Сұрақты дыбыстау');button.disabled=!hasSpeech;
   button.onclick=()=>speak(textFrom(q));(q.querySelector('legend')||q.firstElementChild)?.after(button);
  }
  for(const button of main.querySelectorAll('[data-speech-read-stage],[data-speech-stop-stage]'))if(button.disabled===hasSpeech)button.disabled=!hasSpeech;
 }
 attachFields();let pending=false;const observer=new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(()=>{pending=false;attachFields();});}});observer.observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['disabled','readonly']});
 document.addEventListener('click',event=>{const button=event.target.closest('button');if(!button)return;const player=button.closest('[data-reflex-player]');if(!player)return;const local=player.querySelector('[data-reflex-speech-status]');if(button.dataset.speechStopStage!==undefined||((button.dataset.reflexStep!==undefined||button.dataset.reflexAction)&&local===activeSpeechStatus)){stop();setStatus(t('Остановлено.','Stopped.','Тоқтатылды.'),local);return;}if(button.dataset.speechReadStage===undefined)return;const stage=player.querySelector('[data-reflex-description]:not([hidden])');if(!stage)return;speak([stage.querySelector('strong')?.textContent,...Array.from(stage.querySelectorAll('p'),el=>el.textContent)].filter(Boolean).join('. '),0,local);});
 window.addEventListener('pagehide',()=>{stop();observer.disconnect();});
}
