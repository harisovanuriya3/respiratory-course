import {labBriefs} from './lab-brief-r77.js';
import {reviewedReflexPathways} from './scientifically-reviewed-reflex-figures.js';
import {reflexLearning} from './reflex-learning-explanations.js';
import {modules,sections} from './content.js';
import {academicTopicText} from './academic-master-chapters.js';
import {curatedAcademic} from './academic-curator.js';
import {practiceWorkshops} from './practice-workshops.js';
import {courseQuestions} from './course-assessment-bank.js';
import {r2Previews} from './r2-media-previews.js';

// Original teaching directions, each linked to the actual module/section.
// Physiological statements and exercise prompts below come from existing course data.
const instructions={
 objectives:[
 'К концу изучения модуля вы должны уметь объяснить механизм, назвать измеряемые показатели и связать их с функцией. Используйте цели ниже как контрольный список.',
 'By the end of this module, explain the mechanism, identify measurable variables and connect them to function. Use the objectives below as a checklist.',
 'Модуль соңында механизмді түсіндіріп, өлшенетін көрсеткіштерді атаңыз және оларды қызметпен байланыстырыңыз. Төмендегі мақсаттарды бақылау тізімі ретінде пайдаланыңыз.'],
 pretest:[
 'Сначала выполните входной блиц самостоятельно, не открывая теорию и подсказки. Объясните себе причину каждого выбора; отметьте темы, к которым нужно вернуться после проверки.',
 'Complete the pretest independently before opening theory or hints. Explain each choice to yourself and mark topics to revisit after checking your answers.',
 'Алдымен теория мен нұсқауларды ашпай, кіріспе тестті өз бетіңізше орындаңыз. Әр таңдауды негіздеп, тексеруден кейін қай тақырыпқа оралу керегін белгілеңіз.'],
 theory:[
 'Проследите последовательность: исходное условие, механизм, изменение измеряемого показателя и функциональное следствие. Сопоставьте объяснение с иллюстрацией, затем проверьте понимание в практическом разделе.',
 'Trace the sequence: initial condition, mechanism, change in a measured variable and functional consequence. Compare the explanation with the illustration, then check understanding in the practice section.',
 'Бастапқы жағдайды, механизмді, өлшенетін көрсеткіштің өзгеруін және қызметтік нәтижені ретімен талдаңыз. Түсіндірмені суретпен салыстырып, практикалық бөлімде біліміңізді тексеріңіз.'],
 'one-minute':[
 'Вспомните три главных положения темы. Попробуйте за одну минуту сформулировать, что меняется, почему и при каких условиях вывод справедлив.',
 'Recall three main points. In one minute, try to state what changes, why, and under what conditions the conclusion holds.',
 'Тақырыптың үш негізгі тұжырымын еске түсіріңіз. Бір минут ішінде не өзгеретінін, неліктен және қандай жағдайда қорытынды дұрыс екенін айтыңыз.'],
 clinical:[
 'Разбирая клиническую связь, сначала отделите наблюдаемые данные от предположений. Сопоставьте физиологический механизм с измерениями; один показатель не является достаточным диагнозом.',
 'For the clinical bridge, separate observed data from assumptions first. Link the physiological mechanism to measurements; a single measurement is insufficient for diagnosis.',
 'Клиникамен байланысты талдағанда алдымен нақты деректерді болжамдардан ажыратыңыз. Физиологиялық механизмді өлшемдермен салыстырыңыз; бір көрсеткіш диагноз қоюға жеткіліксіз.'],
 interactive:[
 'Перед виртуальным экспериментом зафиксируйте исходные значения и прогноз. Меняйте одну переменную за раз, наблюдайте график или результат, затем запишите вывод и ограничения модели.',
 'Before the virtual experiment, record baseline values and a prediction. Change one variable at a time, observe the graph or output, then record your conclusion and model limitations.',
 'Виртуалды тәжірибе алдында бастапқы мәндер мен болжамды тіркеңіз. Бір уақытта бір айнымалыны өзгертіп, графикті немесе нәтижені бақылаңыз; қорытынды мен модель шектеулерін жазыңыз.'],
 practice:[
 'Выполните задачу самостоятельно: выпишите исходные данные, единицы и нужное соотношение. Проверьте численный результат и только затем откройте решение и объясните физиологический смысл.',
 'Solve the exercise independently: list inputs, units and the governing relation. Check the numerical result, then open the solution and explain its physiological meaning.',
 'Есепті өз бетіңізше шығарыңыз: бастапқы деректерді, өлшем бірліктерін және қажетті қатынасты жазыңыз. Сандық нәтижені тексеріп, содан кейін шешімді ашып, физиологиялық мағынасын түсіндіріңіз.'],
 cases:[
 'Прочитайте условие, выделите существенные факты, определите возможные механизмы и выберите ответ. Сначала обоснуйте решение самостоятельно, затем изучите обратную связь.',
 'Read the case, identify relevant observations, consider possible mechanisms and choose an answer. Justify your decision independently before reviewing the feedback.',
 'Есеп шартын оқып, маңызды деректерді бөліп, ықтимал механизмдерді анықтап, жауап таңдаңыз. Кері байланысты қарамас бұрын шешіміңізді өз бетіңізше негіздеңіз.'],
 tests:[
 'Выберите ответ без подсказки. В расчётных заданиях проверьте единицы и формулу; в теоретических — причинно-следственную связь. После отправки разберите ошибки и объяснения.',
 'Choose an answer without hints. For calculations, check units and the formula; for conceptual items, check the causal relationship. Review errors and explanations after submitting.',
 'Жауапты нұсқаусыз таңдаңыз. Есепте бірліктер мен формуланы, теориялық сұрақта себеп-салдар байланысын тексеріңіз. Тапсырған соң қателер мен түсіндірмелерді талдаңыз.'],
 questions:[
 'Подготовьте аргументированный ответ: сначала сформулируйте тезис, затем объясните механизм и приведите пример. Сравните свой ответ с ориентиром после самостоятельной попытки.',
 'Prepare a reasoned answer: state a claim, explain the mechanism and give an example. Compare your response with the guide after an independent attempt.',
 'Негізделген жауап дайындаңыз: тұжырым айтып, механизмді түсіндіріп, мысал келтіріңіз. Өз бетіңізше жауап бергеннен кейін оны нұсқаулықпен салыстырыңыз.'],
 'virtual-patient':[
 'В каждом этапе сначала прочитайте данные пациента, затем выберите наиболее информативное действие и обоснуйте его. Обратная связь появится после выбора. Это учебная модель, а не персональный клинический протокол.',
 'At each stage, first read the patient data, then select and justify the most informative action. Feedback appears after the choice. This is a teaching model, not an individual clinical protocol.',
 'Әр кезеңде алдымен пациент деректерін оқып, ең ақпаратты әрекетті таңдап, негіздеңіз. Кері байланыс таңдаудан кейін беріледі. Бұл — оқу моделі, жеке клиникалық хаттама емес.'],
 media:[
 'Рассмотрите анатомические структуры и направление процесса. Проследите элементы рисунка или анимации от начала к результату, затем сопоставьте их с теорией и источником. Условная схема не равна измерению.',
 'Examine the anatomical structures and direction of the process. Follow the figure or animation from input to outcome, then compare it with the theory and source. A schematic is not a measurement.',
 'Анатомиялық құрылымдар мен үдеріс бағытын қараңыз. Сурет немесе анимация элементтерін басталуынан нәтижесіне дейін бақылап, теориямен және дереккөзбен салыстырыңыз. Сызба өлшеммен бірдей емес.'],
 glossary:[
 'Разберите определения терминов этого модуля. Для каждой величины укажите единицу измерения; для структуры — расположение и функцию. Проверьте, не смешиваете ли близкие понятия.',
 'Review the definitions in this module. For each quantity state its unit; for each structure identify location and function. Check that related concepts are not being confused.',
 'Модуль терминдерінің анықтамаларын талдаңыз. Әр шама үшін өлшем бірлігін, әр құрылым үшін орналасуы мен қызметін атаңыз. Ұқсас ұғымдарды шатастырмайтыныңызды тексеріңіз.'],
 voice:[
 'Закройте текст и объясните тему своими словами: назовите стимул или условие, физиологический механизм и результат. Запишите ответ голосом или текстом, проверьте распознавание и дополните его.',
 'Close the text and explain the topic in your own words: name the stimulus or condition, physiological mechanism and outcome. Record by voice or type, verify the transcription and improve your answer.',
 'Мәтінді жауып, тақырыпты өз сөзіңізбен түсіндіріңіз: стимул немесе жағдай, физиологиялық механизм және нәтиже. Жауапты дауыспен не мәтінмен жазыңыз, танылған мәтінді тексеріп, толықтырыңыз.'],
 progress:[
 'Оцените отдельно понимание механизма, расчёт или применение и способность объяснить ограничения. Отметьте выполненные разделы; отметка о посещении не заменяет результат теста.',
 'Evaluate mechanism understanding, calculation or application, and ability to explain limitations separately. Mark completed sections; a visit marker is not a test score.',
 'Механизмді түсінуді, есептеу немесе қолдануды және шектеулерді түсіндіру қабілетін бөлек бағалаңыз. Аяқталған бөлімдерді белгілеңіз; кіру белгісі тест нәтижесін алмастырмайды.'],
 notes:[
 'Запишите своими словами ключевой механизм и пример. Нарисуйте причинную цепочку, укажите величины и единицы, отметьте непонятные вопросы. Позже вернитесь к ним с опорой на источники.',
 'Write the key mechanism and an example in your own words. Sketch the causal chain, variables and units, and note unresolved questions. Revisit them later using the references.',
 'Негізгі механизм мен мысалды өз сөзіңізбен жазыңыз. Себептік тізбекті, шамалар мен өлшем бірліктерін көрсетіп, түсініксіз сұрақтарды белгілеңіз. Кейін дереккөздерге сүйеніп оралыңыз.'],
 references:[
 'Сопоставьте утверждения учебника с указанными источниками. Проверяйте, относится ли материал к нужному механизму, каковы условия измерений и границы применимости. Откройте источник и запишите библиографические данные.',
 'Compare textbook claims with the listed references. Check that the material addresses the mechanism, measurement conditions and scope of applicability. Open the source and record bibliographic details.',
 'Оқулық тұжырымдарын көрсетілген дереккөздермен салыстырыңыз. Материалдың қажетті механизмге қатысын, өлшеу шарттарын және қолданылу шегін тексеріңіз. Дереккөзді ашып, библиографиялық деректерді жазыңыз.']
};
const t=(L,...values)=>values[L];
const plain=s=>String(s??'').replace(/<[^>]*>/g,' ').replace(/&(?:amp|quot|lt|gt|#39|nbsp);/g,x=>({'&amp;':'&','&quot;':'"','&lt;':'<','&gt;':'>','&#39;':"'",'&nbsp;':' '})[x]).replace(/\s+/g,' ').trim();
export function splitSpeech(text,L){
 const raw=String(text??'').replace(/\s+/g,' ').trim();if(!raw)return [];
 return (typeof Intl.Segmenter==='function'?[...new Intl.Segmenter(['ru','en','kk'][L],{granularity:'sentence'}).segment(raw)].map(s=>s.segment.trim()):raw.match(/[^.!?]+(?:[.!?]+|$)/g)||[raw]).filter(Boolean);
}
// Only non-assessment sections use supplementary explanatory text; quiz, pretest,
// cases and patient guides never import answers or solutions.
const safeAcademic=new Set(['clinical','interactive','glossary']);
function academicExcerpt(mid,section,L){
 if(!safeAcademic.has(section))return '';
 const html=curatedAcademic(mid,section,L).replace(/<details\b[\s\S]*?<\/details>/gi,'').replace(/<form\b[\s\S]*?<\/form>/gi,'');
 const p=html.match(/<p(?:\s[^>]*)?>([\s\S]*?)<\/p>/i)?.[1];
 const s=plain(p);return s.length>=40&&s.length<=1150?s:'';
}
export function sectionLectureParts(mid,L,section='theory'){
 const topic=modules.find(m=>m.id===mid)?.title[L],sectionTitle=sections.find(s=>s[0]===section)?.[L+1],method=instructions[section]?.[L];
 if(!topic||!sectionTitle||!method)return [];
 const introduction=t(L,'Тема: ','Topic: ','Тақырып: ')+topic+'. '+t(L,'Раздел: ','Section: ','Бөлім: ')+sectionTitle+'.';
 const raw=academicTopicText(mid,L),figure=r2Previews[mid],workshop=practiceWorkshops[mid];
 const parts=[introduction];
 const add=x=>{for(const p of splitSpeech(x,L))if(!parts.includes(p))parts.push(p);};
 if(section==='theory'){add(raw);if(figure?.caption?.[L])add(figure.caption[L]);add(method);}
 else if(section==='interactive'&&labBriefs[mid-1]){const brief=labBriefs[mid-1];add(brief.mechanism[L]);add(brief.experiment[L]);add(method);}
 else if(section==='one-minute'){add(method);add(raw);}
 else if(section==='objectives'){add(method);add(splitSpeech(raw,L)[0]);}
 else if(section==='media'){add(method);if(figure?.title?.[L])add(t(L,'Учебная иллюстрация: ','Learning illustration: ','Оқу суреті: ')+figure.title[L]+'.');add(figure?.caption?.[L]);}
 else if(section==='practice'){add(method);if(workshop?.problem?.[L])add(t(L,'Пример задания из практикума. ','Example from the practice section. ','Практикумнан тапсырма мысалы. ')+workshop.problem[L]);}
 else if(section==='questions'){add(method);if(workshop?.question?.[L])add(t(L,'Вопрос для обсуждения. ','Discussion question. ','Талқылау сұрағы. ')+workshop.question[L]);}
 else if(section==='cases'){add(method);const prompt=courseQuestions(mid,'cases')[0]?.q?.[L];if(prompt)add(t(L,'Пример вопроса из банка задач. ','Example question from the case bank. ','Есептер қорынан сұрақ мысалы. ')+prompt);}
 else if(section==='voice'){add(method);if(workshop?.question?.[L])add(t(L,'Попробуйте ответить на вопрос. ','Try answering this question. ','Осы сұраққа жауап беріп көріңіз. ')+workshop.question[L]);}
 else if(section==='references'){add(method);if(figure?.sourceLabel)add(t(L,'Источник, указанный для учебной иллюстрации: ','Source listed for the learning illustration: ','Оқу суретіне көрсетілген дереккөз: ')+figure.sourceLabel+'.');}
 else {add(method);const excerpt=academicExcerpt(mid,section,L);if(excerpt)add(excerpt);}
 return parts;
}

export const lecturerReflexChoices=reviewedReflexPathways.map(({id,title})=>({id,title}));
export function reflexLectureParts(id,L){
 const pathway=reviewedReflexPathways.find(p=>p.id===id),lesson=reflexLearning[id];
 if(!pathway||!lesson||![0,1,2].includes(L))return [];
 return [pathway.title[L]+'.',...lesson.stages.flatMap(row=>splitSpeech(row[L],L)),...splitSpeech(lesson.physiology[L],L),...splitSpeech(pathway.note[L],L)];
}
