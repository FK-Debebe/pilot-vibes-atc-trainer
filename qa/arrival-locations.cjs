const assert=require('node:assert/strict'),{run}=require('./harness.cjs');const q=run(),e=q.exec;
const airports=JSON.parse(e('JSON.stringify(Object.keys(AIRPORTS))'));
for(const code of airports){
 const expected=JSON.parse(e(`JSON.stringify(AIRPORTS[${JSON.stringify(code)}].locations)`));
 const options=JSON.parse(e(`JSON.stringify(arrivalParkingOptions(${JSON.stringify(code)}))`));
 for(const location of expected){assert(options.some(o=>o.label===location||(/transient parking/i.test(location)&&o.value==='transient')||(/general aviation|ga parking/i.test(location)&&o.value==='ga')),code+' '+location);}
 for(const prefix of ['', 'ifr-']){
  e(`updateArrivalParking('${prefix}arrivalParking',${JSON.stringify(code)},'location:invalid')`);assert.equal(e(`$('${prefix}arrivalParking').value`),'');
 }
}
const value='location:'+encodeURIComponent('Long Beach Flying Club');assert.equal(e(`arrivalParkingLabel(${JSON.stringify(value)})`),'Long Beach Flying Club');assert.equal(e(`containsSelectedArrivalParking('taxi Long Beach Flying Club Cessna 172SP',${JSON.stringify(value)})`),true);
for(const prefix of ['', 'ifr-']){e(`updateArrivalParking('${prefix}arrivalParking','KLGB',${JSON.stringify(value)})`);assert.equal(e(`$('${prefix}arrivalParking').value`),value);e(`updateArrivalParking('${prefix}arrivalParking','KFUL',${JSON.stringify(value)})`);assert.equal(e(`$('${prefix}arrivalParking').value`),'');}
console.log('All-airport arrival locations passed: shared location coverage, VFR/IFR population, selection preservation/reset and named-location recognition.');
