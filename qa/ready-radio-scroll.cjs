const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');const html=fs.readFileSync(__dirname+'/../index.html','utf8');const code=html.slice(html.indexOf('function scrollRadioOnReady('),html.indexOf('function updateTuneUI(){'));
for(const prefix of ['', 'ifr-']){
 let modal=false,active=true,pending=false;const frames=[],scrolls=[];const page={classList:{contains:()=>active},querySelector:()=>({getBoundingClientRect:()=>({top:400})})};
 const g={$:()=>page,document:{documentElement:{classList:{contains:()=>pending}},querySelector:s=>s==='dialog[open]'?modal?{}:null:{getBoundingClientRect:()=>({bottom:80})}},getComputedStyle:()=>({position:'sticky'}),requestAnimationFrame:f=>frames.push(f),window:{scrollY:100,scrollTo:o=>scrolls.push(o)}};vm.createContext(g);vm.runInContext(code,g);const state={};const call=ready=>{g.scrollRadioOnReady(prefix,state,ready);while(frames.length)frames.shift()()};
 call(true);assert.equal(scrolls.length,0);call(false);call(true);assert.equal(scrolls.length,1);assert.equal(scrolls[0].top,412);call(true);assert.equal(scrolls.length,1);
 modal=true;call(false);call(true);assert.equal(scrolls.length,1);modal=false;active=false;call(false);call(true);assert.equal(scrolls.length,1);active=true;pending=true;call(false);call(true);assert.equal(scrolls.length,1);pending=false;
 call(false);g.scrollRadioOnReady(prefix,state,true);modal=true;while(frames.length)frames.shift()();assert.equal(scrolls.length,1);modal=false;call(false);call(true);assert.equal(scrolls.length,2);
}
console.log('READY scroll checks passed: both modes, transition-only, header clearance, popup/auth/inactive suppression and deferred guards.');
