import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {join,resolve} from 'node:path';
import {createHash} from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {address} from '../dist/core.js';
import {parseRelease} from '../dist/release-verifier.js';
import {XLAYER_MAINNET} from '../dist/vendor/tapekit/config.js';
import {keccakHex} from '../dist/vendor/tapekit/keccak.js';
import {encodeCall} from '../dist/vendor/tapekit/abi.js';
const root=fileURLToPath(new URL('../',import.meta.url)),dist=join(root,'dist'),out=join(root,'artifacts','tapeout-upload');
const args=process.argv.slice(2),allowed=new Set(['--name','--container','--publisher']);const options={};
for(let i=0;i<args.length;i+=2){if(!allowed.has(args[i])||!args[i+1])throw Error('Use --name ID.2.PROCESSOR.tape --container 0x... --publisher 0x...');options[args[i].slice(2)]=args[i+1];}
if(Object.keys(options).length&&Object.keys(options).length!==3)throw Error('Supply name, container and publisher together.');
if(options.name&&!/^\d+\.2\.\d+\.tape$/.test(options.name))throw Error('Use an X Layer .tape name.');
if(options.container)options.container=address(options.container);if(options.publisher)options.publisher=address(options.publisher);
await mkdir(out,{recursive:true});
const localManifest=JSON.parse(await readFile(join(dist,'release.json'),'utf8'));
const excluded=new Set(['release-trust.json','challenge-reference.json','demo-original.html']);
const files=[];
for(const file of localManifest.files){if(excluded.has(file.path))continue;const bytes=await readFile(join(dist,file.path));const sha256=createHash('sha256').update(bytes).digest('hex');if(sha256!==file.sha256)throw Error('Rebuild the release manifest before packaging: '+file.path);files.push({path:file.path,byteLength:bytes.length,sha256});}
const manifest={schemaVersion:1,product:'TapeGuard',chainId:196,version:'0.2.0',files};
const bytes=Buffer.from(JSON.stringify(manifest));parseRelease(bytes);
const manifestSha256=createHash('sha256').update(bytes).digest('hex');
const app=await readFile(join(dist,'app.js'));
const index=Buffer.from('<!doctype html><meta charset="utf-8"><title>TapeGuard release anchor</title><h1>TapeGuard release anchor</h1><p>This container stores the release manifest and original application source. It is a source-integrity anchor, not the complete running interface or a code audit.</p><p>Release SHA-256: <code>'+manifestSha256+'</code></p><p><a href="./tapeguard-release.json">Release manifest</a> | <a href="./app.js">Application source (text/code)</a></p><p>Compare this container, publisher and release hash using an independently trusted verifier.</p>');
const payloads=[{path:'tapeguard-release.json',type:'application/json',bytes},{path:'app.js',type:'text/javascript; charset=utf-8',bytes:app},{path:'index.html',type:'text/html; charset=utf-8',bytes:index}];
const uploads=[];for(const payload of payloads){if(payload.bytes.length>24000)throw Error('Upload exceeds one chunk; implement reviewed appendChunk preparation before publishing.');await writeFile(join(out,payload.path),payload.bytes);uploads.push({path:payload.path,contentType:payload.type,byteLength:payload.bytes.length,sha256:createHash('sha256').update(payload.bytes).digest('hex')});}
const plan={status:options.container?'unsigned-requests-only':'awaiting-container',chainId:196,name:options.name||null,container:options.container||null,publisher:options.publisher||null,registry:XLAYER_MAINNET.registries[0],manifestSha256,filesAnchored:files.length,uploads,transactionCount:payloads.length,activationFee:'Unknown: read current DomainBinding.monthlyFee and container activation before paying.',networkGasEstimate:null,submitted:false,notice:'No wallet access or transaction sending. These writes replace same-named container files. Verify chain, ownership, activation, implementation and existing paths before signing.'};
if(options.container){const selector=keccakHex('putFile(address,string,string,bytes32,bytes)').slice(0,10);plan.requests=payloads.map((payload,i)=>({from:options.publisher,to:plan.registry,chainId:'0xc4',value:'0x0',data:encodeCall(selector,['address','string','string','bytes32','bytes'],[options.container,payload.path,payload.type,'0x'+uploads[i].sha256,'0x'+payload.bytes.toString('hex')])}));}
await writeFile(join(out,'publication-plan.json'),JSON.stringify(plan,null,2));
await writeFile(join(out,'release-trust.pending.json'),JSON.stringify({schemaVersion:1,status:'unpublished',chainId:196,name:plan.name,container:plan.container,publisher:plan.publisher,manifestPath:'tapeguard-release.json',manifestSha256,notice:'Set status to published only after actual publication and independent readback. Never infer publication from this prepared package.'},null,2));
console.log(JSON.stringify({status:plan.status,output:resolve(out),filesAnchored:files.length,totalUploadBytes:uploads.reduce((sum,file)=>sum+file.byteLength,0),transactionCount:plan.transactionCount,manifestSha256,submitted:false},null,2));
