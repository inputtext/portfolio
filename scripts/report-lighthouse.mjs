import { readFile, appendFile } from 'node:fs/promises';
const files=[['Mobile','lighthouse-mobile.json'],['Desktop','lighthouse-desktop.json']];
const rows=[];
const score=(value)=>value==null?'n/a':String(Math.round(value*100));
for(const [label,file] of files){
 try{
  const report=JSON.parse(await readFile(file,'utf8'));
  const c=report.categories||{},a=report.audits||{};
  const ms=(key)=>a[key]?.displayValue||'n/a';
  rows.push({label,performance:score(c.performance?.score),accessibility:score(c.accessibility?.score),practices:score(c['best-practices']?.score),seo:score(c.seo?.score),lcp:ms('largest-contentful-paint'),cls:ms('cumulative-layout-shift'),tbt:ms('total-blocking-time')});
 }catch(error){console.warn(label+' audit unavailable: '+error.message);}
}
const table=['### Lighthouse results (local built site; not production)','| View | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |','|---|---:|---:|---:|---:|---:|---:|---:|',...rows.map(r=>'| '+[r.label,r.performance,r.accessibility,r.practices,r.seo,r.lcp,r.cls,r.tbt].join(' | ')+' |')].join('\n')+'\n';
console.log(table);
if(process.env.GITHUB_STEP_SUMMARY)await appendFile(process.env.GITHUB_STEP_SUMMARY,table);
if(!rows.length)process.exitCode=1;
