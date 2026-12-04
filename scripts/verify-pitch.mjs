import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'artifacts/pitch'),dir=path.join(out,'scenes');
const ff='C:/Users/USER/Documents/Fertilization-Brand-Video/tools/ffmpeg/ffmpeg-9.0.2-essentials_build/bin/ffmpeg.exe';
function run(args,cwd=out){const p=spawnSync(ff,['-hide_banner','-nostdin','-y',...args],{cwd,encoding:'utf8'});if(p.status!==0)throw Error(p.stderr.slice(-3500));}
const timeline=JSON.parse(fs.readFileSync(path.join(out,'timeline.json')));
if(process.argv.includes('--caption-finish')){
 const stamp=t=>{const c=Math.round(t*100);return `${Math.floor(c/360000)}:${String(Math.floor(c/6000)%60).padStart(2,'0')}:${String(Math.floor(c/100)%60).padStart(2,'0')}.${String(c%100).padStart(2,'0')}`;};
 const seconds=s=>{const [h,m,sec]=s.split(':').map(Number);return h*3600+m*60+sec;};
 const first=fs.readFileSync(path.join(dir,'00.ass'),'utf8');const header=first.slice(0,first.indexOf('Dialogue:'));
 const lines=[];
 for(const scene of timeline.scenes){
  const ass=fs.readFileSync(path.join(dir,`${String(scene.scene).padStart(2,'0')}.ass`),'utf8');
  for(const line of ass.split('\n').filter(l=>l.startsWith('Dialogue:')&&(l.includes('\\pos(110,928)')||l.includes('\\pos(550,786)')))){
    const parts=line.split(',');parts[0]='Dialogue: 10';parts[1]=stamp(seconds(parts[1])+scene.start);parts[2]=stamp(seconds(parts[2])+scene.start);lines.push(parts.join(','));
  }
 }
 fs.writeFileSync(path.join(out,'final-captions.ass'),header+lines.join('\n'));
 run(['-i','TapeGuard-Pitch-REVIEW.mp4','-vf','ass=final-captions.ass','-c:v','libx264','-preset','ultrafast','-threads','2','-crf','12','-pix_fmt','yuv420p','-c:a','copy','-movflags','+faststart','TapeGuard-Pitch-REVIEW-finished.mp4']);
 console.log('Finished caption and status contrast pass.');process.exit(0);
}
if(process.argv.includes('--preview')){
 for(const id of ['00','01','06','08']){
  const args=JSON.parse(fs.readFileSync(path.join(dir,`${id}.args.json`)));
  const cut=args.indexOf('-map');const graphIndex=args.indexOf('-filter_complex')+1;
  args[graphIndex]=args[graphIndex].split(';[1:a]')[0];
  run([...args.slice(0,cut),'-ss','4','-map','[base]','-frames:v','1','-threads','1',`../preview-${id}.png`],dir);
 }
 console.log('Rendered four design previews.');process.exit(0);
}
const video=path.join(out,'TapeGuard-Pitch-REVIEW.mp4');
const p=spawnSync(ff.replace('ffmpeg.exe','ffprobe.exe'),['-v','error','-show_format','-show_streams','-of','json',video],{encoding:'utf8'});
if(p.status!==0)throw Error(p.stderr);
const info=JSON.parse(p.stdout);const stream=info.streams.find(s=>s.codec_type==='video');
if(stream.width!==1920||stream.height!==1080||Number(info.format.duration)>180)throw Error('Submission format gate failed');
run(['-i',video,'-vf','fps=3,scale=320:180,tile=8x8','-threads','1','contact-sheet-%02d.png']);
run(['-i',video,'-vf','fps=1/2,scale=320:180,tile=8x8','-frames:v','1','-threads','1','whole-film-overview.png']);
for(const i of [0,1,3,4,5,6,8,9,11]) {
 const scene=timeline.scenes[i];run(['-ss',String(scene.start+Math.min(4,scene.duration/2)),'-i',video,'-frames:v','1','-threads','1',`review-frame-${String(i).padStart(2,'0')}.png`]);
}
run(['-i',video,'-v','error','-f','null','-']);
fs.writeFileSync(path.join(out,'verification.json'),JSON.stringify({file:video,duration:Number(info.format.duration),width:stream.width,height:stream.height,fps:stream.avg_frame_rate,codec:stream.codec_name,bytes:Number(info.format.size),decodesWithoutErrors:true,underThreeMinutes:true,voice:timeline.voice,privateBrowserTabsCropped:true,rawCaptureResolution:'1366x721',inVideoCaptureResolution:'1366x633, browser chrome removed; no upscaling',submitted:false,ownReleasePublished:false,reviewScope:'Captioned animated review film with original product still captures and genuine receipt diagrams; not continuous screen recording.',visualReview:'Inspect generated frames before delivery'},null,2));
console.log(JSON.stringify({duration:info.format.duration,dimensions:`${stream.width}x${stream.height}`,bytes:info.format.size,decodes:true}));
