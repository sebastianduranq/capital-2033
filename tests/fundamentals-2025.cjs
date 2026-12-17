// Run from repository root: node tests/fundamentals-2025.cjs
// DOM test double: verifies calculations and rendering logic, not a real browser.
const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const html=fs.readFileSync('index.html','utf8');
const universe=JSON.parse(html.slice(html.indexOf('const universe=')+15,html.indexOf(';window.capitalUniverse')));
const history={};
for(const symbol of ['LIPIGAS','ZOFRI']){
 const start=html.indexOf('const d={"symbol":"'+symbol+'"')+8,end=html.indexOf(';window.capitalResearchHistory',start);
 history[symbol]=JSON.parse(html.slice(start,end));
}
class El {
 constructor(){this.rows=[];this.cells=[];this.children=[];this.value='';this.textContent='';this.handlers={};}
 append(x){this.children.push(x)} prepend(x){this.children.unshift(x)}
 insertRow(){const el=new El;this.rows.push(el);return el}
 insertCell(){const el=new El;this.cells.push(el);return el}
 replaceChildren(){this.rows=[];this.children=[]}
 add(x){this.children.push(x)}
 addEventListener(name,f){this.handlers[name]=f}
}
const ids={ranking:new El};
for(const id of ['fundSector','fundYield','fundOrder','fundStatus','fundRows','fundOpportunityRows','fundNotes'])ids[id]=new El;
ids.fundYield.value='8';ids.fundOrder.value='symbol';
const ctx={window:{capitalUniverse:universe,capitalResearchHistory:history},document:{createElement:()=>new El,getElementById:id=>ids[id]},Option:function(label,value){this.textContent=label;this.value=value},console};
const panelScript=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(x=>x[1]).find(x=>x.includes('Capital 2033 · Lote fundamental 2026-12-17.'));
assert.ok(panelScript,'No se encuentra módulo fundamental');
vm.runInNewContext(panelScript,ctx);
const {financials,metrics,historicalMedian,entryPrice,researchRow}=ctx.window.capitalFundamentals;
const l=metrics(financials.LIPIGAS),z=metrics(financials.ZOFRI),a=metrics(financials.PARAUCO),m=metrics(financials.MALLPLAZA),c=metrics(financials.CENCOMALLS);
assert.equal(Object.keys(financials).length,5);
assert.equal(l.fcf,116511927);assert.equal(z.fcf,9544510);
assert.equal(a.fcf,-100240447);assert.equal(m.fcf,337493530);assert.equal(c.fcf,99847419);
assert.equal(historicalMedian(history.LIPIGAS),413);assert.equal(historicalMedian(history.ZOFRI),60.11);
assert.equal(entryPrice(413,8),5162.5);assert.equal(entryPrice(413,0),null);assert.equal(entryPrice(413,101),null);
assert.equal(historicalMedian({annual:[]}),null);
assert.equal(historicalMedian({annual:[...history.LIPIGAS.annual.filter(r=>r.year!==2024),{year:2023,amount:400,partial:false}]}),null);
assert.equal(metrics({...financials.ZOFRI,cfo:1}).cashDistributionOverFcf,null);
assert.equal(metrics({...financials.ZOFRI,ownerEquity:0}).roe,null);
assert.equal(researchRow({symbol:'TEST'},null,null,8).eligible,false);
assert.equal(researchRow({symbol:'TEST'},null,null,8).target,null);
assert.equal(ids.fundRows.rows.length,5);assert.equal(ids.fundOpportunityRows.rows.length,5);
assert.match(ids.fundStatus.textContent,/0 oportunidades habilitadas/);
const row=(id,symbol)=>ids[id].rows.find(r=>r.cells[0].textContent.startsWith(symbol));
assert.equal(row('fundRows','MALLPLAZA').cells[6].textContent,'1/4');
assert.equal(row('fundRows','ZOFRI').cells[6].textContent,'2/4');
assert.equal(row('fundRows','LIPIGAS').cells[6].textContent,'—');
assert.equal(row('fundOpportunityRows','LIPIGAS').cells[6].textContent,'$5.162,5');
assert.equal(row('fundOpportunityRows','PARAUCO').cells[6].textContent,'—');
ids.fundYield.value='10';ids.fundYield.handlers.input();assert.equal(row('fundOpportunityRows','LIPIGAS').cells[6].textContent,'$4.130');
ids.fundYield.value='0';ids.fundYield.handlers.input();assert.match(ids.fundStatus.textContent,/yield objetivo válido/);assert.equal(row('fundOpportunityRows','LIPIGAS').cells[6].textContent,'—');
ids.fundYield.value='8';ids.fundSector.value='Inmobiliario';ids.fundSector.handlers.input();assert.equal(ids.fundRows.rows.length,4);
ids.fundOrder.value='roe';ids.fundOrder.handlers.input();assert.match(ids.fundRows.rows[0].cells[0].textContent,/MALLPLAZA/);
ids.fundSector.value='Energía';ids.fundSector.handlers.input();assert.equal(ids.fundRows.rows.length,1);
for(const f of Object.values(financials)){assert.ok(f.source.startsWith('https://www.cmfchile.cl/'));assert.equal(f.verifiedDate,'2026-12-17')}
console.log('PASS: datos, FCF, ratios, medianas, escenarios, valores faltantes, ranking sector, filtros, bloqueo sin evidencia.');
console.log(JSON.stringify({LIPIGAS:l,ZOFRI:z,PARAUCO:a,MALLPLAZA:m,CENCOMALLS:c},null,2));
