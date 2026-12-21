// Client-side portable reports. No data is uploaded and no grade is generated.
import {modules} from './content.js';
import {labBriefs} from './lab-brief-r77.js';
import {evidenceR66} from './theory-evidence-r66.js';
const labels=[
 {title:'Отчёт о виртуальной лаборатории',module:'Модуль',date:'Дата экспорта',experiment:'Опыт',empty:'Не заполнено',student:'ФИО и группа (заполнить перед сдачей)',grading:'Для ручной оценки преподавателем (0–100): прогноз 20; протокол и наблюдения 30; механизм и вывод 35; ограничения 15. Автоматическая оценка не выставлена.',task:'Задание',refs:'Источники'},
 {title:'Virtual laboratory report',module:'Module',date:'Export date',experiment:'Experiment',empty:'Not entered',student:'Name and group (complete before submission)',grading:'For instructor assessment (0–100): prediction 20; protocol and observations 30; mechanism and conclusion 35; limitations 15. No automatic grade assigned.',task:'Task',refs:'References'},
 {title:'Виртуалды зертхана есебі',module:'Модуль',date:'Экспорт күні',experiment:'Тәжірибе',empty:'Толтырылмаған',student:'Аты-жөні және тобы (тапсырар алдында толтырыңыз)',grading:'Оқытушының қолмен бағалауы (0–100): болжам 20; хаттама және бақылау 30; механизм және қорытынды 35; шектеулер 15. Автоматты баға қойылған жоқ.',task:'Тапсырма',refs:'Дереккөздер'}
];
export const reportColumns=[
 ['conditions','Условия и изменяемая переменная','Conditions and manipulated variable','Шарттар және өзгертілетін айнымалы'],
 ['prediction','Прогноз','Prediction','Болжам'],
 ['observation','Наблюдение и единицы','Observation and units','Бақылау және өлшем бірліктері'],
 ['reason','Объяснение, вывод и ограничения','Explanation, conclusion and limitations','Түсіндірме, қорытынды және шектеулер']
];
export const mechanicsReportColumns=[
 ['vt','VT (мл)','VT (mL)','VT (мл)'],['f','f (1/мин)','f (/min)','f (1/мин)'],['c','C (л/см H₂O)','C (L/cmH₂O)','C (л/см H₂O)'],['r','R (см H₂O·с/л)','R (cmH₂O·s/L)','R (см H₂O·с/л)'],
 ['prediction','Прогноз |Palv|max (см H₂O)','Predicted |Palv|max (cmH₂O)','Болжам |Palv|max (см H₂O)'],
 ['observed','Наблюдение |Palv|max (см H₂O)','Observed |Palv|max (cmH₂O)','Бақылау |Palv|max (см H₂O)'],
 ['explanation','Объяснение, вывод и ограничения','Explanation, conclusion and limitations','Түсіндірме, қорытынды және шектеулер']
];
export function formatLabReport(mid,L,rows,columns=reportColumns,now=new Date()){
 const m=modules.find(m=>m.id===mid),b=labBriefs[mid-1],s=labels[L];
 if(!m||!b||!s)throw new RangeError('Unknown module or language');
 const populated=rows.filter(row=>columns.some(([key])=>String(row[key]??'').trim()));
 const lines=[s.title,s.module+' '+mid+': '+m.title[L],s.date+': '+now.toISOString().slice(0,10),s.student+': ____________________','',s.task+': '+b.experiment[L],''];
 if(!populated.length)lines.push(s.empty,'');
 for(const [i,row] of populated.entries()){
  lines.push(s.experiment+' '+(i+1));
  for(const [key,...name] of columns)lines.push(name[L]+': '+(String(row[key]??'').trim()||s.empty));
  lines.push('');
 }
 lines.push(s.grading,'',s.refs+':',...b.refs.map(key=>evidenceR66[key].title+' — '+evidenceR66[key].url));
 return lines.join('\r\n')+'\r\n';
}
export function downloadLabReport(mid,L,rows,columns){
 const data=formatLabReport(mid,L,rows,columns),blob=new Blob(['\uFEFF',data],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');
 a.href=url;a.download='respiratory-lab-'+String(mid).padStart(2,'0')+'-'+['RU','EN','KZ'][L]+'.txt';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
}
