// Local development test with simulated browser speech interfaces. No real microphone access.
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
const {chromium}=createRequire(import.meta.url)('playwright');
import {spawn} from 'node:child_process';
const server=spawn('python3',['-m','http.server','8766','--bind','127.0.0.1','--directory','dist'],{stdio:'ignore'});
let browser;
try{
 await new Promise(r=>setTimeout(r,500));
 browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:['--no-sandbox']});
 const context=await browser.newContext({viewport:{width:390,height:844}});
 await context.addInitScript(()=>{
  window.voiceEvents=[];
  Object.defineProperty(window,'speechSynthesis',{configurable:true,value:{paused:false,getVoices:()=>[],speak(u){window.voiceEvents.push({text:u.text,lang:u.lang,rate:u.rate});},cancel(){},pause(){this.paused=true;},resume(){this.paused=false;}}});
  Object.defineProperty(window,'SpeechSynthesisUtterance',{configurable:true,value:class {constructor(text){this.text=text;}}});
  Object.defineProperty(window,'SpeechRecognition',{configurable:true,value:class {start(){window.voiceEvents.push({recognition:this.lang});setTimeout(()=>{this.onresult?.({resultIndex:0,results:[Object.assign([{transcript:'Recognized student answer'}],{isFinal:true})]});this.onend?.();},50);}stop(){this.onend?.();}abort(){this.onend?.();}}});
 });
 const page=await context.newPage();
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 for(const [lang,locale] of [['RU','ru-RU'],['EN','en-US'],['KZ','kk-KZ']]){
  for(const route of ['/','/contents/','/media-library/','/exam/','/modules/1/','/modules/18/media/','/modules/25/virtual-patient/']){
   await page.goto('http://127.0.0.1:8766'+route+'?lang='+lang);
   await page.locator('[data-course-speech]').waitFor({state:'attached'});assert.equal(await page.locator('[data-course-speech]').count(),1);
   const sizes=await page.evaluate(()=>[document.documentElement.scrollWidth,document.documentElement.clientWidth]);assert.ok(sizes[0]<=sizes[1]+2,route+' horizontal overflow '+sizes);
   if(route==='/media-library/'){
    const player=page.locator('[data-reflex-player="chemo"]').first();await player.locator('[data-reflex-step="2"]').click();await player.locator('[data-speech-read-stage]').click();
    const event=await page.evaluate(()=>window.voiceEvents.at(-1));assert.equal(event.lang,locale);assert.ok(event.text.length>20);
   }
   if(route==='/exam/'){
    const form=page.locator('[data-written-form]');await form.locator('[data-written-answer]').fill('Written: ');await form.locator('.speech-field-tools button').first().click();
    await page.waitForFunction(()=>document.querySelector('[data-written-answer]').value.includes('Recognized student answer'));
    assert.equal(await form.locator('[data-written-answer]').inputValue(),'Written: Recognized student answer');
    assert.equal(await page.evaluate(()=>window.voiceEvents.at(-1).recognition),locale);
    await page.locator('[data-written-topic]').selectOption('2');await form.locator('.speech-field-tools button').first().waitFor();
    assert.equal(await form.locator('.speech-field-tools').count(),1);
   }
  }
 }
 assert.deepEqual(errors,[]);
 console.log('R6.5 browser: 21 page/language combinations, 390 px, stage narration and direct dictation in a regenerated exam field passed (simulated speech APIs).');
}finally{await browser?.close();server.kill();}
