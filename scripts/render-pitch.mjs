import fs from 'node:fs';
import path from 'node:path';
import {spawnSync,spawn} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'artifacts/pitch');
const ff='C:/Users/USER/Documents/Fertilization-Brand-Video/tools/ffmpeg/ffmpeg-9.0.2-essentials_build/bin/ffmpeg.exe';
const fp=ff.replace('ffmpeg.exe','ffprobe.exe');
fs.mkdirSync(path.join(out,'scenes'),{recursive:true});
const scenes=[
 {title:'Same button.\nDifferent code.',tag:'THE INTERFACE CAN LIE',type:'hook',say:'The button says, remove permission. But what if the code behind it asks for unlimited access instead? Same button. Different code.'},
 {title:'Meet\nTapeGuard.',tag:'PERMISSION, MADE VISIBLE',image:'home',say:'TapeGuard helps you understand a token permission, and check the application code you are trusting. On X Layer, without connecting a wallet.'},
 {title:'Read the\npermission.',tag:'REAL PUBLIC-CONTRACT READ',type:'rpc',say:'Here is a real public-contract check, recorded on December third. Two RPC operators agreed on the block and allowance. The allowance is zero. This checks one token and one spender.'},
 {title:'Make the\nrisk clear.',tag:'FICTIONAL EXAMPLE / NO CHAIN READ',image:'fictional-example',say:'For this clearly labeled fictional example, unlimited permission means an app may spend current and future USDT, subject to the token rules. It is exposure, not proof of a scam.'},
 {title:'Change the\naction.',tag:'CONTROLLED TAMPERING TEST',image:'source-comparison',say:'Now the attack demonstration. We change a copy of the actual application source. The original removes permission. The altered copy requests unlimited approval for a different address.'},
 {title:'Original\nbytes match.',tag:'ACTUAL VERIFICATION RESULT',image:'hash-trace',type:'pass',say:'The original file matches the expected hash. It passes. The local reference identifies the expected bytes.'},
 {title:'Altered copy.\nBlocked.',tag:'ACTUAL VERIFICATION RESULT',image:'tamper-result',type:'blocked',say:'The altered file has a different hash. It is blocked. Neither candidate is executed. No wallet is connected. No funds are moved.'},
 {title:'Integrity.\nWith limits.',tag:'TRUST THE REFERENCE INDEPENDENTLY',type:'limits',say:'Matching bytes prove integrity against a reference. They do not prove safe code. A fake website can fake its own badge, so the verifier and reference need independent trust.'},
 {title:'Built with\nTapeKit.',tag:'GENUINE TAPEOUT FILE READ / X LAYER',type:'tape',say:'The official TapeKit kernel retrieves a file from TapeOut on X Layer and verifies its hash. This recorded read uses a third-party container. It is not an official TapeGuard release.'},
 {title:'Release\nanchor next.',tag:'CURRENT PROTOTYPE STATUS',type:'pending',say:'Our own release anchor is still pending. The verifier requires a pinned publisher, container and release hash. It stays unavailable until those are configured.'},
 {title:'For users.\nFor builders.',tag:'AUDIENCE + BUSINESS HYPOTHESIS',type:'business',say:'We are starting with X Layer users and application teams. Individual checks would stay free. Paid integrations and support are a business model we still need to validate.'},
 {title:'Permission,\nexplained.\nCode, checked.',tag:'THE DECISION STAYS YOURS',image:'checker',type:'close',say:'Permission, explained. Code, checked. The decision stays yours. TapeGuard.'}
];
fs.writeFileSync(path.join(out,'scenes.json'),JSON.stringify(scenes,null,2));
if(process.argv.includes('--prepare')) { console.log('Prepared 12 narrated scenes.');process.exit(0); }
const W=1920,H=1080,green='A9FF61',white='F0F5E9',gray='9AAE9C',orange='A5BAF7';
const bgr=h=>h.match(/../g).reverse().join('');
const col=h=>`&H${bgr(h)}&`;
const esc=s=>s.replaceAll('\\','\\N').replaceAll('{','(').replaceAll('}',')').replaceAll('\n','\\N');
const stamp=t=>{const c=Math.round(t*100);return `${Math.floor(c/360000)}:${String(Math.floor(c/6000)%60).padStart(2,'0')}:${String(Math.floor(c/100)%60).padStart(2,'0')}.${String(c%100).padStart(2,'0')}`;};
const words=s=>s.match(/[^.!?]+[.!?]+|[^.!?]+$/g).map(s=>s.trim());
function probe(file){const p=spawnSync(fp,['-v','error','-show_entries','format=duration','-of','csv=p=0',file],{encoding:'utf8'});if(p.status!==0)throw Error(p.stderr);return +p.stdout.trim();}
let timeline=0;const manifest=[];
for(let i=0;i<scenes.length;i++){
 const s=scenes[i],id=String(i).padStart(2,'0'),dir=path.join(out,'scenes');
 const wav=path.join(out,`voice-${id}.wav`);const hasVoice=fs.existsSync(wav)&&fs.statSync(wav).size>1024;const voiceDuration=hasVoice?probe(wav):s.say.split(/\s+/).length/2.55;const duration=Math.ceil((voiceDuration+1.3)*30)/30;
 const ev=[];
 const add=(start,end,txt,layer=3)=>ev.push(`Dialogue: ${layer},${stamp(start)},${stamp(end)},Default,,0,0,0,,${txt}`);
 const text=(txt,x,y,size=36,color=white,start=0,end=duration,bold=0,anim=true)=>add(start,end,`{\\an7\\pos(${x},${y})\\fs${size}\\b${bold}\\1c${col(color)}${anim?'\\fad(220,120)':''}}${esc(txt)}`,6);
 const box=(x,y,w,h,color,start=0,end=duration,layer=1,alpha='00')=>add(start,end,`{\\an7\\pos(0,0)\\p1\\bord0\\shad0\\1c${col(color)}\\1a&H${alpha}&}m ${x} ${y} l ${x+w} ${y} ${x+w} ${y+h} ${x} ${y+h}`,layer);
 // Fine grid, restrained diagonal motif and moving signal dots establish one visual system.
 for(let x=80;x<1920;x+=160)box(x,0,1,1080,'19251B',0,duration,0,'80');
 for(let y=140;y<1080;y+=160)box(0,y,1920,1,'19251B',0,duration,0,'80');
 for(let k=0;k<24;k++) {const x=450+(k*137)%1410,y=120+(k*71)%760;add(0,duration,`{\\an7\\move(${x},${y},${x+32},${y-48})\\p1\\bord0\\1c${col(green)}\\1a&H${k%3?'CC':'90'}&}m 0 0 l 2 0 2 2 0 2`,0);}
 text('TAPEGUARD',80,54,29,white,0,duration,1,false);box(80,105,1760,1,'344635');
 text('X LAYER / TAPEOUT',1415,58,20,gray,0,duration,0,false);text(`${id} / 11`,1740,58,20,gray,0,duration,0,false);
 text(s.tag,80,150,18,green,0,duration,1);text(s.title,80,210,59,white,0,duration,0);
 text('WORKING PROTOTYPE\nCAPTIONED REVIEW\n03 DEC 2026',80,770,18,gray,0,duration);
 if(s.image){
   text('ACTUAL PRODUCT CAPTURE',500,150,18,gray,0,duration);
   box(486,204,1370,2,'3B513A');box(486,839,1370,2,'3B513A');box(486,204,2,637,'3B513A');box(1854,204,2,637,'3B513A');
 }
 if(s.type==='hook'){
   for(const [n,x] of [[0,520],[1,1200]]){
    box(x,240,600,400,'101A13');text(n?'ALTERED TEST COPY':'EXPECTED ACTION',x+35,277,20,n?'E8B9A0':gray,.3,duration,1);
    box(x+35,355,530,90,'B8F487');text('Remove permission',x+110,378,32,'101A13',.5,duration,1);
    text(n?'approve(otherAddress, MAX)':'approve(spender, 0)',x+35,500,26,n?'E8B9A0':green,3,duration,0);
   }
   text('A controlled demonstration. No transaction is sent.',520,700,28,gray,4,duration);
 }
 if(s.type==='rpc'){
   box(500,220,1340,610,'101A13');text('RECORDED RPC RESULT',540,260,23,gray);
   text('0',535,315,180,green,1,duration);text('spending allowance',760,400,43,white,1,duration);
   text('X Layer / chain 196',540,555,30,white);text('BLOCK 77,525,185',540,615,28,gray);
   text('rpc.xlayer.tech  +  xlayer.drpc.org',540,680,29,green,2,duration);
   text('Public-contract example / 2026-12-03 10:36 UTC',540,755,23,gray);
 }
 if(s.type==='pass'||s.type==='blocked'){
   const yes=s.type==='pass';box(520,775,1280,70,yes?'173B18':'42241C',.7,duration,5);
   text(yes?'PASS / expected source bytes':'BLOCKED / changed source bytes',550,786,37,yes?green:'FFC4A7',.7,duration,1);
 }
 if(s.type==='limits'){
   for(const [k,a,b] of [[0,'MATCHING HASH','Same bytes as a trusted reference'],[1,'INDEPENDENT TRUST','Publisher, container and release hash'],[2,'CODE SAFETY','Needs its own review']]){
    const y=235+k*195;box(510,y,1320,155,'101A13');text(a,550,y+22,22,green,k*.5,duration,1);text(b,550,y+66,41,white,k*.5,duration);
   }
 }
 if(s.type==='tape'){
   box(500,220,1340,610,'101A13');text('OFFICIAL TAPEKIT KERNEL',540,260,25,green);
   text('TapeOut  >  X Layer  >  Verified file',540,330,46,white,1,duration);
   text('1.2.344.tape / index.html',540,440,38,white,2,duration);
   text('346 bytes / SHA-256 matches onchain declaration',540,515,29,green,3,duration);
   text('758d3e839a784cdb...5fd4adf7f6d516f',540,585,26,gray,3,duration);
   text('THIRD-PARTY CONTAINER',540,690,31,'FFC4A7',4,duration,1);
   text('Recorded 03 Dec 2026 / not our release anchor',540,755,24,gray,4,duration);
 }
 if(s.type==='pending'){
   box(500,220,1340,610,'101A13');text('OWN RELEASE / PENDING',540,270,46,'FFC4A7');
   for(const [k,t] of ['Expected publisher','Expected container','Pinned release hash'].entries()) {text(`0${k+1}`,540,395+k*95,26,green,k*.5,duration);text(t,620,385+k*95,38,white,k*.5,duration);}
   text('Verification stays unavailable until configured.',540,745,30,gray,2,duration);
 }
 if(s.type==='business'){
   for(const [k,t,d] of [[0,'X Layer users','Understand a token permission'],[1,'Application teams','Verify expected application files'],[2,'Proposed model','Free checks / paid integrations + support']]){
    const y=230+k*192;box(500,y,1340,160,'101A13');text(t,540,y+20,36,green,k*.4,duration);text(d,540,y+80,33,white,k*.4,duration);
   }
   text('Business hypothesis / not validated revenue',540,824,21,gray,1,duration);
 }
 // Burned-in sentence captions are synchronized to each local narration segment.
 const phrases=words(s.say),units=phrases.reduce((n,p)=>n+p.length,0);let cursor=.45;
 for(const p of phrases){const len=(voiceDuration/units)*p.length;const chunk=p.length>100?p.replace(/(.{45,75})\s/,'$1\n'):p;box(80,910,1760,122,'09100C',cursor,Math.min(duration,cursor+len),4,'10');text(chunk,110,928,32,white,cursor,Math.min(duration,cursor+len),0,false);cursor+=len;}
 box(80,1050,1760,3,'263628',0,duration,8);add(0,duration,`{\\an7\\pos(80,1050)\\p1\\bord0\\1c${col(green)}\\fscx0\\t(0,${Math.round(duration*1000)},\\fscx100)}m 0 0 l 1760 0 1760 3 0 3`,9);
 const ass=`[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\nWrapStyle: 2\nScaledBorderAndShadow: yes\n\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding\nStyle: Default,Arial,36,&H00E9F5F0,&H00E9F5F0,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,0,0,7,0,0,0,1\n\n[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n${ev.join('\n')}\n`;
 fs.writeFileSync(path.join(dir,`${id}.ass`),ass);
 const input=['-f','lavfi','-i',`color=c=0x070d09:s=${W}x${H}:r=30:d=${duration}`,...(hasVoice?['-i',wav]:['-f','lavfi','-i','anullsrc=r=48000:cl=stereo'])];
 let graph=`[0:v]ass=${id}.ass[base]`;let v='[base]';
 if(s.image){input.push('-loop','1','-framerate','30','-i',path.join(out,'captures',`${s.image}.png`));
  // Native 1366px source is cropped only, never enlarged. Browser tabs/private context excluded.
  graph=`[2:v]crop=1366:633:0:88,format=rgba[shot];[0:v][shot]overlay=488:206:shortest=1[withshot];[withshot]ass=${id}.ass[base]`;
 }
 // Delay voice for an opening visual breath, normalize to a consistent clear review level.
 graph+=';[1:a]adelay=450|450,apad,loudnorm=I=-16:TP=-1.5:LRA=7[a]';
 const args=['-hide_banner','-nostdin','-y',...input,'-filter_complex',graph,'-map',v,'-map','[a]','-t',String(duration),'-c:v','libx264','-preset','fast','-crf','12','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-ar','48000','-movflags','+faststart',`${id}.mp4`];
 fs.writeFileSync(path.join(dir,`${id}.args.json`),JSON.stringify(args));
 manifest.push({scene:i,title:s.title.replaceAll('\n',' '),start:timeline,end:timeline+duration,duration,captionText:s.say,hasVoice,readingSeconds:voiceDuration,image:s.image||null});timeline+=duration;
}
fs.writeFileSync(path.join(out,'timeline.json'),JSON.stringify({format:'1920x1080 / 30 fps',duration:timeline,voice:manifest.some(s=>s.hasVoice)?'Local review narration':'None: captioned review cut. Local synthesis returned access denied; no account chosen for external synthesis.',capture:'Original screenshots from working local TapeGuard; captions and evidence diagrams edited over native-resolution captures',ownReleasePublished:false,scenes:manifest},null,2));
if(process.argv.includes('--plan')) {console.log(JSON.stringify({duration:timeline,scenes:manifest.length}));process.exit(0);}
async function render(i){const id=String(i).padStart(2,'0');const dir=path.join(out,'scenes');const args=JSON.parse(fs.readFileSync(path.join(dir,`${id}.args.json`)));const log=fs.openSync(path.join(dir,`${id}.log`),'w');await new Promise((resolve,reject)=>{const p=spawn(ff,args,{cwd:dir,stdio:['ignore','ignore',log],windowsHide:true});p.on('exit',code=>code===0?resolve():reject(Error(`Scene ${i} failed: ${code}`)));p.on('error',reject);});fs.closeSync(log);console.log(`Rendered scene ${i+1}/${scenes.length}`);}
for(let i=0;i<scenes.length;i+=2)await Promise.all([render(i),i+1<scenes.length?render(i+1):Promise.resolve()]);
fs.writeFileSync(path.join(out,'scenes','concat.txt'),scenes.map((_,i)=>`file '${String(i).padStart(2,'0')}.mp4'`).join('\n'));
const joined=spawnSync(ff,['-hide_banner','-nostdin','-y','-f','concat','-safe','0','-i','concat.txt','-c','copy','-movflags','+faststart',path.join(out,'TapeGuard-Pitch-REVIEW.mp4')],{cwd:path.join(out,'scenes'),encoding:'utf8'});
if(joined.status!==0)throw Error(joined.stderr);
console.log(`Finished ${timeline.toFixed(2)} seconds: ${out}/TapeGuard-Pitch-REVIEW.mp4`);
