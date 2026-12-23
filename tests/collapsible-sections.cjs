const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const s=fs.readFileSync('index.html','utf8');
const js=[...s.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)].map(m=>m[1]).find(x=>x.includes('Collapsible sections v2.8.1'));
assert.ok(js);
class Element{
 constructor(tag,text=''){this.tagName=tag.toUpperCase();this.textContent=text;this.nodeType=1;this.children=[];this.parentNode=null;this.dataset={};this.open=false;this.handlers={};}
 get nextSibling(){if(!this.parentNode)return null;const a=this.parentNode.children;return a[a.indexOf(this)+1]||null}
 get parentElement(){return this.parentNode}
 remove(){if(this.parentNode){const a=this.parentNode.children;a.splice(a.indexOf(this),1);this.parentNode=null}}
 append(...xs){for(const x of xs){x.remove();x.parentNode=this;this.children.push(x)}}
 insertBefore(x,y){x.remove();x.parentNode=this;this.children.splice(this.children.indexOf(y),0,x)}
 prepend(x){x.remove();x.parentNode=this;this.children.unshift(x)}
 addEventListener(k,f){this.handlers[k]=f}
 closest(sel){return null}
 querySelectorAll(){return []}
}
const doc={createElement:t=>new Element(t),querySelectorAll:()=>[],getElementById:()=>null,addEventListener(){}};
const ctx={window:{},document:doc,localStorage:{getItem:()=>null,setItem(){}},Event:function(){}};
vm.runInNewContext(js,ctx);
const {foldHeading,level}=ctx.window.capitalCollapsible;
const card=new Element('div'),h2=new Element('h2','Ranking'),intro=new Element('p','Texto'),h3=new Element('h3','Detalle'),input=new Element('input'),h3b=new Element('h3','Segundo'),table=new Element('table'),next=new Element('h2','Otra sección'),after=new Element('div');
input.handlers.input=()=>123;card.append(h2,intro,h3,input,h3b,table,next,after);
const b=foldHeading(h3b,'third',false),a=foldHeading(h3,'second',true),main=foldHeading(h2,'first',false);
assert.equal(a.open,true);assert.equal(main.open,false);assert.equal(level(a),3);assert.equal(level(main),2);
assert.deepEqual(card.children,[main,next,after]);
assert.deepEqual(main.children[1].children,[intro,a,b]);
assert.equal(a.children[0].children[0],h3);assert.equal(a.children[1].children[0],input);assert.equal(input.handlers.input(),123);
assert.equal(b.children[1].children[0],table);
assert.equal(foldHeading(new Element('h2'),'empty'),null);
assert.match(s,/Expandir todo/);assert.match(s,/Plegar todo/);assert.match(js,/addEventListener\('invalid'/);assert.match(js,/Comprobante precargado/);
console.log('PASS: nested accordions, title/content node identity, event preservation, headings boundaries, fold state and controls.');
