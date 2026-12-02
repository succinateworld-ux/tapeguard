import {readFile,writeFile} from 'node:fs/promises';
const file=new URL('../dist/index.html',import.meta.url);
let html=await readFile(file,'utf8');
for(const [from,to] of [
 ['change the candidate file and verify its actual bytes','change the actual TapeGuard app source and verify its bytes'],
 ['Both examples are inert files: no wallet calls, signatures or transfers.','Both candidates are handled as text and never executed: no wallet calls, signatures or transfers.'],
 ['Original demo release','Original app source'],['Altered demo clone','Altered app clone'],
 ['Candidate HTML is never executed.','Candidate source is never executed.'],
 ['We prepare an allowance-removal request. Your wallet shows it for review before anything is sent.','We prepare transaction details for your review. This preview does not connect wallets or send transactions.']
])html=html.replaceAll(from,to);
if(!html.includes('id="download-tape"'))html=html.replace('<p class="small">A valid file from an unknown container','<button type="button" id="download-tape" disabled>Download onchain read receipt</button><p class="small">A valid file from an unknown container');
await writeFile(file,html);
