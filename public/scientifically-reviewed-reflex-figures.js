// Original teaching pathways, based on the specific publications linked under each figure.
// The diagrams show functional circuits, not a complete connectome.
const T=(ru,en,kz)=>[ru,en,kz];
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const labels=[
 T('Рецепторы и стимул','Receptor & stimulus','Рецептор және әсер'),
 T('Афферентный путь','Afferent pathway','Афференттік жол'),
 T('Центральная интеграция','Central integration','Орталық интеграция'),
 T('Эфферентный путь','Efferent pathway','Эфференттік жол'),
 T('Эффектор и результат','Effector & response','Эффектор және жауап')
];
const colors=['#a96523','#246c9b','#63549c','#247a68','#1d6557'];
const pale=['#fff7e9','#edf6fb','#f2effa','#ebf6f1','#edf7f3'];
const n=(id,c,y,title,detail,h=122)=>({id,c,y,title,detail,h});
const edge=(a,b,kind='normal')=>({a,b,kind});
export const reviewedReflexPathways=[
 {id:'sneeze',title:T('Чихательный рефлекс','Sneezing reflex','Түшкіру рефлексі'),height:345,
  nodes:[
   n('receptor',0,122,T('Слизистая носа','Nasal mucosa','Мұрын шырышты қабығы'),T('Свободные окончания: механические и химические стимулы','Free endings: mechanical and chemical stimuli','Бос ұштар: механикалық және химиялық әсерлер')),
   n('afferent',1,122,T('CN V • V1 / V2','CN V • V1 / V2','CN V • V1 / V2'),T('Тройничный узел → чувствительные ядра','Trigeminal ganglion → sensory nuclei','Үшкіл түйін → сезімтал ядролар')),
   n('center',2,122,T('Стволовые сети','Brainstem circuits','Ми бағанының желілері'),T('Спинномозговое ядро V и дыхательные сети','Spinal trigeminal nucleus and respiratory networks','V жүйкенің жұлындық ядросы және тыныс желілері')),
   n('motor',3,54,T('Дыхательные моторные пути','Respiratory motor output','Тыныстық қимыл жолдары'),T('Диафрагмальный и спинальные нервы','Phrenic and spinal nerves','Көкет және жұлын жүйкелері')),
   n('larynx',3,190,T('Гортань и лицо','Larynx and face','Көмей және бет'),T('Моторные черепные пути, включая X','Cranial motor pathways, including X','Бассүйек-қимыл жолдары, соның ішінде X')),
   n('effect',4,122,T('Защитный выдох','Protective expiration','Қорғаныш дем шығару'),T('Подготовительный вдох → резкий выброс воздуха','Preparatory inspiration → rapid air expulsion','Дайындық дем алуы → ауаны күрт шығару'))
  ],
  edges:[edge('receptor','afferent'),edge('afferent','center'),edge('center','motor'),edge('center','larynx'),edge('motor','effect'),edge('larynx','effect')],
  note:T('CN V — основной сенсорный вход, а не обонятельный нерв. В моторном ответе участвуют несколько нервов; IX не следует обозначать как единственный или обязательный эфферент. Детальный пептидергический путь Li et al. установлен преимущественно в эксперименте на мышах.','CN V is the main sensory input, not the olfactory nerve. Multiple motor nerves contribute; IX is not the sole or obligatory efferent. Li et al. identified the detailed peptidergic pathway primarily in mice.','CN V — иіс сезу жүйкесі емес, негізгі сезімтал кіріс. Қимыл жауабына бірнеше жүйке қатысады; IX жалғыз немесе міндетті эфферент емес. Li және әріптестері пептидергиялық жолды негізінен тышқандарда анықтады.'),
  refs:[['Li et al. Cell, 2021 · PMID 34133943','https://pubmed.ncbi.nlm.nih.gov/34133943/']]
 },
 {id:'cough',title:T('Кашлевой рефлекс','Cough reflex','Жөтел рефлексі'),height:345,
  nodes:[
   n('receptor',0,122,T('Гортань, трахея, бронхи','Larynx, trachea, bronchi','Көмей, кеңірдек, бронхтар'),T('Чувствительные Aδ- и C-афференты','Sensory Aδ and C afferents','Сезімтал Aδ және C афференттері')),
   n('afferent',1,122,T('CN X (vagus)','CN X (vagus)','CN X (vagus)'),T('Вагусные узлы и чувствительные ветви','Vagal ganglia and sensory branches','Кезбе жүйке түйіндері мен сезімтал тармақтары')),
   n('center',2,122,T('NTS и стволовые сети','NTS & brainstem networks','NTS және ми бағаны желілері'),T('Перестройка паттерна дыхания','Reconfiguration of respiratory pattern','Тыныс үлгісінің қайта құрылуы')),
   n('motor',3,54,T('Дыхательные мышцы','Respiratory muscles','Тыныс бұлшықеттері'),T('Диафрагмальный и спинальные моторные нервы','Phrenic and spinal motor nerves','Көкет және жұлын моторлық жүйкелері')),
   n('larynx',3,190,T('Голосовая щель','Glottis','Дауыс саңылауы'),T('Моторные ветви X: управление гортанью','Motor branches of X: laryngeal control','X моторлық тармақтары: көмейді басқару')),
   n('effect',4,114,T('Вдох → сжатие → выдох','Inspiration → compression → expulsion','Дем алу → қысу → шығару'),T('Быстрый воздушный поток очищает дыхательные пути','Rapid airflow aids airway clearance','Жылдам ауа ағыны тыныс жолдарын тазартуға көмектеседі'),122)
  ],
  edges:[edge('receptor','afferent'),edge('afferent','center'),edge('center','motor'),edge('center','larynx'),edge('motor','effect'),edge('larynx','effect')],
  note:T('Типичный кашель включает вдох, компрессионную фазу при закрытой голосовой щели и выброс воздуха после её открытия. Чувствительность кашлевых афферентов неоднородна, а NTS — часть распределённой сети, не единственный «центр кашля».','Typical cough includes inspiration, compression with the glottis closed, and expulsion after it opens. Cough afferents are heterogeneous; NTS is part of a distributed network, not a single cough center.','Әдеттегі жөтел дем алуды, дауыс саңылауы жабық кездегі қысу фазасын және ашылғаннан кейін ауа шығаруды қамтиды. Афференттер әркелкі; NTS — жалғыз орталық емес, таралған желінің бөлігі.'),
  refs:[['Canning et al. CHEST, 2014 · PMID 25188530','https://pubmed.ncbi.nlm.nih.gov/25188530/'],['CHEST, 2021 · cough phenomenology','https://pmc.ncbi.nlm.nih.gov/articles/PMC8640837/']]
 },
 {id:'hering',title:T('Рефлекс Геринга — Брейера при растяжении','Hering–Breuer inflation reflex','Геринг — Брейер созылу рефлексі'),height:305,
  nodes:[
   n('receptor',0,74,T('SAR • растяжение','SAR • stretch','SAR • созылу'),T('Медленно адаптирующиеся рецепторы стенки дыхательных путей','Slowly adapting airway stretch receptors','Тыныс жолдарының баяу бейімделетін созылу рецепторлары'),130),
   n('afferent',1,74,T('CN X (vagus)','CN X (vagus)','CN X (vagus)'),T('Миелинизированные вагусные афференты','Myelinated vagal afferents','Миелинді вагустық афференттер'),130),
   n('center',2,74,T('NTS и дыхательные сети','NTS & respiratory circuits','NTS және тыныс желілері'),T('Нейроны второго порядка → переключение вдоха','Second-order neurons → inspiratory phase switching','Екінші реттік нейрондар → дем алу фазасының ауысуы'),130),
   n('motor',3,74,T('↓ Инспираторный драйв','↓ Inspiratory drive','↓ Инспираторлық қозу'),T('Меньше импульсов к диафрагме и межрёберным мышцам','Reduced output to diaphragm and intercostal muscles','Көкет пен қабырғааралық бұлшықеттерге импульс азаяды'),130),
   n('effect',4,74,T('Окончание вдоха','Inspiration ends','Дем алу аяқталады'),T('Ограничивается дальнейшее растяжение','Limits further inflation','Әрі қарай созылу шектеледі'),130)
  ],
  edges:[edge('receptor','afferent'),edge('afferent','center'),edge('center','motor','inhibit'),edge('motor','effect')],
  feedback:T('Отрицательная обратная связь: дальнейшее растяжение ограничено','Negative feedback: further inflation is limited','Теріс кері байланыс: әрі қарай созылу шектеледі'),
  note:T('SAR возбуждают нейроны NTS; итоговое действие на инспираторную активность тормозное (⊣). Объём 1500 мл не является универсальным порогом: при спокойном дыхании взрослого вклад рефлекса обычно невелик. Детали синаптических связей основаны главным образом на экспериментальных исследованиях.','SAR inputs excite NTS neurons; net influence on inspiratory activity is inhibitory (⊣). 1500 mL is not a universal threshold: the reflex usually contributes little during quiet adult breathing. Detailed synaptic pathways derive mainly from experimental studies.','SAR NTS нейрондарын қоздырады; инспираторлық белсенділікке қорытынды әсер тежегіш (⊣). 1500 мл әмбебап шек емес: ересектің тыныш тынысында үлесі әдетте аз. Синапстық байланыстар негізінен эксперименттерде зерттелген.'),
  refs:[['Schelegle & Green, Respir Physiol, 2001','https://doi.org/10.1016/S0034-5687(00)00202-4'],['Ion channels in respiratory rhythm generation and sensorimotor integration · PMC12321211','https://pmc.ncbi.nlm.nih.gov/articles/PMC12321211/']]
 },
 {id:'diving',title:T('Нырятельный рефлекс','Diving response','Сүңгу рефлексі'),height:345,
  nodes:[
   n('receptor',0,122,T('Лицо и область носа','Face and nasal region','Бет және мұрын аймағы'),T('Охлаждение; апноэ усиливает реакцию','Cooling; apnea augments response','Салқындау; апноэ жауапты күшейтеді')),
   n('afferent',1,122,T('CN V • чувствительные ветви','CN V • sensory branches','CN V • сезімтал тармақтар'),T('Тригеминальная передача в ствол мозга','Trigeminal input to brainstem','Үшкіл жүйке арқылы ми бағанына')),
   n('center',2,122,T('Автономные сети ствола','Brainstem autonomic circuits','Ми бағанының вегетативтік желілері'),T('Координация сердечных и сосудистых выходов','Coordination of cardiac and vascular outputs','Жүрек пен тамырлық шығуларды үйлестіру')),
   n('vagus',3,54,T('Парасимпатический X','Parasympathetic X','Парасимпатикалық X'),T('Вагус к сердцу; M2','Cardiac vagus; M2','Жүрекке кезбе жүйке; M2')),
   n('symp',3,190,T('Симпатический путь','Sympathetic pathway','Симпатикалық жол'),T('Периферические сосуды; α₁','Peripheral vessels; α₁','Шеткі тамырлар; α₁')),
   n('heart',4,54,T('Сердце','Heart','Жүрек'),T('↓ Частота сердечных сокращений','↓ Heart rate','↓ Жүрек соғу жиілігі')),
   n('vessel',4,190,T('Резистивные сосуды','Resistance vessels','Резистивтік тамырлар'),T('↑ Сопротивление; перераспределение кровотока','↑ Resistance; blood-flow redistribution','↑ Кедергі; қан ағынын қайта бөлу'))
  ],
  edges:[edge('receptor','afferent'),edge('afferent','center'),edge('center','vagus'),edge('center','symp'),edge('vagus','heart'),edge('symp','vessel')],
  note:T('Брадикардия и периферическая вазоконстрикция возникают параллельно, а не последовательно. При апноэ хеморефлексы также могут усиливать ответ. Детальные стволовые сети изучались у млекопитающих; выраженность ответа у человека вариабельна.','Bradycardia and peripheral vasoconstriction occur in parallel, not sequentially. Chemoreflexes may augment the response during apnea. Detailed brainstem circuits were studied in mammals; human response magnitude varies.','Брадикардия мен шеткі вазоконстрикция бірінен кейін бірі емес, қатар жүреді. Апноэ кезінде хеморефлекстер де жауапты күшейтуі мүмкін. Ми бағанының желілері сүтқоректілерде зерттелген; адамда жауаптың айқындылығы өзгермелі.'),
  refs:[['Panneton. Physiology, 2013 · PMID 23997188','https://pmc.ncbi.nlm.nih.gov/articles/PMC3768097/'],['Mechanism of the human diving response · PMID 8018553','https://pubmed.ncbi.nlm.nih.gov/8018553/']]
 },
 {id:'chemo',title:T('Хеморецепторный ответ: два компонента','Chemoreceptor response: two components','Хеморецепторлық жауап: екі компонент'),height:428,
  nodes:[
   n('carotid',0,53,T('Каротидные тельца','Carotid bodies','Каротид денешіктері'),T('↓ PaO₂ / ↑ PaCO₂ / ↓ pH','↓ PaO₂ / ↑ PaCO₂ / ↓ pH','↓ PaO₂ / ↑ PaCO₂ / ↓ pH'),114),
   n('aortic',0,173,T('Аортальные тельца','Aortic bodies','Қолқа денешіктері'),T('Артериальные газовые стимулы','Arterial blood-gas stimuli','Артериялық қан газдарының әсері'),114),
   n('central',0,293,T('CO₂ в мозге','Brain CO₂','Мидағы CO₂'),T('↑ H⁺, ↓ pH межклеточной среды','↑ H⁺, ↓ extracellular pH','↑ H⁺, ↓ жасушааралық pH'),114),
   n('ix',1,53,T('CN IX • нерв Геринга','CN IX • Hering nerve','CN IX • Геринг жүйкесі'),T('Каротидный афферентный путь','Carotid sensory pathway','Каротидтік афференттік жол'),114),
   n('x',1,173,T('CN X (vagus)','CN X (vagus)','CN X (vagus)'),T('Аортальный афферентный путь','Aortic sensory pathway','Қолқалық афференттік жол'),114),
   n('local',1,293,T('Локальная рецепция','Local sensing','Жергілікті рецепция'),T('Внутри ЦНС, без периферического нерва','Within CNS; no peripheral nerve','ОЖЖ ішінде, шеткі жүйкесіз'),114),
   n('nts',2,112,T('NTS','NTS','NTS'),T('Входы периферических хеморецепторов','Peripheral chemoreceptor inputs','Шеткі хеморецептор кірістері'),114),
   n('rtn',2,293,T('RTN и другие сети','RTN & other networks','RTN және басқа желілер'),T('Центральная хемочувствительность','Central chemosensitivity','Орталық хемосезімталдық'),114),
   n('motor',3,175,T('↑ Дыхательный драйв','↑ Respiratory drive','↑ Тыныстық қозу'),T('Дыхательные сети → диафрагмальный и межрёберные нервы','Respiratory circuits → phrenic and intercostal nerves','Тыныс желілері → көкет және қабырғааралық жүйкелер'),130),
   n('effect',4,175,T('↑ Вентиляция','↑ Ventilation','↑ Вентиляция'),T('Мышцы дыхания; коррекция газов и pH','Respiratory muscles; gas and pH correction','Тыныс бұлшықеттері; газдар мен pH түзетілуі'),130)
  ],
  edges:[edge('carotid','ix'),edge('aortic','x'),edge('ix','nts'),edge('x','nts'),edge('central','local'),edge('local','rtn'),edge('nts','motor'),edge('rtn','motor'),edge('motor','effect')],
  note:T('Гипоксемический вентиляционный ответ прежде всего обеспечивают каротидные тельца. CO₂/pH чувствуют периферические и центральные компоненты; центральная рецепция внутри ЦНС не проходит по IX или X. RTN — важный узел, но не единственный центральный сенсор.','Carotid bodies principally mediate the hypoxemic ventilatory response. Peripheral and central components sense CO₂/pH; central sensing is within the CNS, not via IX or X. RTN is a major node but not the sole central sensor.','Гипоксемиялық вентиляциялық жауапты негізінен каротид денешіктері қамтамасыз етеді. CO₂/pH-ты шеткі және орталық компоненттер сезеді; орталық рецепция ОЖЖ ішінде жүреді, IX немесе X арқылы емес. RTN — маңызды, бірақ жалғыз орталық сенсор емес.'),
  refs:[['Carotid body chemoreceptors · Physiol Rev, 2021 · PMID 33570461','https://pmc.ncbi.nlm.nih.gov/articles/PMC8526340/'],['Guyenet & Bayliss. Central respiratory chemoreception, 2022','https://pmc.ncbi.nlm.nih.gov/articles/PMC10557475/']]
 }
];
const xpos=c=>12+200*c, W=176;
function drawGraph(d,L){
 const nodes=Object.fromEntries(d.nodes.map(n=>[n.id,n]));
 const connectors=d.edges.map(({a,b,kind})=>{
  const f=nodes[a],t=nodes[b],x=xpos(f.c)+W,y=f.y+f.h/2,x2=xpos(t.c),y2=t.y+t.h/2,mid=(x+x2)/2;
  const col=kind==='inhibit'?'#a95149':colors[t.c], path='M'+x+' '+y+' C'+mid+' '+y+' '+mid+' '+y2+' '+(x2-6)+' '+y2;
  return '<g fill="none" stroke="'+col+'" stroke-width="2.8" stroke-linecap="round"><path d="'+path+'"'+(kind==='inhibit'?' stroke-dasharray="5 3"':'')+'/>'+(kind==='inhibit'?'<path d="M'+(x2-6)+' '+(y2-9)+'v18" stroke-width="3.4"/>':'<path d="M'+(x2-13)+' '+(y2-5)+' L'+(x2-5)+' '+y2+' L'+(x2-13)+' '+(y2+5)+'" stroke-width="2.8"/>')+'</g>';
 }).join('');
 const feedback=d.feedback?'<path d="M900 204 V248 H100 V212" stroke="#a95149" stroke-width="2.5" stroke-dasharray="6 5" fill="none"/><path d="M93 220L100 212 107 220" fill="none" stroke="#a95149" stroke-width="2.5"/><rect x="165" y="238" width="670" height="30" rx="10" fill="#fff6ed"/><text x="500" y="259" fill="#853c35" font-size="14" font-weight="650" text-anchor="middle">'+esc(d.feedback[L])+'</text>':'';
 const head=labels.map((lab,c)=>'<rect x="'+xpos(c)+'" y="8" width="'+W+'" height="35" rx="8" fill="'+colors[c]+'"/><foreignObject x="'+(xpos(c)+4)+'" y="8" width="'+(W-8)+'" height="35"><div xmlns="http://www.w3.org/1999/xhtml" style="font:700 13px/1.13 system-ui,sans-serif;color:white;text-align:center;height:35px;display:flex;align-items:center;justify-content:center;padding:1px 2px;box-sizing:border-box">'+esc(lab[L])+'</div></foreignObject>').join('');
 return '<svg viewBox="0 0 1000 '+d.height+'" role="img" aria-label="'+esc(d.title[L])+'" class="reviewed-reflex-svg"><rect width="1000" height="'+d.height+'" rx="14" fill="#f7faf8"/>'+head+connectors+feedback+d.nodes.map(p=>'<g><rect x="'+xpos(p.c)+'" y="'+p.y+'" width="'+W+'" height="'+p.h+'" rx="12" fill="'+pale[p.c]+'" stroke="'+colors[p.c]+'" stroke-width="1.5"/><rect x="'+(xpos(p.c)+1)+'" y="'+(p.y+10)+'" width="4" height="'+(p.h-20)+'" rx="2" fill="'+colors[p.c]+'"/><foreignObject x="'+(xpos(p.c)+12)+'" y="'+(p.y+7)+'" width="'+(W-21)+'" height="'+(p.h-14)+'"><div xmlns="http://www.w3.org/1999/xhtml" style="height:100%;display:flex;flex-direction:column;justify-content:center;gap:5px;color:#183f3a;font:14px/1.2 system-ui,sans-serif;overflow-wrap:anywhere;box-sizing:border-box"><strong style="font-size:15px;line-height:1.17;color:'+colors[p.c]+'">'+esc(p.title[L])+'</strong><span>'+esc(p.detail[L])+'</span></div></foreignObject></g>').join('')+'</svg>';
}
function responsivePath(d,L){
 // Mobile preserves the topology: nodes in the same column are parallel, not steps.
 return '<div class="reviewed-mobile-path" aria-label="'+esc(T('Рефлекторная дуга, текстовая схема','Reflex arc, text diagram','Рефлекс доғасының мәтіндік сызбасы')[L])+'">'+labels.map((lab,c)=>'<div class="reviewed-mobile-stage" style="--stage-color:'+colors[c]+';--stage-pale:'+pale[c]+'"><h5>'+esc(lab[L])+'</h5><div>'+d.nodes.filter(n=>n.c===c).map(n=>'<p><strong>'+esc(n.title[L])+'</strong><span>'+esc(n.detail[L])+'</span></p>').join('')+'</div></div>').join('')+(d.feedback?'<p class="reviewed-mobile-feedback">'+esc(d.feedback[L])+'</p>':'')+'</div>';
}
export function scientificallyReviewedReflexFigures(L){
 return '<section class="scientifically-reviewed-reflex-figures" id="scientifically-reviewed-reflex-figures"><h3>'+T('Научно уточнённые схемы дыхательных рефлексов','Scientific pathways of respiratory reflexes','Тыныс рефлекстерінің ғылыми нақтыланған сызбалары')[L]+'</h3><p class="reviewed-reflex-intro">'+T('Пять рефлексов: от рецептора до эффектора. Цветом различены сенсорный, центральный и моторный участки. Стрелки обозначают направление сигнала, ⊣ — суммарное тормозное влияние. Схемы функциональные, не анатомическая карта всех синапсов.','Five reflexes from receptor to effector. Colors distinguish sensory, central and motor components. Arrows indicate signal direction; ⊣ denotes net inhibition. Functional diagrams, not complete anatomical connectomes.','Рецептордан эффекторға дейінгі бес рефлекс. Түстер сезімтал, орталық және моторлық бөліктерді ажыратады. Жебелер сигнал бағытын, ⊣ қорытынды тежегіш әсерді білдіреді. Сызбалар функционалдық, барлық синапстардың анатомиялық картасы емес.')[L]+'</p>'+reviewedReflexPathways.map(d=>'<figure class="reviewed-reflex-figure" data-reviewed-reflex="'+d.id+'"><h4>'+esc(d.title[L])+'</h4>'+drawGraph(d,L)+responsivePath(d,L)+'<figcaption><div class="reviewed-reflex-qualification"><strong>'+T('Научное уточнение','Scientific qualification','Ғылыми нақтылау')[L]+'</strong><p>'+esc(d.note[L])+'</p></div><div class="reviewed-reflex-sources"><strong>'+T('Первоисточники и обзоры','Research and reviews','Зерттеулер мен шолулар')[L]+'</strong>'+d.refs.map(([title,url])=>'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>').join('')+'</div></figcaption></figure>').join('')+'<p class="reviewed-reflex-abbreviations">'+T('CN — черепной нерв; NTS — ядро одиночного пути; RTN — ретротрапециевидное ядро; SAR — медленно адаптирующиеся рецепторы растяжения.','CN — cranial nerve; NTS — nucleus tractus solitarius; RTN — retrotrapezoid nucleus; SAR — slowly adapting stretch receptor.','CN — бассүйек жүйкесі; NTS — жалғыз жол ядросы; RTN — ретротрапеция тәрізді ядро; SAR — баяу бейімделетін созылу рецепторы.')[L]+'</p></section>';
}
