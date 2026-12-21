import assert from 'node:assert/strict';
import {formatLabReport,reportColumns,mechanicsReportColumns} from './public/lab-report-export.js';
import {modules} from './public/content.js';
import {labNotebook} from './public/lab-notebook.js';
import {studentTable} from './public/mechanics-student-table.js';
import {labBriefs} from './public/lab-brief-r77.js';
import {evidenceR66} from './public/theory-evidence-r66.js';
const now=new Date('2026-12-21T00:00:00Z');
for(const m of modules)for(let L=0;L<3;L++){
 const special=m.id===4,columns=special?mechanicsReportColumns:reportColumns;
 const h=special?studentTable(L):labNotebook(m.id,L);
 assert.match(h,special?/data-table-export/:/data-notebook-export/);
 const values=Object.fromEntries(columns.map(([key],i)=>[key,'Учебный ответ '+i+' \u2212 2']));
 const data=formatLabReport(m.id,L,[{},values],columns,now);
 assert.ok(data.includes(m.title[L]));assert.ok(data.includes(labBriefs[m.id-1].experiment[L]));assert.ok(data.includes('2026-12-21'));
 for(const value of Object.values(values))assert.ok(data.includes(value));
 for(const key of labBriefs[m.id-1].refs)assert.ok(data.includes(evidenceR66[key].url));
 assert.ok(data.includes('100')&&data.includes('35'));
 assert.equal(formatLabReport(m.id,L,[{},{}],columns,now),formatLabReport(m.id,L,[],columns,now));
}
console.log('R7.8: portable lab reports on all 75 localized laboratory pages; preserved entries, reference links, machine-free grading rubric and empty-row handling.');
