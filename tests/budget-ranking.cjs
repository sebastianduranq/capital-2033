const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8'),scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
scripts.forEach(s=>new vm.Script(s));
const source=scripts.find(s=>s.includes('budget ranking v2.7.9'));
assert.ok(source);
// Fixed public quote fixture from repository snapshot, for deterministic testing as live feed changes.
const feed={"provider":"EODHD","updated_at":"2026-12-19","quotes":[{"symbol":"AGUAS-A","close":324.5,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"ALMENDRAL","close":43.8,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"ANDINA-B","close":4829.8999,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"BCI","close":59500.0,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"BICE","close":427.87,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"BSANTANDER","close":77.7,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"CAP","close":3301.0,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"CCU","close":4801.0,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"CENCOMALLS","close":2080.0,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"CENCOSUD","close":1625.0,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"CFINRENTAS","close":1990.822,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"CFMITNIPSA","close":4858.8999,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"CHILE","close":186.41,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"CMPC","close":915.0,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"COLBUN","close":150.0,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"CONCHATORO","close":890.0,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"COPEC","close":6300.0,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"ENELAM","close":82.6,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"ENELCHILE","close":83.9,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"ENELGXCH","close":630.54,"date":"2026-12-18","currency":"CLP","source":"EODHD"},{"symbol":"FALABELLA","close":6740.0,"date":"2026-12-09","currency":"CLP","source":"EODHD"},{"symbol":"IAM","close":938.0,"date":"2026-12-09","currency":"CLP","source":"EODHD"},{"symbol":"ITAUCL","close":23000.0,"date":"2026-12-09","currency":"CLP","source":"EODHD"},{"symbol":"LIPIGAS","close":10100.0,"date":"2026-12-09","currency":"CLP","source":"EODHD"},{"symbol":"NTGCLGAS","close":827.27,"date":"2026-12-09","currency":"CLP","source":"EODHD"},{"symbol":"PARAUCO","close":3800.0,"date":"2026-12-07","currency":"CLP","source":"EODHD"},{"symbol":"PEHUENCHE","close":2650.0,"date":"2026-12-07","currency":"CLP","source":"EODHD"},{"symbol":"QUINENCO","close":4660.0,"date":"2026-12-07","currency":"CLP","source":"EODHD"},{"symbol":"SK","close":1541.9,"date":"2026-12-07","currency":"CLP","source":"EODHD"},{"symbol":"SMU","close":102.58,"date":"2026-12-07","currency":"CLP","source":"EODHD"},{"symbol":"SONDA","close":260.0,"date":"2026-12-07","currency":"CLP","source":"EODHD"},{"symbol":"SQM-B","close":49642.0,"date":"2026-12-07","currency":"CLP","source":"EODHD"},{"symbol":"VAPORES","close":49.66,"date":"2026-12-07","currency":"CLP","source":"EODHD"},{"symbol":"ZOFRI","close":991.0,"date":"2026-12-07","currency":"CLP","source":"EODHD"}]};
const universe=JSON.parse(html.match(/const universe=(\[.*?\]);window.capitalUniverse=universe/s)[1]).filter(i=>i.type==='accion');
const hist=Object.fromEntries(['LIPIGAS','ZOFRI'].map(s=>[s,JSON.parse(html.match(new RegExp('const d=(\\{"symbol":"'+s+'".*?\\});window.capitalResearchHistory'))[1])]));
const excel=JSON.parse(html.match(/const data=(\[\{"symbol":"ZOFRI","currency":"CLP","years":.*?\]),a=document.getElementById/s)[1]);
class El{
 constructor(){this.rows=[];this.cells=[];this.children=[];this.value='';this.checked=true;this.handlers={};this.textContent=''}
 prepend(x){this.children.unshift(x)} append(...x){this.children.push(...x)} add(x){this.children.push(x)}
 replaceChildren(...x){this.rows=[];this.children=x}
 insertRow(){const e=new El;this.rows.push(e);return e} insertCell(){const e=new El;this.cells.push(e);return e}
 addEventListener(n,f){this.handlers[n]=f}
}
const els=Object.fromEntries(['ranking','brBudget','brFee','brMin','brTarget','brOrder','brSector','brSearch','brAffordable','brRecent','brComparable','brReload','brStatus','brHighlights','brRows'].map(id=>[id,new El]));
Object.entries({brBudget:'100.000',brFee:'0.15',brMin:'0',brTarget:'8',brOrder:'scenarioDy'}).forEach(([k,v])=>els[k].value=v);
class FixedDate extends Date{constructor(...args){super(...(args.length?args:['2026-12-21T19:00:00-03:00']))}}
const ctx={window:{capitalUniverse:universe,capitalResearchHistory:hist,capitalDpaData:excel},document:{getElementById:id=>els[id],createElement:()=>new El,createTextNode:t=>t},URL,Date:FixedDate,Intl,Option:function(label,value){this.value=value},fetch:async()=>({ok:true,json:async()=>feed})};
const fundScript=scripts.find(s=>s.includes('const financials = Object.freeze'));
vm.runInNewContext(fundScript,{window:ctx.window,document:{getElementById:()=>null}});
vm.runInNewContext(source,ctx);
(async()=>{
 await new Promise(r=>setImmediate(r));
 const a=ctx.window.capitalBudgetRanking, f=ctx.window.capitalFundamentals.financials;
 assert.equal(a.parseBudget('100.000'),100000);assert.equal(a.parseBudget('100,000'),null);assert.equal(a.parseBudget('1.00'),null);
 let p=a.purchase(100000,1000,0.15,0);assert.equal(p.quantity,99);assert.equal(p.total,99149);assert.equal(p.left,851);
 p=a.purchase(1000,999.9,0,0);assert.equal(p.quantity,1);assert.equal(p.total,1000);
 assert.equal(a.purchase(1000,1000,0.15,0).quantity,0);
 assert.equal(a.purchase(1000,100,0,200).quantity,8);assert.equal(a.purchase(1000,null,0,0),null);
 assert.equal(a.purchase(1000,100,-1,0),null);
 const i={symbol:'TEST',referenceQuote:{price:10,currency:'CLP',snapshotDate:'2026-12-16',source:'https://example.com'}};
 assert.equal(a.quote(i,{quotes:[{symbol:'TEST',close:12,currency:'USD',date:'2026-12-20'}]},'2026-12-21').price,10);
 assert.equal(a.quote(i,{quotes:[{symbol:'TEST',close:12,currency:'CLP',date:'2026-12-22'}]},'2026-12-21').price,10);
 assert.equal(a.quote(i,{quotes:[{symbol:'TEST',close:12,currency:'CLP',date:'2026-12-20'}]},'2026-12-21').price,12);
 assert.equal(a.quote(i,{},'2027-01-01').recent,false);
 assert.equal(a.scenario(null,{currency:'USD',years:[1,2,3,4]}).dpa,null);
 assert.equal(a.scenario(null,{currency:'CLP',years:[1,2,null,4]}).dpa,null);
 assert.equal(a.scenario(null,{currency:'CLP',years:[1,2,3,4,500]}).dpa,2.5);
 assert.equal(a.scenario(hist.ZOFRI,null).dpa,(60.11+67.12)/2);
 for(const [s,v] of Object.entries(a.shares)){assert.ok(a.book(f[s],v)>0);assert.ok(v.source.startsWith('https://'))}
 assert.equal(a.book({...f.ZOFRI,period:'2026-09-30'},a.shares.ZOFRI),null);
 const settings={budget:100000,fee:.15,minimum:0,target:8};
 const rows=universe.map(i=>a.row(i,feed,hist[i.symbol],excel.find(x=>x.symbol===i.symbol),f[i.symbol],settings,'2026-12-21'));
 const z=rows.find(r=>r.i.symbol==='ZOFRI');assert.ok(z.price&&z.pb&&z.dy&&z.target);assert.equal(z.ttm,72.38);
 assert.ok(rows.every(r=>!r.plan||r.plan.total<=100000));
 assert.ok(rows.filter(r=>r.pb!==null).length===5);
 const sorted=a.order(rows,'pb');assert.ok(sorted[0].pb<=sorted[1].pb);assert.equal(sorted.at(-1).pb,null);
 assert.ok(els.brRows.rows.length>=2);assert.match(els.brStatus.textContent,/Sin señal de compra validada/);
 els.brOrder.value='pb';els.brOrder.handlers.input();assert.ok(els.brRows.rows.length>=3);
 els.brBudget.value='1';els.brBudget.handlers.input();assert.equal(els.brRows.rows.length,0);
 els.brBudget.value='';els.brBudget.handlers.input();assert.match(els.brStatus.textContent,/Ingresa presupuesto/);
 console.log('PASS: '+universe.length+' acciones candidatas; '+rows.filter(r=>r.sc.dpa!==null).length+' medianas DPA; '+rows.filter(r=>r.pb!==null).length+' P/VL; '+rows.filter(r=>r.dy!==null).length+' TTM. Presupuesto, comisiones, fuentes, filtros y orden verificados en DOM simulado.');
})().catch(e=>{console.error(e);process.exitCode=1});
