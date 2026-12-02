import {readdir,readFile,writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {join,relative} from 'node:path';
const root=new URL('../dist/',import.meta.url);const hash=bytes=>createHash('sha256').update(bytes).digest('hex');
const files=[];
// fileURLToPath handles Windows and encoded spaces.
const {fileURLToPath}=await import('node:url');const base=fileURLToPath(root);files.length=0;
async function collect(path){for(const entry of await readdir(path,{withFileTypes:true})){const file=join(path,entry.name);if(entry.isDirectory())await collect(file);else if(!['release.json','challenge-reference.json'].includes(entry.name))files.push({path:relative(base,file).replaceAll('\\','/'),sha256:hash(await readFile(file))});}}
await collect(base);files.sort((a,b)=>a.path.localeCompare(b.path));
await writeFile(new URL('challenge-reference.json',root),JSON.stringify({kind:'local-build-reference',onchain:false,path:'app.js',sha256:hash(await readFile(new URL('app.js',root)))},null,2));
files.push({path:'challenge-reference.json',sha256:hash(await readFile(new URL('challenge-reference.json',root)))});
await writeFile(new URL('release.json',root),JSON.stringify({version:'0.1.0',kind:'local-build-manifest',onchainPublished:false,createdAt:new Date().toISOString(),files},null,2));
console.log(JSON.stringify({files:files.length,manifest:'dist/release.json',onchainPublished:false}));
