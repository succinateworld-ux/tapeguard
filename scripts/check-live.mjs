import {writeFile,mkdir} from 'node:fs/promises';
import {checkPermission} from '../dist/rpc.js';
import {readTapeFile} from '../dist/tape.js';
const checkedAt=new Date().toISOString();
// Public contracts, not a user wallet or a claim of independent adoption.
const input={owner:'0x779Ded0c9e1022225f8E0630b35a9b54bE713736',token:'0x779Ded0c9e1022225f8E0630b35a9b54bE713736',spender:'0xd6efb7adcc9c83dc4924ad56f6a8e4e969b9adb6'};
const report={checkedAt,context:'Read-only public-contract example, not a user wallet',permission:null,tape:null};
try{report.permission={accepted:true,result:await checkPermission(input)};}catch(error){report.permission={accepted:false,error:error.message};}
try{const {bytes,...receipt}=await readTapeFile('1.2.344.tape','index.html');report.tape={accepted:true,receipt};}catch(error){report.tape={accepted:false,error:error.message};}
await mkdir(new URL('../artifacts/evidence/',import.meta.url),{recursive:true});
const text=JSON.stringify(report,(_,value)=>typeof value==='bigint'?value.toString():value,2);
await writeFile(new URL('../artifacts/evidence/current-live-check.json',import.meta.url),text);
console.log(text);
