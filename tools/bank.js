// Loads the whole question bank in Node and checks it. usage: node tools/bank.js [topic] [how many to print]
global.document={addEventListener(){},createElement:()=>({})};const fs=require('fs'),vm=require('vm'),D=__dirname+'/../js/';
const load=f=>vm.runInThisContext(fs.readFileSync(D+f,'utf8').replace(/^const (\w+) = /m,'var $1 = ').replace(/\nif \(typeof module[^\n]*/,''),{filename:f});
load('util.js');load('bank.js');for(const f of Bank.FILES)if(fs.existsSync(D+'content/'+f+'.js'))load('content/'+f+'.js');load('brain.js');
module.exports=Bank;
if(require.main===module){
 const {items,norm}=Bank._,R=U.rng(7),want=process.argv[2],show=+(process.argv[3]||0);let bad=0;const say=(...a)=>{if(bad++<60)console.log('!!',...a)};
 const byQ=new Map();
 for(const it of items){for(let k=0;k<2;k++){let q;try{q=it.make(R)}catch(e){say(it.t,it.s,it.f,e.message);break}if(!q){if(k===0&&!it.gen)say('empty',it.t,it.s,it.f);break}const o=[q.a,...q.w.slice(0,3)].map(String);
  if(o.length<4&&!q.tf)say('few options',it.t,it.s,q.t,o.join(' / '));if(new Set(o.map(norm)).size<o.length&&!q.big)say('same option twice',q.t,o.join(' / '));if(q.t.length>190)say('long question',q.t.length,q.t);for(const x of o)if(x.length>64)say('long answer',x.length,x);if(/undefined|\{|\}|NaN/.test(q.t+o.join()))say('broken text',q.t,o.join(' / '));if(!Bank.byId[it.t])say('no topic',it.t);else if(!Bank.byId[it.t].subs.some(s=>s.id===it.s))say('no sub-topic',it.t,it.s);if(!/[?.!:"”]$/.test(q.t))say('no question mark',q.t);if(q.info&&q.info.length>170)say('long info',q.info);
  if(k===0){const nq=norm(q.t)+norm(q.a);if(byQ.has(nq)&&!it.gen)say('duplicate',q.t,'=',q.a);byQ.set(nq,1);
   if(!it.f.startsWith('set')&&q.t.length>12&&norm(q.a).length>4&&norm(q.t).includes(norm(q.a))&&!q.big)say('gives itself away',q.t,'=',q.a)}}}
 const c={};for(const it of items){const t=c[it.t]=c[it.t]||{n:0,d:[0,0,0,0],s:{}};t.n++;t.d[it.d]++;t.s[it.s]=(t.s[it.s]||0)+1}
 console.log('TOTAL',items.length,'questions,',Bank.guesses,'guesses,',bad,'problems');for(const t in c)console.log(t.padEnd(7),String(c[t].n).padEnd(5),'easy/med/hard',c[t].d.slice(1).join('/').padEnd(14),JSON.stringify(c[t].s));
 if(show){const l=items.filter(x=>!want||want==='all'||x.t===want||x.t+'/'+x.s===want);for(let i=0;i<show;i++){const it=R.pick(l),q=it.make(R);if(q)console.log(`[${it.t}/${it.s} ${it.d}] ${q.t}  *${q.a}* | ${q.w.join(' | ')}${q.info?'  ('+q.info+')':''}`)}}
}
