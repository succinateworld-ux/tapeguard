import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
import {verifyBytes} from '../dist/core.js';
import {makeAlteredSource} from '../dist/demo.js';

const base=new URL('http://127.0.0.1:4318/');
async function get(path,type){const response=await fetch(new URL(path,base));assert.equal(response.status,200,`${path}: HTTP ${response.status}`);if(type)assert.ok(response.headers.get('content-type')?.includes(type),`${path}: incorrect content type`);return response;}
const html=await(await get('','text/html')).text();
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(match=>match[1]);
assert.equal(new Set(ids).size,ids.length,'Duplicate HTML IDs');
const required=['permission-form','owner','token','spender','cancel','check-button','result','sample','verify-original','verify-clone','original-state','clone-state','trace','payload-detail','challenge','download-proof','verify-release','release-state','tape-form','tape-name','tape-path','tape-result','download-tape','motion-toggle','motion-label','menu-toggle','main-nav','particle-field','verify-tape-release','trusted-release-state','download-release-proof'];
for(const id of required)assert.ok(ids.includes(id),`Missing application control: ${id}`);
for(const match of html.matchAll(/\bhref="#([^"]+)"/g))assert.ok(ids.includes(match[1]),`Broken section link: ${match[1]}`);
for(const match of html.matchAll(/\bfor="([^"]+)"/g))assert.ok(ids.includes(match[1]),`Broken label: ${match[1]}`);
for(const match of html.matchAll(/(?:src|href)="\.\/([^"]+)"/g))await get(match[1]);
const manifest=await(await get('release.json','application/json')).json();
for(const file of manifest.files){const bytes=new Uint8Array(await(await get(file.path)).arrayBuffer());const actual=createHash('sha256').update(bytes).digest('hex');assert.equal(actual,file.sha256,`Stale manifest: ${file.path}`);const disk=await readFile(new URL('../dist/'+file.path,import.meta.url));assert.deepEqual(Buffer.from(bytes),disk,`Served bytes differ from disk: ${file.path}`);}
const original=await(await get('app.js','text/javascript')).text();
const reference=await(await get('challenge-reference.json','application/json')).json();
const originalResult=await verifyBytes(original,reference.sha256),alteredResult=await verifyBytes(makeAlteredSource(original),reference.sha256);
assert.equal(originalResult.accepted,true,'Original source rejected');assert.equal(alteredResult.accepted,false,'Altered source accepted');
console.log(JSON.stringify({checkedAt:new Date().toISOString(),preview:base.href,requiredControls:required.length,uniqueIds:ids.length,manifestFiles:manifest.files.length,allServedFilesMatch:true,originalAccepted:originalResult.accepted,alteredBlocked:!alteredResult.accepted,appSha256:originalResult.actual,scope:'HTTP assets, HTML controls and byte integrity',notCovered:['browser rendering','live RPC','deployment']},null,2));
