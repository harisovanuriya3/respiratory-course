import assert from 'node:assert/strict';
import {existsSync,readFileSync} from 'node:fs';
import {lecturerAvatarCard,lecturerMimic,lecturerPortrait,initLecturerAvatar} from './public/lecturer-avatar-r67.js';
assert.ok(existsSync('public'+lecturerMimic));assert.ok(existsSync('public'+lecturerPortrait));
assert.ok(readFileSync('public'+lecturerMimic).length<150000);
for(let m=1;m<=25;m++)for(let L=0;L<3;L++){
 const html=lecturerAvatarCard(m,L,['RU','EN','KZ'][L]);
 for(const s of [lecturerMimic,lecturerPortrait,'data-avatar-portrait-select','data-avatar-demo-button','data-avatar-demo-status','data-avatar-portrait="video"'])assert.ok(html.includes(s));
}
const names=['play','pause','stop','prev','next','status','caption','progress','position','rate','portrait-select','demo-button','demo-status'];
const nodes=Object.fromEntries(names.map(s=>['[data-avatar-'+s+']',{value:s==='rate'?'1':s==='portrait-select'?'animated':0,disabled:false,textContent:'',attrs:{},setAttribute(k,v){this.attrs[k]=v;}}]));
const handlers={},videoHandlers=[{},{}],videos=videoHandlers.map(h=>({addEventListener:(n,fn)=>h[n]=fn})),root={dataset:{lang:'0',lecturerAvatar:'18',avatarPortrait:'animated',avatarDemo:'false'},open:true,querySelector:s=>nodes[s],querySelectorAll:s=>s==='[data-lecturer-video]'?videos:[],addEventListener:(n,fn)=>handlers[n]=fn};
let hooks,stops=0;
const ctrl={available:true,speak:(_txt,_local,h)=>{hooks=h;h.state('reading')},stop:()=>{stops++;hooks?.state('stopped')},pause:()=>hooks?.state('paused')};
initLecturerAvatar(root,ctrl);
const $=s=>nodes['[data-avatar-'+s+']'];
$('demo-button').onclick();assert.equal(root.dataset.avatarDemo,'true');assert.equal($('demo-button').attrs['aria-pressed'],'true');
$('demo-button').onclick();assert.equal(root.dataset.avatarDemo,'false');assert.equal($('demo-button').attrs['aria-pressed'],'false');
$('demo-button').onclick();$('portrait-select').value='static';$('portrait-select').onchange();
assert.equal(root.dataset.avatarPortrait,'static');assert.equal(root.dataset.avatarDemo,'false');assert.ok($('demo-button').disabled);
$('portrait-select').value='animated';$('portrait-select').onchange();assert.equal(root.dataset.avatarPortrait,'animated');assert.ok(!$('demo-button').disabled);
$('demo-button').onclick();$('play').onclick();assert.equal(root.dataset.avatarDemo,'false');assert.equal(root.dataset.avatarState,'reading');
$('demo-button').onclick();assert.equal(root.dataset.avatarDemo,'true');assert.ok(stops>0);assert.equal(root.dataset.avatarState,'idle');
for (const h of videoHandlers){if(root.dataset.avatarDemo==='false')$('demo-button').onclick();h.play();assert.equal(root.dataset.avatarDemo,'false');}
root.open=false;handlers.toggle();assert.equal(root.dataset.avatarDemo,'false');
const css=readFileSync('public/style.css','utf8');
for(const state of ['background-position:100% 0','background-position:0 100%','background-position:100% 100%','lecturer-mimic-r68 2.65s steps(1,end)','prefers-reduced-motion'])assert.ok(css.includes(state));
console.log('R6.8: 75 localizations, both portrait assets, real frame selection, silent animation start/stop, switch, speech interruption and closure verified.');
