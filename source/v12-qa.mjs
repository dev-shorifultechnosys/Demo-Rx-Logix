/* V12 unit+build integration QA. Synthetic approvals exist only in disposable QA dirs. */
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {execFileSync} from 'node:child_process';
import vm from 'node:vm';
import {current,resourceVisible,eventState,registrationAllowed,metricsVisible,credentialsVisible,regulatorVisible,caseVisible,filmVisible} from './publication.mjs';
import {metricClaims,credentials,regulators,approvedCase,filmCandidate} from './evidence.mjs';
const root=fileURLToPath(new URL('../',import.meta.url));
const now=new Date('2026-12-22T15:40:00Z');
const approval={status:'approved',owner:'qa-author',reviewer:'qa-independent-reviewer',source:'https://example.test/source',approvedAt:'2026-12-20',approvedUntil:'2026-12-24'};
const expired={...approval,approvedUntil:'2026-12-21'};
assert(current(approval,now));assert(!current(expired,now));assert(!current({...approval,reviewer:approval.owner},now));
assert(!resourceVisible({status:'preview',type:'source'},true,now));assert(!resourceVisible({...approval,type:'preview'},true,now));assert(!resourceVisible({...approval,publishAt:'2026-12-25'},false,now));assert(resourceVisible(approval,true,now));assert(!resourceVisible({status:'draft'},false,now));
const future={...approval,startAt:'2026-12-23T10:00:00Z',endAt:'2026-12-23T11:00:00Z',registrationUrl:'https://example.test/register'};
assert.equal(eventState(future,now),'upcoming');assert(registrationAllowed(future,now));
assert.equal(eventState(future,new Date('2026-12-23T10:05Z')),'in-progress');assert.equal(eventState(future,new Date('2026-12-23T11:00Z')),'archive');assert(!registrationAllowed(future,new Date('2026-12-23T11:00Z')));
assert.deepEqual(metricsVisible(metricClaims,now),[]);assert.deepEqual(credentialsVisible(credentials,now),[]);assert.deepEqual(regulatorVisible(regulators,now),[]);assert(!caseVisible(approvedCase,now));assert(!filmVisible(filmCandidate,now));
const testMetric={...approval,value:'42%',unit:'relative change',label:'QA metric',labelJa:'試験指標',scope:'Test scope',scopeJa:'試験範囲',period:'2026',baseline:'test',calculation:'test',evidence:approval.source};
assert.equal(metricsVisible([testMetric],now).length,1);assert.equal(metricsVisible([{...testMetric,baseline:''}],now).length,0);
assert.equal(credentialsVisible([{...approval,name:'QA credential',scope:'Test',scopeJa:'試験',validFrom:'2026-12-01',validUntil:'2026-12-21',evidence:approval.source}],now).length,0);
const js=fs.readFileSync(path.join(root,'assets/js/app.js'),'utf8');
const trackingCode=js.slice(js.indexOf('  // V12: consent-aware source attribution.'),js.indexOf('  // Customer logo rail:'));
const vals=new Map();
const safeStore={get:k=>vals.get(k),set:(k,v)=>{vals.set(k,v);return true;}};
const context={query:new URLSearchParams('source=home'),safeStore,window:{RX_SEARCH_INDEX:[{p:'platform/pv-signal/'}]},document:{body:{dataset:{page:'request-a-demo/'}}},Date};
vm.createContext(context);
vm.runInContext(trackingCode+'\nthis.test={approvedSource,purgeAttribution,log};',context);
const t=context.test;
assert.equal(t.approvedSource(),'');t.log('demo_start');assert(!vals.has('rx-events'));
vals.set('rx-consent','accept');assert.equal(t.approvedSource(),'home');t.log('demo_start');t.log('demo_start');assert.equal(JSON.parse(vals.get('rx-events')).length,1);assert.equal(JSON.parse(vals.get('rx-events'))[0].source,'home');
context.query=new URLSearchParams('source=unknown%40example.test');assert.equal(t.approvedSource(),'');
context.query=new URLSearchParams('source=platform%2Fpv-signal%2F');assert.equal(t.approvedSource(),'platform/pv-signal/');
vals.set('rx-demo-receipt',JSON.stringify({reference:'QA',source:'home',sourceConsentAt:'test'}));t.purgeAttribution();assert.deepEqual(JSON.parse(vals.get('rx-demo-receipt')),{reference:'QA'});assert.deepEqual(JSON.parse(vals.get('rx-events')),[]);
const work=fs.mkdtempSync(path.join(os.tmpdir(),'rx12-qa-'));
try{
 fs.cpSync(root,path.join(work,'site'),{recursive:true});
 const dest=path.join(work,'site'),env={...process.env,RX_BUILD_AT:now.toISOString(),SITE_ORIGIN:'https://example.test'};
 execFileSync(process.execPath,['source/build.mjs'],{cwd:dest,env});
 for(const l of ['','ja']){
  const home=fs.readFileSync(path.join(dest,l,'index.html'),'utf8');
  assert(!home.includes('data-home-feature='));
  assert(!home.includes('data-film-approval='));
  assert(!home.includes('data-logo-section'));
  assert(!home.includes('data-approved-metrics'));assert(!home.includes('data-approved-regulators'));
  assert(!fs.existsSync(path.join(dest,l,'news/pvone-ai-announcement/index.html')));
 }
 assert(!fs.readFileSync(path.join(dest,'assets/js/search-index.js'),'utf8').includes('pvone-ai-announcement'));
 // Positive approval test: inject one QA-only metric, cert and regulator with
 // complete independent approval and permissions, then assert build displays.
 const file=path.join(dest,'source/evidence.mjs');
 fs.appendFileSync(file,'\nObject.assign(metricClaims[0],'+JSON.stringify(testMetric)+');\nObject.assign(credentials[0],'+JSON.stringify({...approval,name:'QA CERT ONLY',scope:'QA scope',scopeJa:'試験範囲',validFrom:'2026-12-01',validUntil:'2026-12-24',evidence:approval.source})+');\nObject.assign(regulators[0],'+JSON.stringify({...approval,name:'QA REGULATOR ONLY',scope:'QA scope',scopeJa:'試験範囲',date:'2026-12-20',permission:'QA fixture only',evidence:approval.source})+');\n');
 execFileSync(process.execPath,['source/build.mjs'],{cwd:dest,env});
 for(const l of ['','ja']){
  const home=fs.readFileSync(path.join(dest,l,'index.html'),'utf8');
  assert(home.includes('data-approved-metrics'));assert(home.includes('QA CERT ONLY'));assert(home.includes('QA REGULATOR ONLY'));
  assert(fs.readFileSync(path.join(dest,l,'trust/index.html'),'utf8').includes('QA CERT ONLY'));
 }
 execFileSync(process.execPath,['source/build.mjs'],{cwd:dest,env:{...env,RX_BUILD_AT:'2026-12-25T00:00:00Z'}});
 for(const l of ['','ja']){
  const home=fs.readFileSync(path.join(dest,l,'index.html'),'utf8');
  assert(!home.includes('data-approved-metrics'));assert(!home.includes('QA CERT ONLY'));assert(!home.includes('QA REGULATOR ONLY'));
 }
}finally{fs.rmSync(work,{recursive:true,force:true});}
const result={status:'PASS',unapproved_and_expired_claims:'PASS',independent_approval:'PASS',production_preview_removal:'PASS (temporary release build EN/JA)',approved_fixture_render_and_expiry:'PASS (temporary synthetic build)',event_boundary_and_booking:'PASS',consented_source_and_withdrawal:'PASS',browser:'NOT RUN'};
console.log(JSON.stringify(result,null,2));fs.writeFileSync(path.join(root,'docs/v12-logic-qa.json'),JSON.stringify(result,null,2)+'\n');
