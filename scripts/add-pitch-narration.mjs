import fs from 'node:fs';
import path from 'node:path';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const out=path.join(root,'artifacts/pitch');
const ff='C:/Users/USER/Documents/Fertilization-Brand-Video/tools/ffmpeg/ffmpeg-9.0.2-essentials_build/bin/ffmpeg.exe';
const fp=ff.replace('ffmpeg.exe','ffprobe.exe');
const timeline=JSON.parse(fs.readFileSync(path.join(out,'timeline.json')));
const downloads='C:/Users/USER/Downloads';
fs.mkdirSync(path.join(out,'voiced-scenes'),{recursive:true});
const inputs=[];const graph=[],labels=[],segments=[];
function run(args){const p=spawnSync(ff,['-hide_banner','-nostdin','-y',...args],{cwd:out,encoding:'utf8',maxBuffer:4*1024*1024});fs.appendFileSync(path.join(out,'audio-render.log'),p.stderr);if(p.status!==0)throw Error(p.stderr.slice(-4000));return p.stderr;}
function probe(file){const p=spawnSync(fp,['-v','error','-show_entries','format=duration','-of','csv=p=0',file],{encoding:'utf8'});if(p.status!==0)throw Error(p.stderr);return +p.stdout.trim();}
function pcmEnergy(file){const buf=fs.readFileSync(file);let start=-1,len=0;for(let pos=12;pos+8<=buf.length;){const size=buf.readUInt32LE(pos+4);if(buf.toString('ascii',pos,pos+4)==='data'){start=pos+8;len=Math.min(size,buf.length-start);break;}pos+=8+size+(size%2);}if(start<0)throw Error('No PCM data');let energy=0,peak=0;for(let pos=start;pos+1<start+len;pos+=2){const value=buf.readInt16LE(pos)/32768;energy+=value*value;peak=Math.max(peak,Math.abs(value));}const rms=Math.sqrt(energy/(len/2));if(rms<.001||peak<.01)throw Error(`Silent narration: ${file}`);return {rms,peak};}
for(let i=0;i<12;i++){
 const source=path.join(downloads,i===0?'audio.wav':`audio (${i}).wav`);
 if(!fs.existsSync(source)||fs.statSync(source).size<10000)throw Error(`Missing narration ${i}`);
 const dest=path.join(out,`voice-${String(i).padStart(2,'0')}.wav`);fs.copyFileSync(source,dest);
 const energy=pcmEnergy(dest);const s=timeline.scenes[i],voiceDuration=probe(dest);const delay=.40;const available=s.duration-delay-.14;
 const tempo=Math.max(1,voiceDuration/available);if(tempo>1.35)throw Error(`Narration ${i} needs excessive speed: ${tempo}`);
 inputs.push('-i',path.basename(dest));
 graph.push(`[${i}:a]aresample=48000,atempo=${tempo.toFixed(6)},atrim=duration=${available.toFixed(6)},asetpts=PTS-STARTPTS,adelay=400:all=1,apad,atrim=duration=${s.duration.toFixed(6)},asetpts=PTS-STARTPTS[a${i}]`);labels.push(`[a${i}]`);
 segments.push({scene:i,source:path.basename(source),voiceDuration,tempo,start:s.start+delay,end:s.start+delay+voiceDuration/tempo,captionText:s.captionText,energy});
}
graph.push(`${labels.join('')}concat=n=12:v=0:a=1,volume=1.8,alimiter=limit=0.841395:level=0,aresample=48000[audio]`);
fs.writeFileSync(path.join(out,'narration-filter.txt'),graph.join(';'));
fs.writeFileSync(path.join(out,'narration-manifest.json'),JSON.stringify({provider:'hexgrad/Kokoro-TTS public demo',voice:'af_heart / US Heart',hardware:'first segments ZeroGPU; remaining CPU',cost:0,generatedFrom:'The 12 scene captions in scenes.json, copied through the public UI',segments},null,2));
if(process.argv.includes('--plan')){console.log(JSON.stringify(segments.map(s=>({scene:s.scene,seconds:s.voiceDuration,speed:+s.tempo.toFixed(3),start:+s.start.toFixed(2),end:+s.end.toFixed(2)})),null,2));process.exit(0);}
for(const s of segments){
 const id=String(s.scene).padStart(2,'0');
 run(['-i',`voice-${id}.wav`,'-af',`aresample=48000,atempo=${s.tempo.toFixed(6)},adelay=400:all=1,apad`,'-t',String(timeline.scenes[s.scene].duration),'-c:a','pcm_s16le','-ar','48000','-ac','1',`voiced-scenes/${id}.wav`]);
 const duration=probe(path.join(out,`voiced-scenes/${id}.wav`));
 if(Math.abs(duration-timeline.scenes[s.scene].duration)>.05)throw Error(`Incorrect scene duration: ${s.scene}: ${duration}`);
}
fs.writeFileSync(path.join(out,'voiced-scenes','concat.txt'),segments.map(s=>`file '${String(s.scene).padStart(2,'0')}.wav'`).join('\n'));
run(['-f','concat','-safe','0','-i','voiced-scenes/concat.txt','-c:a','pcm_s16le','narration-master.wav']);
if(probe(path.join(out,'narration-master.wav'))<128)throw Error('Narration master is truncated');
run(['-i','TapeGuard-Pitch-REVIEW.mp4','-i','narration-master.wav','-map','0:v:0','-map','1:a:0','-c:v','copy','-af','volume=1.8,alimiter=limit=0.841395:level=0','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-movflags','+faststart','TapeGuard-Pitch-WITH-SOUND.mp4']);
run(['-i','TapeGuard-Pitch-WITH-SOUND.mp4','-vn','-ar','16000','-ac','1','-c:a','pcm_s16le','narration-check.wav']);
const level=run(['-i','TapeGuard-Pitch-WITH-SOUND.mp4','-vn','-af','volumedetect','-f','null','-']);
fs.writeFileSync(path.join(out,'audio-level-check.log'),level);
const audioMean=Number(level.match(/mean_volume: ([\d.-]+) dB/)?.[1]);const audioPeak=Number(level.match(/max_volume: ([\d.-]+) dB/)?.[1]);
if(!Number.isFinite(audioMean)||audioMean<-35||audioPeak>-.2)throw Error(`Audio verification failed: mean ${audioMean}, peak ${audioPeak}`);
run(['-i','TapeGuard-Pitch-WITH-SOUND.mp4','-v','error','-f','null','-']);
const finished=path.join(out,'TapeGuard-Pitch-WITH-SOUND.mp4');
const report={file:finished,duration:probe(finished),dimensions:'1920x1080',video:'H.264, unchanged image stream',audio:'AAC stereo 48 kHz / 192 kbps, actual spoken narration',meanVolumeDb:audioMean,peakVolumeDb:audioPeak,narratedScenes:12,sourceVoicesHaveNonemptyWaveforms:true,fullFileDecodesWithoutErrors:true,cost:0,submitted:false,ownReleasePublished:false,limitation:'Review film uses genuine product still captures; it is not a continuous interaction recording.'};
fs.writeFileSync(path.join(out,'sound-verification.json'),JSON.stringify(report,null,2));console.log(JSON.stringify(report));
