import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const html=await readFile(join(root,'dist/index.html'),'utf8');
const source=await readFile(join(root,'portfolio.html'),'utf8');
const notFound=await readFile(join(root,'dist/404.html'),'utf8');
const cf=await readFile(join(root,'cloudflare.config.ts'),'utf8');
assert.equal(html,source,'The generated homepage must match portfolio.html byte-for-byte');
assert.match(cf,/notFoundHandling:\s*["']404-page["']/);
assert.match(notFound,/<canvas[^>]*id="game"/);
assert.match(notFound,/id="start"/);
assert.match(notFound,/href="\/"(?=[\s>])/);
const demos={
  devcollective:'https://devcollective-app.onrender.com/',
  flowstate:'https://flowstate-0fkr.onrender.com/',
  c2pa:'https://c2pa-media-sanitizer.onrender.com/',
  studycircle:'https://studycircle-web.onrender.com/'
};
for(const [project,url] of Object.entries(demos)){
 const article=html.match(new RegExp('<article\\b[^>]*data-project="'+project+'"[\\s\\S]*?<\\/article>'))?.[0];
 assert.ok(article,'Missing project '+project);
 assert.ok(article.includes('href="'+url+'"'),'Missing live demo for '+project);
 assert.ok(article.includes('target="_blank" rel="noopener noreferrer"'),'Missing safe external link for '+project);
}
assert.match(html,/id="recruiter-open"/);
assert.match(html,/Challenge/);
assert.match(html,/Engineering trade-off/);
assert.match(html,/no unverified numbers are presented/);
assert.match(html,/location\.href='\/404\.html'/);
for(const name of ['index.html','portfolio.html','404.html','resume.html','architecture.js','github-activity.js','mochi.js','devcollective-architecture.pdf'])assert.ok((await stat(join(root,'dist',name))).size>0,'Missing built asset '+name);
let count=0;
for(const match of html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)){
  if(/\bsrc\s*=/.test(match[1])||!match[2].trim())continue;
  assert.ok(!/\btype\s*=\s*["']module["']/.test(match[1]),'Unsupported inline module script');
  new vm.Script(match[2],{filename:'portfolio.html inline script #'+(++count)});
}
new vm.Script(notFound.match(/<script>([\s\S]*?)<\/script>/)?.[1]||'',{filename:'404.html'});
console.log('Verified 4 demos, generated 404 assets, source fidelity, basic accessibility hooks and '+count+' inline scripts.');
