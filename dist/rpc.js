import {address,uint,allowanceCall,balanceCall,decodeSymbol,CHAIN} from './core.js';
// TapeKit's operator map identifies OKX and dRPC as separate operators.
export const NODES=['https://rpc.xlayer.tech','https://xlayer.drpc.org'];
async function rpc(url,method,params,signal){const response=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({jsonrpc:'2.0',id:1,method,params}),signal:signal?AbortSignal.any([signal,AbortSignal.timeout(15000)]):AbortSignal.timeout(15000)});if(!response.ok)throw Error('X Layer node is unavailable.');const data=await response.json();if(data.error||data.result===undefined)throw Error('The node could not answer this check.');return data.result;}
export async function checkPermission(input,signal){
 const owner=address(input.owner),token=address(input.token),spender=address(input.spender);
 const heads=await Promise.all(NODES.map(async url=>{const [chain,head]=await Promise.all([rpc(url,'eth_chainId',[],signal),rpc(url,'eth_blockNumber',[],signal)]);if(BigInt(chain)!==BigInt(CHAIN))throw Error('A node returned the wrong network.');return BigInt(head);}));
 const lower=heads.reduce((a,b)=>a<b?a:b);if(lower<2n||heads.some(n=>n-lower>120n))throw Error('X Layer nodes are too far apart. Try again later.');const block='0x'+(lower-2n).toString(16);
 const rows=await Promise.all(NODES.map(async url=>{
  const call=data=>rpc(url,'eth_call',[{to:token,data},block],signal);
  const [code,allowance,balance,precision,header]=await Promise.all([rpc(url,'eth_getCode',[token,block],signal),call(allowanceCall(owner,spender)),call(balanceCall(owner)),call('0x313ce567'),rpc(url,'eth_getBlockByNumber',[block,false],signal)]);
  if(code==='0x')throw Error('No token contract exists at this address on X Layer.');
  if(typeof code!=='string'||!/^0x(?:[0-9a-f]{2})+$/i.test(code))throw Error('The node returned invalid contract bytecode.');
  const decimals=Number(uint(precision));if(decimals>36)throw Error('This token uses unsupported precision.');
  if(!header||!/^0x[0-9a-f]{64}$/i.test(header.hash))throw Error('Missing block evidence.');
  if(typeof header.number!=='string'||!/^0x[0-9a-f]+$/i.test(header.number)||BigInt(header.number)!==BigInt(block))throw Error('The node returned evidence for the wrong block.');
  const timestamp=Number(BigInt(header.timestamp));const now=Date.now()/1000;if(timestamp<now-300||timestamp>now+60)throw Error('The node returned stale or future block data. Check the device clock and retry; no permission verdict was accepted.');
  return {allowance:uint(allowance).toString(),balance:uint(balance).toString(),decimals,blockHash:header.hash.toLowerCase(),timestamp};
 }));
 if(JSON.stringify(rows[0])!==JSON.stringify(rows[1]))throw Error('The two RPC endpoints disagree. No spending result was accepted.');
 const symbol=decodeSymbol(await rpc(NODES[0],'eth_call',[{to:token,data:'0x95d89b41'},block],signal).catch(()=>''));
 return {owner,token,spender,...rows[0],symbol,allowance:BigInt(rows[0].allowance),balance:BigInt(rows[0].balance),block:Number(BigInt(block)),checkedAt:new Date().toISOString(),endpoints:NODES,coverage:'One ERC-20 token/spender pair. NFT permissions, Permit2, signatures, other spenders and compromised keys are not checked.'};
}
