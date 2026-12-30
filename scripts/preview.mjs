import http from "node:http";
import fs from "node:fs";
import path from "node:path";
const root=fs.realpathSync("out");
http.createServer((req,res)=>{
const u=new URL(req.url,"http://localhost").pathname;
const f=path.resolve(root,u.slice(1)+(u.endsWith("/")?"index.html":""));
if(!u.startsWith("/")||!f.startsWith(root+path.sep)||!fs.statSync(f,{throwIfNoEntry:false})?.isFile())return res.writeHead(404).end();
res.setHeader("Content-Type",({".html":"text/html",".css":"text/css",".js":"text/javascript",".svg":"image/svg+xml",".pdf":"application/pdf",".webp":"image/webp",".woff2":"font/woff2",".txt":"text/plain"})[path.extname(f)]||"application/octet-stream");
fs.createReadStream(f).pipe(res);
}).listen(Number(process.env.PORT || 4189),"127.0.0.1");
