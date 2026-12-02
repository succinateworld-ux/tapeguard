export const CHAIN=196;
export const MAX=(1n<<256n)-1n;
export function address(v){if(!/^0x[0-9a-fA-F]{40}$/.test(v)||/^0x0{40}$/i.test(v))throw Error('Enter a full, non-zero wallet or contract address.');return v.toLowerCase();}
export function uint(v){if(typeof v!=='string'||!/^0x[0-9a-f]{64}$/i.test(v))throw Error('The node returned an invalid token amount. No result was accepted.');return BigInt(v);}
export const word=v=>address(v).slice(2).padStart(64,'0');
export const allowanceCall=(owner,spender)=>'0xdd62ed3e'+word(owner)+word(spender);
export const balanceCall=owner=>'0x70a08231'+word(owner);
export function revokeRequest(token,spender){return {chainId:'0xc4',to:address(token),value:'0x0',data:'0x095ea7b3'+word(spender)+'0'.repeat(64)};}
export function formatAmount(n,d){if(!Number.isInteger(d)||d<0||d>36||typeof n!=='bigint'||n<0n)throw Error('Unsupported token amount or precision.');const s=n.toString().padStart(d+1,'0');if(!d)return s;const shown=(s.slice(0,-d)+'.'+s.slice(-d).slice(0,6)).replace(/\.?0+$/,'')||'0';return n>0n&&shown==='0'?'<0.000001':shown;}
export function explain({allowance,balance,symbol='these tokens',spenderType='unknown'}){
 const token=/^[A-Za-z0-9 ._-]{1,24}$/.test(symbol)?symbol:'these tokens';
 if(allowance===0n)return {level:'clear',title:'This address has no spending permission for this token.',detail:'Its current ERC-20 allowance is zero. This checks one token and one spender. Other permissions may still exist.'};
 if(allowance===MAX)return {level:'warning',title:`This address has unlimited permission to spend your ${token}.`,detail:`It may move your current and future ${token} without another approval, subject to the token’s rules. Unlimited permission is exposure—not proof of a scam.`};
 return {level:'attention',title:`This address has permission to spend some of your ${token}.`,detail:allowance>=balance&&balance>0n?'The allowance covers your entire current balance. It may also cover tokens you receive later, up to the remaining allowance.':'The maximum amount is shown below. Future tokens can also be spent, up to the remaining allowance.'};
}
export async function sha256(bytes){const b=typeof bytes==='string'?new TextEncoder().encode(bytes):bytes;return [...new Uint8Array(await crypto.subtle.digest('SHA-256',b))].map(x=>x.toString(16).padStart(2,'0')).join('');}
export async function verifyBytes(bytes,expected){if(!/^[a-f0-9]{64}$/.test(expected))throw Error('A trusted SHA-256 reference is required.');const actual=await sha256(bytes);return {accepted:actual===expected,expected,actual};}
export function decodeSymbol(hex){try{if(!/^0x[0-9a-f]*$/i.test(hex))return 'tokens';const raw=hex.slice(2);let bytes;if(raw.length===64)bytes=raw;else{if(raw.slice(0,64)!=='20'.padStart(64,'0'))return 'tokens';const len=Number(BigInt('0x'+raw.slice(64,128)));if(len<1||len>24||raw.length<128+len*2)return 'tokens';bytes=raw.slice(128,128+len*2);}const s=new TextDecoder().decode(Uint8Array.from(bytes.match(/../g)||[],v=>parseInt(v,16))).replace(/\0+$/,'');return /^[A-Za-z0-9 ._-]{1,24}$/.test(s)?s:'tokens';}catch{return 'tokens';}}
