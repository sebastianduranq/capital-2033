const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8'),scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
scripts.forEach(s=>new vm.Script(s));
const snapshot=JSON.parse(fs.readFileSync('zesty-ranking.json','utf8'));
const day='2026-12-28';
const ctx={window:{},document:{getElementById:()=>null},URL};
for(const marker of ['budget ranking v2.7.9','const financials = Object.freeze','Zesty market evidence v2.8.4'])vm.runInNewContext(scripts.find(s=>s.includes(marker)),ctx);
const a=ctx.window.capitalZestyEvidence,b=ctx.window.capitalBudgetRanking;
const row=s=>snapshot.rows.find(r=>r.symbol===s),copy=()=>structuredClone(snapshot);
assert.equal(a.validate(snapshot,day),snapshot);
assert.equal(snapshot.rows.length,100);assert.equal(snapshot.rows.filter(r=>r.constancy===5).length,66);
assert.equal(Object.keys(snapshot.details).length,22);assert.equal(Object.values(snapshot.details).flatMap(x=>Object.keys(x.annualShown)).length,220);
assert.equal(Object.values(snapshot.details).filter(x=>x.close!==null).length,18);
for(const mutate of [s=>s.rows.push(s.rows[0]),s=>s.rows[0].dpaOrdinaryShown=-1,s=>s.currency='USD',s=>s.details.QUINENCO.closeDate='2027-01-01',s=>s.details.QUINENCO.source='javascript:alert(1)']){const s=copy();mutate(s);assert.throws(()=>a.validate(s,day))}
assert.throws(()=>a.validate(snapshot,'2026-12-26'));
const annual=a.annual(snapshot,'CFINRENTAS');
assert.equal(annual[0].zesty,948);assert.equal(annual[0].value,94.8);assert.equal(annual[1].value,105.5);assert.equal(annual[2].value,100);assert.equal(annual[7].value,120.45);
assert.equal(annual.filter(x=>x.conflict).length,3);assert.equal(annual[9].partial,true);
for(const [symbol,value] of [['CFINRENTAS',122.225],['QUINENCO',384.5],['ZOFRI',63.615],['VAPORES',4]])assert.ok(Math.abs(a.baseline(snapshot,row(symbol))-value)<1e-9);
assert.equal(a.price(snapshot,row('FROWARD'),null,day,false),null);
assert.equal(a.price(snapshot,row('QUINENCO'),null,'2027-01-10',false).eligible,false);
assert.equal(a.price(snapshot,row('QUINENCO'),null,'2027-01-10',true).eligible,true);
assert.equal(a.price(snapshot,row('QUINENCO'),{price:4700,date:'2026-12-28'},day,false).price,4700);
assert.equal(a.price(snapshot,row('QUINENCO'),{price:4700,date:'2026-12-29'},day,false).price,4694);
const universe=new Map([['QUINENCO',{symbol:'QUINENCO',sector:'Holding'}],['CFINRENTAS',{symbol:'CFINRENTAS',sector:'Fondos'}]]);
const deps={universe,budget:b,financials:ctx.window.capitalFundamentals.financials,metrics:ctx.window.capitalFundamentals.metrics,positions:[{symbol:'QUINENCO',quantity:10,price:100,currency:'CLP'},{symbol:'CFINRENTAS',quantity:10,price:100,currency:'CLP'},{symbol:'OTHER',quantity:100,price:500,currency:'USD'}]};
const opts={today:day,budget:100000,fee:.1785,target:7,allowStale:false};
const q=a.makeRow(snapshot,row('QUINENCO'),opts,deps),f=a.makeRow(snapshot,row('CFINRENTAS'),opts,deps);
assert.equal(q.plan.quantity,21);assert.equal(q.sim,8074.5);assert.equal(q.val.value,6187);assert.equal(q.weight,.5);assert.equal(q.sectorWeight,.5);
assert.equal(f.plan.quantity,51);assert.equal(f.val.value,2195.8);assert.ok(f.plan.total<=opts.budget);assert.ok(q.plan.total<=opts.budget);
assert.equal(a.makeRow(snapshot,row('FROWARD'),opts,deps).plan,null);
assert.equal(a.makeRow(snapshot,row('QUINENCO'),{...opts,today:'2027-01-10'},deps).plan,null);
const all=snapshot.rows.map(r=>a.makeRow(snapshot,r,opts,deps));assert.ok(all.every(r=>!r.plan||r.plan.total<=opts.budget));
assert.ok(a.sort(all,'sim')[0].sim>=a.sort(all,'sim')[1].sim);assert.equal(a.sort(all,'sim').at(-1).sim,null);
assert.ok(html.includes('zeHistorySymbol'));assert.ok(html.includes('zeAffordable'));assert.ok(html.includes('zeStale'));
console.log('PASS: 100 public records, historical 220 points, 18 dated closes, source hierarchy and discrepancies, budget/fee, exposure, price freshness, sorting and script syntax.');
// Exercise the actual panel handlers with a minimal simulated DOM and fixed public date.
class El {
 constructor(){this.children=[];this.rows=[];this.cells=[];this.value='';this.textContent='';this.handlers={};this.checked=false}
 prepend(x){this.children.unshift(x)} append(...x){this.children.push(...x);if(!this.value&&x[0]?.value)this.value=x[0].value}
 replaceChildren(){this.children=[];this.rows=[]}
 insertRow(){const e=new El;this.rows.push(e);return e}
 insertCell(){const e=new El;this.cells.push(e);return e}
 addEventListener(n,f){this.handlers[n]=f}
}
const ids=['ranking','zeBudget','zeFee','zeTarget','zeSort','zeSearch','zeMinimum','zeSector','zeAffordable','zeStale','zeRefresh','zeStatus','zeTop','zeRows','zeHistorySymbol','zeHistoryStatus','zeHistoryRows'];
const els=Object.fromEntries(ids.map(id=>[id,new El]));
Object.entries({zeBudget:'100.000',zeFee:'0.1785',zeTarget:'7',zeSort:'sim',zeMinimum:'0'}).forEach(([k,v])=>els[k].value=v);
class FixedDate extends Date{constructor(...args){super(...(args.length?args:['2026-12-28T10:00:00-03:00']))}}
const ui={window:{...ctx.window,capitalUniverse:[...universe.values()],addEventListener(){}},document:{getElementById:id=>els[id],createElement:()=>new El,createTextNode:t=>t},state:{positions:[]},Date:FixedDate,URL,fetch:async url=>({ok:true,json:async()=>url.includes('zesty')?snapshot:{quotes:[]}})};
vm.runInNewContext(scripts.find(s=>s.includes('Zesty market evidence v2.8.4')),ui);
(async()=>{
 await new Promise(r=>setImmediate(r));
 assert.equal(els.zeRows.rows.length,100);assert.match(els.zeStatus.textContent,/100\/100/);
 els.zeSearch.value='QUINENCO';els.zeSearch.handlers.input();assert.equal(els.zeRows.rows.length,1);assert.match(els.zeRows.rows[0].cells[5].textContent,/^21 /);
 els.zeBudget.value='1';els.zeAffordable.checked=true;els.zeBudget.handlers.input();assert.equal(els.zeRows.rows.length,0);
 els.zeHistorySymbol.value='CFINRENTAS';els.zeHistorySymbol.handlers.change();assert.equal(els.zeHistoryRows.rows.length,10);
 assert.match(els.zeHistoryRows.rows[0].cells[2].textContent,/discrepancia/);
 els.zeBudget.value='';els.zeBudget.handlers.input();assert.match(els.zeStatus.textContent,/inválido/);
 console.log('PASS: simulated panel load, search, affordability, historical selector, discrepancy display, invalid budget.');
})().catch(e=>{console.error(e);process.exitCode=1});
