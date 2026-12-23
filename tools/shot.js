// usage: node shot.js out.png "<js expression evaluated in sheet.html>"
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const root=path.join(__dirname,'..');const T={'.js':'text/javascript','.html':'text/html','.css':'text/css','.json':'application/json','.woff2':'font/woff2','.txt':'text/plain'};
const srv=http.createServer((q,r)=>{const f=path.join(root,decodeURIComponent(q.url.split('?')[0]));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(d||'')})}).listen(0,async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
 const p=await b.newPage({viewport:{width:1600,height:1000}});
 p.on('console',m=>console.log('[page]',m.text().slice(0,400)));p.on('pageerror',e=>console.log('[error]',e.message.slice(0,600)));
 await p.goto(`http://localhost:${srv.address().port}/tools/sheet.html`);
 const t=Date.now();const size=await p.evaluate(process.argv[3]);console.log('size',size,Date.now()-t,'ms');
 if(size)await p.setViewportSize({width:size[0],height:size[1]});
 await p.screenshot({path:process.argv[2]});await b.close();srv.close();
});
