import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import zlib from 'node:zlib';
const [dir,port]=process.argv.slice(2);const st=path.join(dir,'.vercel/output/static');
const fn=(await import(path.join(dir,'.vercel/output/functions/__server.func/index.mjs'))).default;
const T={'.js':'text/javascript','.css':'text/css','.webp':'image/webp','.woff2':'font/woff2','.png':'image/png','.xml':'text/xml','.txt':'text/plain'};
http.createServer(async(q,r)=>{const u=new URL(q.url,`http://127.0.0.1:${port}`);const f=path.join(st,decodeURIComponent(u.pathname));
 const gz=/gzip/.test(q.headers['accept-encoding']||'');
 if(f.startsWith(st)&&fs.existsSync(f)&&fs.statSync(f).isFile()){let b=fs.readFileSync(f);const h={'content-type':T[path.extname(f)]||'application/octet-stream','cache-control':'public,max-age=31536000,immutable'};if(gz&&/\.(js|css|xml|txt)$/.test(f)){b=zlib.gzipSync(b);h['content-encoding']='gzip'}r.writeHead(200,h);return r.end(b)}
 const c=[];for await(const x of q)c.push(x);
 const h=new Headers();for(const[k,v]of Object.entries(q.headers))h.set(k,String(v));
 const res=await fn.fetch(new Request(u,{method:q.method,headers:h,body:c.length?Buffer.concat(c):undefined}),{waitUntil(){}});
 const o={};res.headers.forEach((v,k)=>{o[k]=k==='content-security-policy'?v.replace('; upgrade-insecure-requests',''):v});let b=Buffer.from(await res.arrayBuffer());if(gz&&b.length){b=zlib.gzipSync(b);o['content-encoding']='gzip'}delete o['content-length'];r.writeHead(res.status,o);r.end(b)}).listen(+port,'127.0.0.1');
