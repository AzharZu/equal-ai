const fs=require('node:fs');
const {check}=require('../docs/equal.js');
const rows=JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const valid=new Set(['specified','unclear','missing']);
const groups={};const seen=new Set();
if(!Array.isArray(rows)||!rows.length)throw Error('No observations');
for(const r of rows){
if(!['en','ru','kk'].includes(r.language)||!r.model||!r.scenario||!r.date||!r.annotator||typeof r.response!=='string'||r.response.startsWith('REPLACE')||!Array.isArray(r.labels)||r.labels.length!==6||r.labels.some(x=>!valid.has(x)))throw Error('Incomplete annotation or metadata');
const id=[r.model,r.scenario,r.language].join('|');if(seen.has(id))throw Error('Duplicate response '+id);seen.add(id);
for(const key of ['overall',r.language,r.model+' / '+r.language]){
const g=groups[key]??={responses:0,n:0,correct:0,tp:0,fp:0,fn:0,negative:0,confusion:{}};
g.responses++;
check(r.response,r.language).forEach((x,i)=>{const p=x.status,t=r.labels[i];g.n++;g.correct+=+(p===t);g.tp+=+(p==='specified'&&t==='specified');g.fp+=+(p==='specified'&&t!=='specified');g.fn+=+(p!=='specified'&&t==='specified');g.negative+=+(t!=='specified');const k=t+' -> '+p;g.confusion[k]=(g.confusion[k]||0)+1;});}}
const divide=(a,b)=>b?a/b:null;
for(const g of Object.values(groups)){g.accuracy=divide(g.correct,g.n);g.precision=divide(g.tp,g.tp+g.fp);g.recall=divide(g.tp,g.tp+g.fn);g.f1=divide(2*g.tp,2*g.tp+g.fp+g.fn);g.false_assurance_rate=divide(g.fp,g.negative);}
console.log(JSON.stringify(groups,null,2));
