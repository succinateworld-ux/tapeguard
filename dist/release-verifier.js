import {address,sha256,verifyBytes} from './core.js';
import {readTapeFile} from './tape.js';
const digest=value=>typeof value==='string'&&/^[a-f0-9]{64}$/.test(value);
export const safeReleasePath=value=>typeof value==='string'&&value.length<=200&&/^[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]+)*(?:\/[A-Za-z0-9_.-]+)*$/.test(value)&&!value.split('/').some(part=>part==='.'||part==='..');
export function validateTrust(trust){
 if(trust?.status!=='published')throw Error('TapeGuard has no pinned onchain release yet. This is a local demonstration.');
 if(trust.schemaVersion!==1||trust.chainId!==196||!/^\d+\.2\.\d+\.tape$/.test(trust.name)||!safeReleasePath(trust.manifestPath)||!digest(trust.manifestSha256))throw Error('Invalid trusted release configuration.');
 return {...trust,container:address(trust.container),publisher:address(trust.publisher)};
}
export function parseRelease(bytes){
 if(!(bytes instanceof Uint8Array)||bytes.length>64000)throw Error('Unsupported release manifest size.');
 let data;try{data=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));}catch{throw Error('The release manifest is not valid UTF-8 JSON.');}
 if(data?.schemaVersion!==1||data.product!=='TapeGuard'||data.chainId!==196||typeof data.version!=='string'||data.version.length>80||!Array.isArray(data.files)||!data.files.length||data.files.length>1000)throw Error('Unexpected release manifest format.');
 const paths=new Set();
 for(const file of data.files){if(!safeReleasePath(file?.path)||!digest(file.sha256)||!Number.isSafeInteger(file.byteLength)||file.byteLength<1||file.byteLength>8400000||paths.has(file.path))throw Error('Invalid or duplicate release file.');paths.add(file.path);}
 if(!paths.has('app.js'))throw Error('The release does not anchor the application source.');
 return data;
}
function assertIdentity(file,trust){
 if(file?.chainId!==196||address(file.container)!==trust.container||address(file.publisher)!==trust.publisher)throw Error('The onchain file does not belong to the pinned network, container and publisher.');
 if(!(file.bytes instanceof Uint8Array))throw Error('Missing verified file bytes.');
}
export async function loadTrustedRelease(config,read=readTapeFile){
 const trust=validateTrust(config),file=await read(trust.name,trust.manifestPath);assertIdentity(file,trust);
 const actual=await sha256(file.bytes);if(actual!==trust.manifestSha256||file.sha256!==actual)throw Error('The onchain manifest differs from the independently pinned release.');
 const manifest=parseRelease(file.bytes);
 return {trust,manifest,reference:{kind:'pinned-tapeout-release',chainId:196,name:trust.name,container:trust.container,publisher:trust.publisher,manifestPath:trust.manifestPath,manifestSha256:actual,block:file.block,checkedAt:file.checkedAt}};
}
export async function readTrustedApp(release,read=readTapeFile){
 const file=await read(release.trust.name,'app.js');assertIdentity(file,release.trust);
 const entry=release.manifest.files.find(file=>file.path==='app.js');
 if(file.bytes.length!==entry.byteLength||(await sha256(file.bytes))!==entry.sha256)throw Error('The published app source differs from the pinned release.');
 return new TextDecoder('utf-8',{fatal:true}).decode(file.bytes);
}
export async function compareReleaseFiles(release,readBytes){
 const results=[];
 for(const entry of release.manifest.files){const bytes=await readBytes(entry.path);const result=await verifyBytes(bytes,entry.sha256);results.push({path:entry.path,...result,accepted:result.accepted&&bytes.length===entry.byteLength});}
 return {accepted:results.every(result=>result.accepted),reference:release.reference,results};
}
