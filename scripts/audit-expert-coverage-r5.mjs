// Reproducible coverage inventory, not a scientific approval score.
// Run npm run verify and node audit-media-preview.mjs before this script.
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import assert from 'node:assert/strict';
import {modules,sections} from '../public/content.js';
import {courseQuestions} from '../public/course-assessment-bank.js';
import {centralMediaLibrary} from '../public/central-media-library.js';
const audit=JSON.parse(readFileSync('docs/RENDERED_AUDIT.json','utf8'));
assert.equal(audit.rows.length,25*17*3);
const dir='docs/expert-audit-20261217-r5';mkdirSync(dir,{recursive:true});
const fields=['module','language','title','sections_rendered','render_errors','theory_visible_characters','lab_controls','patient_scenario_marker','self_test_items','case_items','model_based_items_of_40','preview_type','scientific_review_status'];
const rows=[];
for(const [L,lang] of ['RU','EN','KZ'].entries()){
 const cards=[...centralMediaLibrary(L,lang).matchAll(/<article class="lesson-card"[\s\S]*?<\/article>/g)].map(x=>x[0]);
 assert.equal(cards.length,25);
 for(const m of modules){
  const r=audit.rows.filter(x=>x.module===m.id&&x.language===lang);
  assert.equal(r.length,sections.length);
  const tests=courseQuestions(m.id,'tests'),cases=courseQuestions(m.id,'cases');
  rows.push([m.id,lang,m.title[L],r.length,r.filter(x=>x.error).length,r.find(x=>x.section==='theory').characters,r.find(x=>x.section==='interactive').controls,r.find(x=>x.section==='virtual-patient').patient,tests.length,cases.length,tests.concat(cases).filter(x=>x.meta).length,cards[m.id-1].includes('media-topic-cover')?'text_cover':'image','targeted_checks_only_full_review_pending']);
 }
}
const csv=x=>'"'+String(x).replaceAll('"','""')+'"';
writeFileSync(dir+'/MODULE_LANGUAGE_MATRIX.csv',[fields,...rows].map(row=>row.map(csv).join(',')).join('\n')+'\n');
const summary={baseline:'b915fb05980d831cff980a0bc19e6a7677dc4326',modules:25,languages:3,sectionsPerModule:17,renderedCombinations:audit.rows.length,renderErrors:audit.summary.errors.length,detectedPlaceholders:audit.summary.placeholders.length,repeatedParagraphGroups:audit.repeatedParagraphs.length,learningItems:1000,modelBasedItems:rows.filter(x=>x[1]==='RU').reduce((n,x)=>n+x[10],0),textCoverModules:rows.filter(x=>x[1]==='RU'&&x[11]==='text_cover').map(x=>x[0]),automaticChecksAreScientificCertification:false};
writeFileSync(dir+'/COVERAGE.json',JSON.stringify(summary,null,2)+'\n');
console.log(JSON.stringify(summary,null,2));
