import {address,uint,allowanceCall,balanceCall,decodeSymbol,CHAIN} from './core.js';
// TapeKit's operator map identifies OKX and dRPC as separate operators.
export const NODES=['https://rpc.xlayer.tech','https://xlayer.drpc.org'];
async function rpc(url,method,params,signal){const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params}),signal:signal?AbortSignal.any([signal,AbortSignal.timeout(15000)]):AbortSignal.timeout(15000)});if(!response.ok)throw Error('X Layer node is unavailable.');const data=await response.json();if(data.error||data.result===undefined)throw Error('The node could not answer this check.');return data.result;}
export async function checkPermission(input,signal){
 const owner=address(input.owner),token=address(input.token),spender=address(input.spender);
 const heads=await Promise.all(NODES.map(async url=>{const [chain,head]=await Promise.all([rpc(url,'eth_chainId',[],signal),rpc(url,'eth_blockNumber',[],signal)]);if(BigInt(chain)!==BigInt(CHAIN))throw Error('A node returned the wrong network.');return BigInt(head);}));
 const lower=heads.reduce((a,b)=>a<b?a:b);if(lower<2n||lower>BigInt(Number.MAX_SAFE_INTEGER)||heads.some(n=>n-lower>120n))throw Error('X Layer nodes are too far apart or returned an unsupported height. Try again later.');
 let block,header,lookback;
 const timingError=(candidate,requestedBlock)=>{const now=Date.now()/1000;return Object.assign(Error('The node returned stale or future block data. Check the device clock and retry; no permission verdict was accepted.'),{diagnostics:{endpoints:NODES,requestedBlock,deviceTime:new Date(now*1000).toISOString(),blockTime:new Date(candidate.timestamp*1000).toISOString(),ageSeconds:Math.round(now-candidate.timestamp),maximumAgeSeconds:300,maximumFutureSeconds:60}});};
 // A sequencer clock can lead the device slightly. Keep the same freshness limits;
 // try only bounded, agreed older snapshots rather than accepting future-dated data.
 for(const offset of [2n,18n,50n]){
  if(lower<offset)break;block='0x'+(lower-offset).toString(16);
  const headers=await Promise.all(NODES.map(async url=>{const data=await rpc(url,'eth_getBlockByNumber',[block,false],signal);
   if(!data||!/^0x[0-9a-f]{64}$/i.test(data.hash))throw Error('Missing block evidence.');
   if(typeof data.number!=='string'||!/^0x[0-9a-f]+$/i.test(data.number)||BigInt(data.number)!==BigInt(block))throw Error('The node returned evidence for the wrong block.');
   if(typeof data.timestamp!=='string'||!/^0x[0-9a-f]+$/i.test(data.timestamp))throw Error('Invalid block timestamp.');const timestamp=Number(BigInt(data.timestamp));if(!Number.isSafeInteger(timestamp)||timestamp>8640000000000)throw Error('Invalid block timestamp.');
   return {blockHash:data.hash.toLowerCase(),timestamp};}));
  if(JSON.stringify(headers[0])!==JSON.stringify(headers[1]))throw Error('The two RPC endpoints disagree on the block. No spending result was accepted.');
  const candidate=headers[0],now=Date.now()/1000;
  if(candidate.timestamp<now-300)throw timingError(candidate,block);
  if(candidate.timestamp>now+60){if(offset===50n)throw timingError(candidate,block);continue;}
  header=candidate;lookback=Number(offset);break;
 }
 if(!header)throw Error('No recent agreed block was available.');
 const rows=await Promise.all(NODES.map(async url=>{
  const call=data=>rpc(url,'eth_call',[{to:token,data},block],signal);
  const [code,allowance,balance,precision]=await Promise.all([rpc(url,'eth_getCode',[token,block],signal),call(allowanceCall(owner,spender)),call(balanceCall(owner)),call('0x313ce567')]);
  if(code==='0x')throw Error('No token contract exists at this address on X Layer.');
  if(typeof code!=='string'||!/^0x(?:[0-9a-f]{2})+$/i.test(code))throw Error('The node returned invalid contract bytecode.');
  const decimals=Number(uint(precision));if(decimals>36)throw Error('This token uses unsupported precision.');
  return {allowance:uint(allowance).toString(),balance:uint(balance).toString(),decimals,...header};
 }));
 if(JSON.stringify(rows[0])!==JSON.stringify(rows[1]))throw Error('The two RPC endpoints disagree. No spending result was accepted.');
 const symbol=decodeSymbol(await rpc(NODES[0],'eth_call',[{to:token,data:'0x95d89b41'},block],signal).catch(()=>''));
 signal?.throwIfAborted();const ageSeconds=Math.round(Date.now()/1000-header.timestamp);if(ageSeconds>300||ageSeconds < -60)throw timingError(header,block);
 return {owner,token,spender,...rows[0],symbol,allowance:BigInt(rows[0].allowance),balance:BigInt(rows[0].balance),block:Number(BigInt(block)),snapshotLookbackBlocks:lookback,ageSeconds,checkedAt:new Date().toISOString(),endpoints:NODES,coverage:'One ERC-20 token/spender pair at the shown recent block. NFT permissions, Permit2, signatures, other spenders and compromised keys are not checked.'};
}
