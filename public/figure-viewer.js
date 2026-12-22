// Compact reading view and optional enlarged, read-only copy of a teaching figure.
const copy={
 ru:['Увеличить рисунок','Рисунок','Уменьшить','Увеличить','По ширине','Закрыть','Увеличенная копия текущего рисунка. При изменении параметров лаборатории откройте её снова.'],
 en:['Enlarge figure','Figure','Zoom out','Zoom in','Fit width','Close','Enlarged copy of the current figure. Reopen after changing laboratory settings.'],
 kk:['Суретті үлкейту','Сурет','Кішірейту','Үлкейту','Еніне сыйғызу','Жабу','Ағымдағы суреттің үлкейтілген көшірмесі. Зертхана параметрлерін өзгерткен соң қайта ашыңыз.']
};
const labels=()=>copy[document.documentElement.lang]||copy.ru;
let viewer,content,scrollArea,zoom=1,opener,sequence=0;
function show(figure,button){
 const l=labels();
 if(!viewer){
  viewer=document.createElement('dialog');viewer.id='figure-viewer';viewer.setAttribute('aria-labelledby','figure-viewer-title');
  viewer.innerHTML='<div class="figure-viewer-head"><strong id="figure-viewer-title"></strong><div class="figure-viewer-actions"><button type="button" data-figure-action="out">−</button><button type="button" data-figure-action="in">+</button><button type="button" data-figure-action="fit"></button><button type="button" data-figure-action="close">×</button></div></div><div class="figure-viewer-scroll"><div class="figure-viewer-content"></div></div><p class="figure-viewer-note"></p>';
  document.body.append(viewer);content=viewer.querySelector('.figure-viewer-content');scrollArea=viewer.querySelector('.figure-viewer-scroll');
  viewer.querySelector('[data-figure-action="out"]').setAttribute('aria-label',l[2]);
  viewer.querySelector('[data-figure-action="in"]').setAttribute('aria-label',l[3]);
  viewer.querySelector('[data-figure-action="fit"]').textContent=l[4];
  viewer.querySelector('[data-figure-action="close"]').setAttribute('aria-label',l[5]);
  viewer.querySelector('.figure-viewer-note').textContent=l[6];
  viewer.addEventListener('click',e=>{
   const action=e.target.closest('[data-figure-action]')?.dataset.figureAction;
   if(action==='close'||e.target===viewer){viewer.close();return;}
   if(!action)return;
   zoom=action==='fit'?1:Math.max(1,Math.min(4,zoom+(action==='in'?.5:-.5)));
   content.style.width=100*zoom+'%';
   viewer.querySelector('[data-figure-action="out"]').disabled=zoom===1;
   viewer.querySelector('[data-figure-action="in"]').disabled=zoom===4;
  });
  viewer.addEventListener('close',()=>{content.replaceChildren();opener?.focus();});
 }
 opener=button;zoom=1;content.style.width='100%';scrollArea.scrollTop=scrollArea.scrollLeft=0;
 viewer.querySelector('[data-figure-action="out"]').disabled=true;viewer.querySelector('[data-figure-action="in"]').disabled=false;
 viewer.querySelector('#figure-viewer-title').textContent=figure.getAttribute('alt')||figure.getAttribute('aria-label')||figure.querySelector('title')?.textContent||l[1];
 const clone=figure.cloneNode(true);
 if(clone.tagName==='IMG'&&figure.dataset.fullSrc){clone.src=figure.dataset.fullSrc;clone.removeAttribute('srcset');}
 clone.classList.remove('study-visual');clone.removeAttribute('id');clone.removeAttribute('style');clone.removeAttribute('loading');clone.removeAttribute('data-figure-ready');
 // IDs in SVG definitions remain unique; references to clip paths, markers and gradients stay internal.
 const ids=new Map();for(const el of clone.querySelectorAll('[id]')){const old=el.id,id='figure-copy-'+(++sequence)+'-'+old;ids.set(old,id);el.id=id;}
 for(const el of [clone,...clone.querySelectorAll('*')])for(const attr of [...el.attributes]){
  if(attr.name.startsWith('on')){el.removeAttribute(attr.name);continue;}
  let value=attr.value;for(const [old,id] of ids){value=value.replaceAll('url(#'+old+')','url(#'+id+')');if((attr.name==='href'||attr.name==='xlink:href')&&value==='#'+old)value='#'+id;}
  if(value!==attr.value)el.setAttribute(attr.name,value);
 }
 // Do not duplicate live interactive control bindings in the enlarged copy.
 for(const el of [clone,...clone.querySelectorAll('*')])for(const attr of [...el.attributes])if(attr.name.startsWith('data-'))el.removeAttribute(attr.name);
 clone.setAttribute('aria-hidden','false');content.replaceChildren(clone);
 viewer.showModal();viewer.querySelector('[data-figure-action="close"]').focus();
}
function decorate(){
 const main=document.querySelector('#main');if(!main)return;
 const nav=main.querySelector('.sectionnav'),current=nav?.querySelector('[aria-current=page]');
 if(nav&&current&&nav.scrollWidth>nav.clientWidth){nav.scrollLeft=Math.max(0,current.offsetLeft-nav.offsetLeft-8);}
 for(const figure of main.querySelectorAll('img,svg[viewBox]')){
  if(figure.dataset.figureReady||figure.closest('a,button,.clinical-anatomy,.clinical-portrait,.m2-atlas-viewport,.media-preview-link,.patient-case-visual,.study-progress,.figure-viewer-content,.vp-person,.vp-gallery')||figure.parentElement.closest('svg'))continue;
  const isSvg=figure.tagName.toLowerCase()==='svg',box=isSvg?figure.getAttribute('viewBox')?.split(/[ ,]+/).map(Number):null;
  if(isSvg&&(!box||box[2]<180||box[3]<70))continue;
  figure.dataset.figureReady='yes';figure.classList.add('study-visual');
  const display=getComputedStyle(figure.parentElement).display;if(display.includes('grid')||display.includes('flex'))continue;
  // In a figure, keep the caption and the image together; do not move the live element.
  const button=document.createElement('button');button.type='button';button.className='figure-enlarge';button.textContent=labels()[0];button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click',()=>show(figure,button));figure.after(button);
 }
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',decorate,{once:true});else decorate();
