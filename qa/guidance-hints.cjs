const assert=require('node:assert/strict'),{run}=require('./harness.cjs');
for(const prefix of ['', 'ifr-']){
 const q=run(),e=q.exec,state=prefix?'IFR_APP':'app',stages=prefix?'IFR_STAGES':'STAGES';
 e('scrollToCompletedStageRadio=()=>{};');
 for(const level of ['beginner','intermediate','advanced']){
  e(`${state}.config.level=${JSON.stringify(level)};${state}.stageIndex=${stages}.findIndex(s=>s.id==='ground');${prefix?'ifrRenderStage()':'renderStage()'}`);
  const example=e(`guidanceCall(${JSON.stringify(prefix)})`);assert.match(example,/request taxi to runway/i);assert.match(example,/172SP/);
 }
 e(`${state}.config.level='beginner';${state}.stageComplete=false;${state}.phase='departureReadback';${state}.guidanceInstruction='Cessna 2SP, fly heading 120, maintain 3500, contact SoCal 125.35, squawk 4321.'`);
 const hint=e(`guidanceCall(${JSON.stringify(prefix)})`);for(const item of ['120','3500','125.35','4321','172SP'])assert(hint.includes(item),hint);
 e(`${state}.guidanceInstruction='Cessna 2SP, fly heading 090, maintain 4000.'`);assert.match(e(`guidanceCall(${JSON.stringify(prefix)})`),/090.*4000/);
}
// Session guides are suppressed after the first application and first ATIS transition.
{
 const q=run(),e=q.exec;e("var guides=[];showTrainingGuide=(p,k)=>guides.push(p+k);app.guidanceApplied=false;guidanceApplied('');guidanceApplied('');");assert.equal(e('guides.length'),1);
 e("app.stageIndex=STAGES.findIndex(s=>s.id==='ground');guidanceAfterAtis('',true);guidanceAfterAtis('',true)");assert.equal(e('guides.length'),2);
}
console.log('Guidance checks passed: examples, amended readbacks, and once-per-session guide sequencing.');
{
 const fs=require('node:fs'),vm=require('node:vm'),html=fs.readFileSync(__dirname+'/../index.html','utf8');
 const source=html.slice(html.indexOf('function updateGuidanceHint('),html.indexOf('function guidanceStageStart('));
 for(const level of ['beginner','intermediate','advanced'])for(const type of ['atis','comm']){
  const button={setAttribute(){}},box={hidden:true};const g={$:id=>id.endsWith('hintButton')?button:box,guidanceState:()=>({config:{level},stageComplete:false}),guidanceStage:()=>({type}),guidanceCall:()=> 'example'};vm.createContext(g);vm.runInContext(source,g);g.updateGuidanceHint('');assert.equal(button.hidden,level!=='beginner'||type==='atis');
 }
}
