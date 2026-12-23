// usage: node page.js <page> <w> <h> <out1.png> "<js1>" [<out2.png> "<js2>" ...]   (steps run in the same page, one after another)
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');const T={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.txt':'text/plain'};
const [,,page,w,h,...steps]=process.argv;
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d||'')})}).listen(0,async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:+w,height:+h}});
 p.on('console',m=>{if(!/GL Driver/.test(m.text()))console.log('[page]',m.text().slice(0,700))});p.on('pageerror',e=>console.log('[error]',e.stack.slice(0,900)));
 await p.goto(`http://localhost:${srv.address().port}/${page}`);
 for(let i=0;i<steps.length;i+=2){await p.evaluate(steps[i+1]);await p.waitForTimeout(60);await p.screenshot({path:steps[i]})}
 await b.close();srv.close();
});
