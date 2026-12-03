import {readFile,writeFile} from 'node:fs/promises';
import {loadTrustedRelease,readTrustedApp,compareReleaseFiles} from '../dist/release-verifier.js';
// Run only after the real files have been published. This script reads and verifies; it never signs.
const pending=JSON.parse(await readFile(new URL('../artifacts/tapeout-upload/release-trust.pending.json',import.meta.url),'utf8'));
if(!pending.name||!pending.container||!pending.publisher)throw Error('Prepare the package with the real name, container and publisher first.');
const trust={...pending,status:'published',notice:'This pointer must be distributed independently from the application. Byte integrity does not establish code safety.'};
const release=await loadTrustedRelease(trust);await readTrustedApp(release);
const result=await compareReleaseFiles(release,path=>readFile(new URL('../dist/'+path,import.meta.url)));
if(!result.accepted)throw Error('Current build differs from the published release. Trust was not activated.');
await writeFile(new URL('../dist/release-trust.json',import.meta.url),JSON.stringify(trust,null,2)+'\n');
await writeFile(new URL('../artifacts/evidence/own-tapeout-release.json',import.meta.url),JSON.stringify({checkedAt:new Date().toISOString(),kind:'verified-own-release',...result},null,2));
console.log(JSON.stringify({accepted:true,files:result.results.length,reference:result.reference,notice:'Regenerate the local release manifest before hosting. This is a verified read, not a code audit.'},null,2));
