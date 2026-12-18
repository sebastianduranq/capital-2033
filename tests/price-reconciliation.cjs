// Regression test for secondary quotes; run: node tests/price-reconciliation.cjs
const assert = require('node:assert/strict');
const d = require('../research/price-reconciliation-2026-12-17.json');
const sources = new Set(d.sources.map(s => s.id));
assert.equal(new Set(d.rows.map(r => r.symbol)).size,d.rows.length);
for(const r of d.rows){
 assert.ok(r.observations.length);
 assert.equal(new Set(r.observations.map(o=>o.source)).size,r.observations.length);
 for(const o of r.observations){assert.ok(sources.has(o.source));assert.ok(Number.isFinite(o.price)&&o.price>0);}
 const status=new Set(r.observations.map(o=>o.price)).size>1?'conflict':r.observations.length>1?'agreement':'single_source';
 assert.equal(r.status,status);
 assert.equal(r.officialClose,null);
 assert.equal(r.eligibleForRanking,false);
}
console.log('Validated '+d.rows.length+' secondary quote records');
