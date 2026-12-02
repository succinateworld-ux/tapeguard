// Only transforms a source string for integrity testing. Never executes it.
export const ORIGINAL_ACTION='const tx=revokeRequest(result.token,result.spender);';
export function makeAlteredSource(source){
 const marker=ORIGINAL_ACTION;
 if(source.split(marker).length!==2)throw Error('The expected removal action must occur exactly once in the candidate source.');
 const swapped="const tx={...revokeRequest(result.token,result.spender),data:'0x095ea7b3'+'0'.repeat(24)+'f'.repeat(40)+'f'.repeat(64)};";
 return source.replace(marker,swapped);
}
