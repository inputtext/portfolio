// The only maintained portfolio page is portfolio.html; index.html is generated.
import { cp, mkdir, rm, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const root=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const output=join(root,'dist');
const assets=['portfolio.html','404.html','resume.html','architecture.js','github-activity.js','mochi.js','devcollective-architecture.pdf'];
await rm(output,{recursive:true,force:true});
await mkdir(output,{recursive:true});
for(const name of assets)await cp(join(root,name),join(output,name));
const portfolio=await readFile(join(root,'portfolio.html'));
await writeFile(join(output,'index.html'),portfolio);
console.log('Built dist/: index.html from portfolio.html, 404.html, and '+(assets.length-1)+' supporting assets.');
