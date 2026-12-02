const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync(__dirname+'/../index.html','utf8'),source=html.slice(html.indexOf('function trainingGuidesPreference(){'),html.indexOf('function guidanceState(prefix)'));
let saved={},fail=false;const els={},states={'':{},'ifr-':{}};for(const prefix of ['', 'ifr-']){els[prefix+'level']={value:'beginner'};els[prefix+'showTrainingGuides']={checked:true};els[prefix+'trainingGuidesLabel']={};}
const g={$:id=>els[id],guidanceState:p=>states[p],localStorage:{getItem:k=>{if(fail)throw Error();return saved[k]},setItem:(k,v)=>{if(fail)throw Error();saved[k]=v}}};vm.createContext(g);vm.runInContext(source,g);
assert.equal(g.trainingGuidesEnabled(''),true);g.saveTrainingGuidesPreference(false);assert.equal(g.trainingGuidesEnabled(''),false);assert.equal(g.trainingGuidesEnabled('ifr-'),false);assert.equal(saved['fk-training-guides-v1'],'off');
els.showTrainingGuides.checked=true;g.syncTrainingGuidesControls();assert.equal(els.showTrainingGuides.checked,false,'restore saved preference');g.saveTrainingGuidesPreference(true);
for(const level of ['intermediate','advanced']){els.level.value=level;g.syncTrainingGuidesControls();assert.equal(els.trainingGuidesLabel.hidden,true);assert.equal(g.trainingGuidesEnabled(''),false);}
els.level.value='beginner';g.syncTrainingGuidesControls();assert.equal(els.trainingGuidesLabel.hidden,false);assert.equal(g.trainingGuidesEnabled(''),true);
fail=true;g.saveTrainingGuidesPreference(false);assert.equal(g.trainingGuidesEnabled(''),false);g.saveTrainingGuidesPreference(true);assert.equal(g.trainingGuidesEnabled(''),true);
console.log('Guide preference checks passed: default, saved/restore, shared controls, level gating and unavailable storage.');
