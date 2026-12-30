import {readFileSync, writeFileSync, statSync, readdirSync} from "node:fs";
const site = "https://niusha-yaghini.github.io/";
const read = p => readFileSync("out/"+p,"utf8");
const pages = [...read("sitemap.xml").matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>m[1]);
if(!pages.includes(site)) throw Error("Missing homepage");
const files = new Set();
for(const page of pages){
 if(!page.startsWith(site)||!page.endsWith("/"))throw Error(page);
 const html=read(page.slice(site.length)+"index.html");
 for(const value of ['rel="canonical" href="'+page+'"','property="og:url" content="'+page+'"',site+"images/brand/social-portfolio-v2.png"])
 if(!html.includes(value))throw Error(page+" missing "+value);
 for(const [,attr,str] of html.replace('<link rel="preconnect" href="/" crossorigin=""/>',"").matchAll(/\s(href|src|srcset|poster)="([^"]+)"/gi)){
 for(const part of attr.toLowerCase()==="srcset"?str.split(","):[str]){
 const url=new URL(part.trim().split(" ")[0],page);
 if(url.origin!==new URL(site).origin)continue;
 if(!url.href.startsWith(site))throw Error(page+" links outside site "+url);
 const p=decodeURIComponent(url.pathname.slice("/".length))+(url.pathname.endsWith("/")?"index.html":"");
 if(!statSync("out/"+p).isFile())throw Error(p);
 files.add(p);
 }
 }
}
if(![...files].some(p=>p.endsWith(".pdf")))throw Error("Missing resume");
for(const p of readdirSync("out",{recursive:true}))if(/(\.map$|\.env|CNAME|\.git)/i.test(p))throw Error(p);
writeFileSync("out/.nojekyll","");
console.log(pages.length,"pages,",files.size,"linked files verified");

// Preserve old project URLs without maintaining a second site.
import { mkdirSync, cpSync } from "node:fs";
for (const page of pages) {
  const path = new URL(page).pathname;
  if (!/^\/(?:[a-z0-9_-]+\/)*$/i.test(path) || path.startsWith("/portfolio/")) {
    throw Error("Unexpected route " + path);
  }
  const dir = "out/portfolio" + path;
  mkdirSync(dir, { recursive: true });
  const redirect = '<!doctype html><html lang="en"><head><meta charset="utf-8">' +
    '<link rel="canonical" href="' + page + '">' +
    '<script>location.replace("' + path + '" + location.search + location.hash)</script>' +
    '<meta http-equiv="refresh" content="0;url=' + path + '">' +
    '<title>Page moved</title></head><body><a href="' + path + '">Continue</a></body></html>';
  writeFileSync(dir + "index.html", redirect);
}
for (const folder of ["documents", "images"]) {
  cpSync("out/" + folder, "out/portfolio/" + folder, { recursive: true });
}
