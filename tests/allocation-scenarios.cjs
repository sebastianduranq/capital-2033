const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const html=fs.readFileSync('index.html','utf8'),scripts=[...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]);
scripts.forEach(s=>new vm.Script(s));
const ctx={window:{},document:{getElementById:()=>null},URL};
for(const marker of ['budget ranking v2.7.9','const financials = Object.freeze','Zesty market evidence v2.8.4'])vm.runInNewContext(scripts.find(x=>x.includes(marker)),ctx);
const a=ctx.window.capitalZestyEvidence,b=ctx.window.capitalBudgetRanking,f=ctx.window.capitalFundamentals;
const s=require('../zesty-ranking.json'),e=require('../opportunity-evidence.json');
const make=(symbol,sector,price,dpa,stress,priority=2,stale=false)=>({symbol,sector,q:{price,date:'2026-12-30',stale},dpa,plan:{quantity:1},total:1000000,weight:.02,sectorWeight:.05,decision:{priority,label:'Prueba',warnings:['Peso simulado ≥10%'],yieldCost:dpa/price,health:{stress}}});
const rows=[make('A','Uno',940,80,55),make('B','Dos',4723.2,380,300),make('C','Tres',1950,122,80),make('D','Uno',970,65,40),make('ALERTA','Cuatro',10,5,4,1),make('VIEJO','Cinco',10,9,8,3,true),make('NO DPA','Seis',10,null,null,3),make('SIN SECTOR',null,900,20,10)];
const conf={budget:31234,fee:.1785,objective:'stress',includeAlerts:false};
for(const amount of [1,31234,100000,10000000])for(const fee of [0,.1785,1,100]){
 const cfg={...conf,budget:amount,fee};
 for(const a1 of a.allocations(rows,cfg,b).scenarios.filter(Boolean)){
  assert.ok(a1.total<=amount&&a1.left>=0);assert.equal(a1.total+a1.left,amount);
  assert.equal(a1.legs.length,a1.n);assert.ok(a1.legs.every(x=>Number.isSafeInteger(x.quantity)&&x.quantity>0&&x.total<=Math.floor(amount*(a1.n===1?1:a1.n===2?.6:.4))));
  assert.ok(a1.legs.every(x=>!['VIEJO','ALERTA','NO DPA'].includes(x.symbol)));
  assert.ok(a1.legs.every(x=>!x.warnings.some(w=>w.startsWith('Peso simulado'))));
  if(a1.n>1)assert.equal(new Set(a1.legs.map(x=>x.sector)).size,a1.n);
  assert.equal(a1.total,a1.legs.reduce((n,x)=>n+x.total,0));assert.equal(a1.annual,a1.legs.reduce((n,x)=>n+x.annual,0));
  assert.equal(a1.stress,a1.legs.reduce((n,x)=>n+x.stress,0));assert.equal(a1.monthly,a1.annual/12);
 }
}
const result=a.allocations(rows,conf,b);assert.equal(result.scenarios.filter(Boolean).length,3);assert.equal(result.totalEligible,5);
assert.ok(a.allocations(rows,{...conf,includeAlerts:true},b).totalEligible>result.totalEligible);
assert.equal(a.allocations([rows[4]],conf,b).scenarios.filter(Boolean).length,0);assert.equal(a.allocations([rows[4]],{...conf,includeAlerts:true},b).scenarios[0].priority,1);
assert.equal(a.allocations(rows,{...conf,cutStale:true},b).scenarios.length,0);
assert.equal(a.allocations(rows,{...conf,budget:-1},b).scenarios.length,0);
const one=a.allocations([make('X','A',100,90,10),make('Y','B',100,80,50)],conf,b);assert.equal(one.scenarios[0].legs[0].symbol,'Y');
assert.equal(a.allocations([make('X','A',100,90,10),make('Y','B',100,80,50)],{...conf,objective:'base'},b).scenarios[0].legs[0].symbol,'X');
const z=f.financials.ZOFRI,v=a.valuation(s,s.rows.find(r=>r.symbol==='ZOFRI'),z,b.shares.ZOFRI,{price:970},{value:800,kind:'Valor libro contable',date:z.period});
assert.equal(v.pe,970/(z.ownerProfit*1000/b.shares.ZOFRI.count));assert.equal(v.pb,970/800);assert.equal(v.years,9);assert.ok(Number.isFinite(v.growth));assert.equal(a.valuation(s,{symbol:'UNKNOWN'},null,null,{price:100},null).pe,null);
const deps={universe:new Map(rows.map(x=>[x.symbol,x])),budget:b,financials:f.financials,metrics:f.metrics,positions:[],research:e};
const real=s.rows.map(r=>a.makeRow(s,r,{today:'2026-12-30',budget:31234,fee:.1785,target:7,allowStale:false},deps));
assert.equal(a.allocations(real,conf,b).scenarios[0].legs[0].symbol,'QUINENCO');
assert.ok(a.allocations(real,{...conf,includeAlerts:true},b).scenarios.filter(Boolean).every(x=>x.total<=31234));
assert.ok(html.includes('zeAllocCards')&&html.includes('zeAllocObjective'));
console.log('PASS: budget, fees, three allocation sizes, sector diversity, quality gates, stale records, target objective, historical valuation and real public sample.');
class El {
 constructor(){this.children=[];this.rows=[];this.cells=[];this.value='';this.textContent='';this.handlers={};this.checked=false}
 prepend(x){this.children.unshift(x)} append(...x){this.children.push(...x);if(!this.value&&x[0]?.value)this.value=x[0].value}
 replaceChildren(){this.children=[];this.rows=[]}
 insertRow(){const e=new El;this.rows.push(e);return e} insertCell(){const e=new El;this.cells.push(e);return e}
 addEventListener(n,f){this.handlers[n]=f}
}
const ids=['ranking','zeBudget','zeFee','zeTarget','zeSort','zeSearch','zeMinimum','zeSector','zeAffordable','zeStale','zeRefresh','zeStatus','zeTop','zeRows','zeHistorySymbol','zeHistoryStatus','zeHistoryRows','zeAllocObjective','zeAllocAlerts','zeAllocStatus','zeAllocCards'];
const els=Object.fromEntries(ids.map(id=>[id,new El]));
Object.entries({zeBudget:'31.234',zeFee:'0.1785',zeTarget:'7',zeSort:'priority',zeMinimum:'0',zeAllocObjective:'stress'}).forEach(([k,v])=>els[k].value=v);
class FixedDate extends Date{constructor(...args){super(...(args.length?args:['2026-12-30T14:00:00-03:00']))}}
const ui={window:{...ctx.window,capitalUniverse:[{symbol:'QUINENCO',sector:'Holding'},{symbol:'CFINRENTAS',sector:'Fondos'},{symbol:'ZOFRI',sector:'Comercio'},{symbol:'HABITAT',sector:'Finanzas'}],addEventListener(){}},document:{getElementById:id=>els[id],createElement:()=>new El,createTextNode:t=>t},state:{positions:[]},Date:FixedDate,URL,fetch:async url=>({ok:true,json:async()=>url.includes('zesty')?s:url.includes('opportunity')?e:{quotes:[]}})};
vm.runInNewContext(scripts.find(x=>x.includes('Zesty market evidence v2.8.4')),ui);
(async()=>{
 await new Promise(r=>setImmediate(r));assert.equal(els.zeAllocCards.children.length,3);assert.match(els.zeAllocStatus.textContent,/Prioridad mínima 2/);
 els.zeAllocAlerts.checked=true;els.zeAllocAlerts.handlers.change();assert.match(els.zeAllocStatus.textContent,/Prioridad mínima 1/);assert.equal(els.zeAllocCards.children.length,3);
 els.zeAllocObjective.value='base';els.zeAllocObjective.handlers.change();assert.equal(els.zeAllocCards.children.length,3);
 els.zeBudget.value='';els.zeBudget.handlers.input();assert.equal(els.zeAllocCards.children.length,0);
 console.log('PASS: actual panel handlers for allocation, objective, alerts, invalid budget.');
})().catch(e=>{console.error(e);process.exitCode=1});
