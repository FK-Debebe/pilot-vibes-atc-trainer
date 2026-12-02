const assert=require('node:assert/strict'),{run}=require('./harness.cjs');
for(const intent of ['touch and go','full stop'])for(const early of [false,true]){
 const q=run(),e=q.exec;e('scrollToCompletedStageRadio=()=>{};unexpectedEnabled=()=>false;trafficAdvisoryEnabled=()=>false;$("flightFollowing").value="pattern";$("patternLandingType").value="option";applyVFRSetup();app.stageIndex=2;renderStage();$("frequency").value=STAGES[2].freq');
 const call=t=>e('evaluateTransmission('+JSON.stringify(t)+')');
 call('Long Beach Tower Cessna 172SP holding short runway 26L request closed traffic'+(early?', '+intent:''));call('Runway 26L cleared for takeoff left traffic Cessna 172SP');call('Left crosswind Cessna 172SP');call('Extend downwind runway 26L Cessna 172SP');q.flush();call('Left base Cessna 172SP');
 if(!early){assert.equal(e('app.phase'),'patternOptionDecision');assert.match(e('app.lastATC.visual'),/say intentions/);assert.doesNotMatch(e('app.lastATC.visual'),/cleared for the option/);call('request '+intent);assert.equal(e('app.phase'),'patternOptionDecision','callsign required');call('request '+intent+' Cessna 172SP');}
 assert.equal(e('app.phase'),'patternLandingReadback',e('app.lastATC.visual'));assert.equal(e('app.stageComplete'),false);
 if(intent==='touch and go'){assert.match(e('app.lastATC.visual'),/cleared for touch-and-go.*Make left traffic/);call('Runway 26L cleared for touch and go Cessna 172SP');assert.equal(e('app.stageComplete'),true);}else{
 assert.match(e('app.lastATC.visual'),/cleared to land/);call('Runway 26L cleared to land Cessna 172SP');assert.equal(e('app.phase'),'patternExitHandoffReadback');assert.match(e('app.lastATC.visual'),/contact Long Beach Ground 133.000/);assert.equal(e('app.stageComplete'),false);call('Ground 133.0 Cessna 172SP');assert.equal(e('STAGES[app.stageIndex].id'),'ground');assert.equal(e('app.stageComplete'),false);
 }
}
console.log('Pattern intentions passed: ask before clearance, honor early intentions, callsign/readback gates, touch-and-go continuation and full-stop Ground handoff.');
