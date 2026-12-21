// These are topic-linked reading resources, not page-by-page citations to every claim.
// URLs and titles checked against the actual source records on 18 Dec 2026.
const OS='https://openstax.org/books/anatomy-and-physiology-2e/pages/';
const make=(title,url,type='chapter')=>({title,url,type});
export const evidenceR66={
 dlco:make('Graham et al. 2017 ERS/ATS standards for single-breath carbon monoxide uptake in the lung','https://doi.org/10.1183/13993003.00016-2016','standard'),
 stretch:make('StatPearls — Physiology, Hering–Breuer Reflex','https://www.ncbi.nlm.nih.gov/books/NBK551725/','review'),
 anatomy:make('OpenStax, Anatomy and Physiology 2e, §22.1 — Organs and Structures of the Respiratory System',OS+'22-1-organs-and-structures-of-the-respiratory-system'),
 lungs:make('OpenStax, Anatomy and Physiology 2e, §22.2 — The Lungs',OS+'22-2-the-lungs'),
 mechanics:make('OpenStax, Anatomy and Physiology 2e, §22.3 — The Process of Breathing',OS+'22-3-the-process-of-breathing'),
 exchange:make('OpenStax, Anatomy and Physiology 2e, §22.4 — Gas Exchange',OS+'22-4-gas-exchange'),
 transport:make('OpenStax, Anatomy and Physiology 2e, §22.5 — Transport of Gases',OS+'22-5-transport-of-gases'),
 altitude:make('Physiology and pathophysiology with ascent to altitude (2010)','https://pubmed.ncbi.nlm.nih.gov/20442648/','review'),
 adaptation:make('OpenStax, Anatomy and Physiology 2e, §22.6 — Modifications in Respiratory Functions',OS+'22-6-modifications-in-respiratory-functions'),
 acid:make('OpenStax, Anatomy and Physiology 2e, §26.4 — Acid-Base Balance',OS+'26-4-acid-base-balance'),
 lungphys:make('StatPearls — Physiology, Lung','https://www.ncbi.nlm.nih.gov/books/NBK545177/','review'),
 vq:make('Sarkar et al. Mechanisms of hypoxemia (Lung India, 2017)','https://pmc.ncbi.nlm.nih.gov/articles/PMC5234199/','review'),
 deadspace:make('Robertson. Dead space: the physiology of wasted ventilation (European Respiratory Journal, 2015)','https://doi.org/10.1183/09031936.00137614','review'),
 pvr:make('StatPearls — Physiology, Pulmonary Vasoconstriction','https://www.ncbi.nlm.nih.gov/books/NBK499962/','review'),
 neural:make('Ion channels in respiratory rhythm generation and sensorimotor integration (Neuron, 2025)','https://pmc.ncbi.nlm.nih.gov/articles/PMC12321211/','review'),
 sneeze:make('Li et al. Sneezing reflex is mediated by a peptidergic pathway from nose to brainstem (Cell, 2021)','https://pubmed.ncbi.nlm.nih.gov/34133943/','research'),
 cough:make('Canning et al. Anatomy and neurophysiology of cough (CHEST, 2014)','https://pubmed.ncbi.nlm.nih.gov/25188530/','review'),
 chemo:make('Guyenet & Bayliss. Central respiratory chemoreception','https://pmc.ncbi.nlm.nih.gov/articles/PMC10557475/','review'),
 sleep:make('Central sleep apnoea — a clinical review (section on normal sleep physiology)','https://pmc.ncbi.nlm.nih.gov/articles/PMC4454847/','review'),
 dive:make('Pulmonary Physiology and Medicine of Diving (2023)','https://pubmed.ncbi.nlm.nih.gov/37369217/','review'),
 spirometry:make('Graham et al. Standardization of Spirometry 2019 Update (ATS/ERS)','https://pmc.ncbi.nlm.nih.gov/articles/PMC6794117/','standard'),
 interpretation:make('Stanojevic et al. ERS/ATS technical standard on interpretive strategies for routine lung function tests (2022)','https://pubmed.ncbi.nlm.nih.gov/34949706/','standard'),
 hypoxia:make('StatPearls — Hypoxia and Hypoxemia','https://www.ncbi.nlm.nih.gov/books/NBK482316/','review'),
 failure:make('StatPearls — Respiratory Failure in Adults','https://www.ncbi.nlm.nih.gov/books/NBK526127/','review')
};
export const topicEvidenceR66={
 1:['anatomy','exchange','transport'],2:['anatomy','lungs','exchange'],3:['lungs','mechanics'],4:['mechanics','lungphys'],5:['mechanics','lungphys'],6:['mechanics','lungphys'],
 7:['mechanics','interpretation','spirometry'],8:['mechanics','vq','failure'],9:['exchange','lungphys'],10:['exchange','adaptation'],11:['exchange','lungs','vq'],12:['lungs','pvr','vq'],13:['vq','pvr','hypoxia'],14:['transport','hypoxia'],15:['transport','acid'],16:['acid','failure'],17:['mechanics','neural','chemo'],18:['neural','sneeze','cough'],19:['mechanics','chemo','neural'],20:['adaptation','transport'],21:['altitude','adaptation','hypoxia'],22:['sleep','mechanics'],23:['dive','adaptation'],24:['spirometry','interpretation','mechanics'],25:['failure','hypoxia','vq']
};
const T=(L,ru,en,kz)=>[ru,en,kz][L],esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const label={chapter:['Открытая глава','Open chapter','Ашық тарау'],review:['Обзор','Review','Шолу'],research:['Исследование','Study','Зерттеу'],standard:['Стандарт','Standard','Стандарт']};
export function theoryEvidenceLinks(mid,L,lang){
 const refs=topicEvidenceR66[mid];if(!refs)return '';
 return '<section class="theory-topic-links" aria-label="'+T(L,'Тематическая литература и медиа','Topic literature and media','Тақырыптық әдебиет пен медиа')+'"><h4>'+T(L,'Научные материалы по теме','Scientific reading for this topic','Тақырып бойынша ғылыми материалдар')+'</h4><ul>'+refs.map(key=>{const r=evidenceR66[key];return '<li><span class="source-type">'+label[r.type][L]+'</span> <a href="'+esc(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.title)+'</a></li>';}).join('')+'</ul><p class="topic-evidence-note">'+T(L,'Ссылки ведут на конкретные главы и публикации. Англоязычные источники дополняют учебники; это тематические рекомендации, а не постраничная проверка каждого утверждения.','Links point to specific chapters and publications. English-language sources supplement the textbooks; these are topic recommendations, not page-level verification of every claim.','Сілтемелер нақты тараулар мен жарияланымдарға апарады. Ағылшын тіліндегі дереккөздер оқулықтарды толықтырады; бұл тақырыптық ұсыныстар, әр тұжырымды бет бойынша тексеру емес.')+'</p><div class="theory-link-row"><a href="/modules/'+mid+'/media?lang='+lang+'">'+T(L,'Иллюстрации и видео модуля','Module figures and videos','Модуль суреттері мен бейнелері')+'</a><a href="/media-library?lang='+lang+'#media-module-'+mid+'">'+T(L,'Карточка в медиатеке','Media library card','Медиатека карточкасы')+'</a><a href="/modules/'+mid+'/interactive?lang='+lang+'">'+T(L,'Интерактивная лаборатория','Interactive laboratory','Интерактивті зертхана')+'</a>'+([17,18,19].includes(mid)?'<a href="/media-library?lang='+lang+'#respiratory-reflex-infographics">'+T(L,'Атлас рефлексов и анимации','Reflex atlas and animations','Рефлекстер атласы мен анимациялар')+'</a>':'')+'</div></section>';
}
