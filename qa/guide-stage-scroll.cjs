const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const html=fs.readFileSync(__dirname+'/../index.html','utf8');const code=html.slice(html.indexOf('function guidanceStageStart('),html.indexOf('function showTrainingGuide('));
for(const prefix of ['', 'ifr-'])for(const headerMode of ['fixed','sticky','static']){
 const frames=[],scrolls=[],focus=[];let requested;
 const target={setAttribute(){},focus:o=>focus.push(o),getBoundingClientRect:()=>({top:400})};
 const g={$:id=>{requested=id;return {querySelector:selector=>{assert.equal(selector,'.current-stage-card');return target}}},document:{querySelector:()=>({getBoundingClientRect:()=>({bottom:80})})},getComputedStyle:()=>({position:headerMode}),requestAnimationFrame:f=>frames.push(f),window:{scrollY:100,scrollTo:o=>scrolls.push(o)}};
 vm.createContext(g);vm.runInContext(code,g);g.guidanceStageStart(prefix);assert.equal(scrolls.length,0);while(frames.length)frames.shift()();assert.equal(requested,prefix?'page-ifr-trainer':'page-trainer');assert.equal(focus[0].preventScroll,true);assert.equal(scrolls.length,2);assert.equal(scrolls[0].top,headerMode==='static'?488:408);
}
assert(!html.includes('guidanceRadio('));console.log('Popup stage positioning checks passed for VFR/IFR, focus restoration and navigation clearance.');
