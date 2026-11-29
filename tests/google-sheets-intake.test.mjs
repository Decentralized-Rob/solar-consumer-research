import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import vm from 'node:vm';
import { createHmac } from 'node:crypto';
import ts from 'typescript';

const secret = 'test-only-shared-secret-at-least-32-characters';
const source = await readFile(new URL('../lib/google-sheets-intake.ts', import.meta.url),'utf8');
const compiled = ts.transpileModule(source,{compilerOptions:{module:ts.ModuleKind.ESNext,target:ts.ScriptTarget.ES2022}}).outputText;
const {saveGoogleSheetsIntake} = await import('data:text/javascript;base64,'+Buffer.from(compiled).toString('base64'));
const receiver = await readFile(new URL('../integrations/google-sheets/Code.gs',import.meta.url),'utf8');

function receiverHarness({locked=false,failWrite=false}={}) {
  const rows = new Map([['Contact requests',[['Request ID']]],['Source submissions',[['Submission ID']]]]);
  let reads=0;
  const context=vm.createContext({
    PropertiesService:{getScriptProperties:()=>({getProperty:k=>k==='INTAKE_SECRET'?secret:'test-sheet-id'})},
    Utilities:{Charset:{UTF_8:'UTF-8'},computeHmacSha256Signature:(p,s)=>Array.from(createHmac('sha256',s).update(p).digest())},
    LockService:{getScriptLock:()=>({tryLock:()=>!locked,releaseLock(){}})},
    SpreadsheetApp:{flush(){},openById(){reads++;return {getSheetByName(name){
      const data=rows.get(name);
      return {getLastRow:()=>data.length,getMaxRows:()=>1000,getRange(row,col){return {
        getValue:()=>data[row-1][col-1],setNumberFormat(){return this},
        setValues(value){if(failWrite)throw Error('write failed'); data[row-1]=value[0]},
        createTextFinder(id){return {matchEntireCell(){return this},findNext:()=>data.slice(1).some(r=>r[0]===id)}}
      }}};
    }}}},
    ContentService:{MimeType:{JSON:'application/json'},createTextOutput:text=>({setMimeType:()=>JSON.parse(text)})},
  });
  vm.runInContext(receiver,context);
  return {rows,get reads(){return reads},post:body=>context.doPost({postData:{contents:JSON.stringify(body)}})};
}
function envelope(kind='contact',data={email:'test@example.com',state_code:'MA',city:'Leominster',body:'A test question with at least twenty characters.'}) {
 const payload=JSON.stringify({kind,data,id:crypto.randomUUID(),createdAt:new Date().toISOString()});
 return {payload,signature:createHmac('sha256',secret).update(payload).digest('hex')};
}

test('receiver rejects forged and expired submissions before opening the private spreadsheet',()=>{
 const h=receiverHarness();
 const bad=envelope();bad.signature='0'.repeat(64);
 assert.equal(h.post(bad).received,false);
 const expired=JSON.parse(envelope().payload);expired.createdAt='2000-01-01T00:00:00Z';
 const payload=JSON.stringify(expired);
 assert.equal(h.post({payload,signature:createHmac('sha256',secret).update(payload).digest('hex')}).received,false);
 assert.equal(h.reads,0);
});
test('receiver saves contact and source submissions to their own tabs, preserves Unicode, and deduplicates request IDs',()=>{
 const h=receiverHarness();const contact=envelope();
 assert.equal(h.post(contact).received,true);assert.equal(h.post(contact).received,true);
 assert.equal(h.rows.get('Contact requests').length,2);
 const source=envelope('source',{email:null,url:'https://example.com/record',title:'Public record',note:'Original public document with café and São Paulo.'});
 assert.equal(h.post(source).received,true);
 assert.equal(h.rows.get('Source submissions')[1][5],'Original public document with café and São Paulo.');
});
test('receiver stores formula-like user input as literal text and fails closed on contention and write failures',()=>{
 const h=receiverHarness();
 const contact=envelope('contact',{email:'test@example.com',state_code:'MA',city:'=1+2',body:'=IMPORTXML("https://example.com", "//body")'});
 assert.equal(h.post(contact).received,true);
 assert.equal(h.rows.get('Contact requests')[1][4],"'=1+2");
 assert.ok(h.rows.get('Contact requests')[1][5].startsWith("'=IMPORTXML"));
 assert.equal(receiverHarness({locked:true}).post(envelope()).received,false);
 assert.equal(receiverHarness({failWrite:true}).post(envelope()).received,false);
});
test('server signs verified intake and requires a matching confirmed append, not merely HTTP 200',async t=>{
 const previous={url:process.env.GOOGLE_SHEETS_INTAKE_URL,secret:process.env.GOOGLE_SHEETS_INTAKE_SECRET};
 t.after(()=>{for(const [key,value] of [['GOOGLE_SHEETS_INTAKE_URL',previous.url],['GOOGLE_SHEETS_INTAKE_SECRET',previous.secret]]){if(value===undefined)delete process.env[key];else process.env[key]=value}});
 process.env.GOOGLE_SHEETS_INTAKE_URL='https://script.google.com/macros/s/test-deployment/exec';
 process.env.GOOGLE_SHEETS_INTAKE_SECRET=secret;
 const h=receiverHarness();
 const fetchMock=t.mock.method(globalThis,'fetch',async(url,options)=>{
   assert.equal(url,process.env.GOOGLE_SHEETS_INTAKE_URL);
   return Response.json(h.post(JSON.parse(options.body)));
 });
 const intake={kind:'contact',data:{email:'test@example.com',state_code:'MA',city:'Leominster',body:'A verified test question with enough characters.'}};
 await saveGoogleSheetsIntake(intake);
 assert.equal(h.rows.get('Contact requests').length,2);
 fetchMock.mock.mockImplementation(async()=>Response.json({received:true,id:'wrong-id'}));
 await assert.rejects(saveGoogleSheetsIntake(intake),/storage is unavailable/);
 fetchMock.mock.mockImplementation(async()=>new Response('Unavailable',{status:503}));
 await assert.rejects(saveGoogleSheetsIntake(intake),/storage is unavailable/);
 process.env.GOOGLE_SHEETS_INTAKE_URL='https://example.com/collect';
 const calls=fetchMock.mock.callCount();
 await assert.rejects(saveGoogleSheetsIntake(intake),/storage is unavailable/);
 assert.equal(fetchMock.mock.callCount(),calls);
});
