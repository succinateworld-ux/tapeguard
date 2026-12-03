import {sha256} from './core.js';
export async function readTapeFile(name,path){
 if(!/^\d+\.2\.\d+(\.tape)?$/.test(name))throw Error('Use an X Layer TapeOut name, such as ID.2.PROCESSOR.tape.');
 if(!/^[A-Za-z0-9_./-]+$/.test(path)||path.split('/').some(p=>p==='..'||p==='.')||path.startsWith('/'))throw Error('Use a relative file path with no parent segments.');
 let createKernel;try{({createKernel}=await import('./vendor/tapekit/index.js'));}catch{throw Error('Official TapeKit source is not available in this build. No onchain verification was performed.');}
 const kernel=createKernel({locale:'en'});const result=await kernel.resolve(name);if(result.status!=='ok'||Number(result.chainId)!==196)throw Error('TapeKit did not accept this X Layer site: '+result.status);
 const site=await kernel.openSite(result);const file=await site.get(path);
 // TapeKit checks retrieved bytes against the onchain file hash. Reject unknown API shapes.
 const bytes=file?.verified===true&&file.bytes instanceof Uint8Array?file.bytes:null;
 if(!bytes)throw Error('Unsupported TapeKit file response. No content was accepted.');
 const hash=await sha256(bytes);if(String(file.declaredSha).toLowerCase().replace(/^0x/,'')!==hash)throw Error('The independently computed file hash differs from the onchain declaration.');
 return {name,path,bytes,sha256:hash,declaredSha256:file.declaredSha,byteLength:bytes.length,container:result.container,publisher:result.holder,block:result.block,chainId:result.chainId,source:'Official TapeKit kernel / X Layer',checkedAt:new Date().toISOString(),officialTapeGuardRelease:false};
}
