// Run from repo root: node tests/public-evidence.cjs. DOM simulated; not a browser test.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict'),path=require('node:path');
const root=process.cwd();
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const source=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(s=>s.includes('Public evidence explorer v2.7.8'));
assert.ok(source);
const divs=JSON.parse(fs.readFileSync(path.join(root,'dividendos-mercado.json'),'utf8'));
const issuers=JSON.parse(fs.readFileSync(path.join(root,'research/cmf-issuer-crosswalk-2026-12-17.json'),'utf8'));
class El {
 constructor(){this.rows=[];this.children=[];this.cells=[];this.value='';this.textContent='';this.handlers={}}
 prepend(x){this.children.unshift(x)} append(x){this.children.push(x)}
 replaceChildren(...x){this.rows=[];this.children=x}
 insertRow(){const e=new El;this.rows.push(e);return e}
 insertCell(){const e=new El;this.cells.push(e);return e}
 addEventListener(n,f){this.handlers[n]=f}
}
const els={};for(const id of ['dividendos','ranking','pubDivSymbol','pubDivYear','pubDivStatus','pubDivReload','pubDivTotals','pubDivEvents','pubDivNotes','pubIssuerSearch','pubIssuerRows','pubIssuerStatus','pubIssuerReload'])els[id]=new El();
const ctx={window:{},document:{getElementById:id=>els[id],createElement:()=>new El(),createTextNode:t=>t},Option:function(label,value){this.textContent=label;this.value=value},URL,fetch:async url=>({ok:true,json:async()=>url.includes('crosswalk')?issuers:divs})};
vm.runInNewContext(source,ctx);
(async()=>{
 await new Promise(r=>setImmediate(r));
 const {dividendEvidence,summarize,issuerEvidence}=ctx.window.capitalPublicEvidence;
 const actual=dividendEvidence(divs),cmf=issuerEvidence(issuers);
 assert.ok(actual.rows.length>=34);assert.equal(actual.rows.length+actual.excluded,divs.events.length);
 assert.ok(cmf.rows.length>=20);assert.equal(cmf.rows.length+cmf.excluded,issuers.rows.length);
 assert.ok(actual.rows.filter(x=>x.symbol==='SMU').length>=26);
 assert.ok(actual.rows.filter(x=>x.symbol==='CMPC').length>=8);
 assert.equal(els.pubDivEvents.rows.length,actual.rows.length);assert.equal(els.pubIssuerRows.rows.length,cmf.rows.length);
 const may=actual.rows.filter(x=>x.symbol==='CMPC'&&x.payment_date==='2021-05-12');assert.equal(may.length,2);
 const annual=summarize(may);assert.equal(annual.length,1);assert.equal(annual[0].total,12);
 const event=divs.events[0];
 assert.equal(dividendEvidence({events:[event,event]}).rows.length,0);
 assert.equal(dividendEvidence({events:[{...event,currency:'USD'},{...event,source:'javascript:alert(1)'},{...event,status:'announced'}]}).rows.length,0);
 assert.equal(dividendEvidence({events:[{...event,payment_date:'2026-02-31',date:'2026-02-31'}]}).rows.length,0);
 assert.equal(dividendEvidence({events:[{...event,dpa:999}]}).rows.length,0);
 assert.equal(issuerEvidence({rows:[{...issuers.rows[0],rut:'12.345.678-9'}]}).rows.length,0);
 els.pubDivSymbol.value='CMPC';els.pubDivYear.value='2021';els.pubDivYear.handlers.change();assert.equal(els.pubDivEvents.rows.length,actual.rows.filter(x=>x.symbol==='CMPC'&&x.payment_date.startsWith('2021-')).length);
 assert.equal(els.pubDivTotals.rows[0].cells[3].textContent,actual.rows.filter(x=>x.symbol==='CMPC'&&x.payment_date.startsWith('2021-')).reduce((a,x)=>a+x.amount_per_share,0).toLocaleString('es-CL',{maximumFractionDigits:8}));
 els.pubIssuerSearch.value='ANDINA-B';els.pubIssuerSearch.handlers.input();assert.equal(els.pubIssuerRows.rows.length,1);
 assert.match(els.pubIssuerRows.rows[0].cells[5].textContent,/No confirmada/);
 assert.equal(els.pubIssuerSearch.value,'ANDINA-B');
 console.log('PASS: '+actual.rows.length+' dividendos CLP, '+cmf.rows.length+' identidades; filtros, sumas parciales, duplicados, fechas, fuentes y exclusión USD. DOM simulado.');
})().catch(e=>{console.error(e);process.exitCode=1});
