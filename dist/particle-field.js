// Original procedural point-cloud artwork. No external assets, trackers or network requests.
// Positions morph on the GPU; a compact 2D renderer covers devices without WebGL.
const vertex=`
precision highp float;
attribute vec3 aSeed;
uniform float uTime,uScene,uAspect,uDpr,uMobile;
uniform vec2 uPointer;
varying mediump float vLight,vWhite,vAlpha;
const float TAU=6.28318530718;
mat3 rotX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
mat3 rotY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rotZ(float a){float c=cos(a),s=sin(a);return mat3(c,s,0.,-s,c,0.,0.,0.,1.);}
void main(){
 float t=aSeed.x*TAU,p=aSeed.y*TAU,clock=uTime*.16;
 float r=1.02+.35*cos(3.*t+clock);
 vec3 center=vec3(r*cos(2.*t),r*sin(2.*t),.48*sin(3.*t+clock));
 vec3 normal=normalize(vec3(cos(2.*t),sin(2.*t),.35*sin(3.*t)));
 vec3 binormal=normalize(cross(normal,vec3(-sin(2.*t),cos(2.*t),.5*cos(3.*t))));
 float tube=.22+.055*sin(t*7.+p*3.+uTime*.4);
 vec3 knot=center+tube*(cos(p)*normal+sin(p)*binormal);
 knot=rotZ(-.35)*rotX(.7)*knot;
 float y=(aSeed.y-.5)*2.7;
 float ribbonRadius=.22+.38*pow(abs(y)*.7,2.);
 vec3 ribbon=vec3(cos(t+y*2.+clock)*ribbonRadius,y,sin(t+y*2.+clock)*ribbonRadius);
 float z=1.-2.*aSeed.y,latitude=sqrt(max(0.,1.-z*z));
 float ripple=1.+.065*sin(t*9.+uTime*.5)*sin(z*11.-uTime*.4);
 vec3 sphere=vec3(latitude*cos(t),z*1.15,latitude*sin(t))*ripple;
 float pair=step(.5,aSeed.x),pairT=fract(aSeed.x*2.)*TAU;
 vec3 twins=vec3(latitude*cos(pairT)*.55+(pair-.5)*1.55,z*.65,latitude*sin(pairT)*.55);
 twins=rotZ(.25)*twins;
 float first=smoothstep(.05,.95,clamp(uScene,0.,1.));
 float second=smoothstep(.05,.95,clamp(uScene-1.,0.,1.));
 float third=smoothstep(.05,.95,clamp(uScene-2.,0.,1.));
 vec3 pos=mix(mix(mix(knot,ribbon,first),sphere,second),twins,third);
 pos=rotY(uTime*.075+uPointer.x*.14)*rotX(uPointer.y*.12)*pos;
 float perspective=3.8/(3.8-pos.z);
 float size=mix(1.04,.79,uMobile);
 float xOffset=mix(.16,.0,uMobile),yOffset=mix(.08,.12,uMobile);
 xOffset=mix(xOffset,.3,first*(1.-second));
 xOffset=mix(xOffset,0.,second);
 yOffset=mix(yOffset,-.10,second*(1.-third));
 yOffset=mix(yOffset,.35,third);
 gl_Position=vec4(pos.x*perspective*size/uAspect+xOffset,pos.y*perspective*size+yOffset,0.,1.);
 float facing=.45+.55*(pos.z+1.5)/3.;
 vLight=clamp(facing,0.,1.);vWhite=pow(aSeed.z,5.)*.8;
 float scanDistance=(pos.y-sin(uTime*.3)*1.2)*7.;
 float scan=exp(-scanDistance*scanDistance);
 vAlpha=(.28+.65*vLight)*(.65+.35*aSeed.z)+scan*.18;
 gl_PointSize=uDpr*(1.2+2.1*aSeed.z)*perspective;
}`;
const fragment=`
precision mediump float;
varying mediump float vLight,vWhite,vAlpha;
void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;
 float core=1.-smoothstep(.05,.5,d);vec3 green=mix(vec3(.10,.48,.16),vec3(.47,1.,.18),vLight);
 vec3 color=mix(green,vec3(.8,1.,.78),vWhite);gl_FragColor=vec4(color,core*vAlpha);}`;
function gpuRenderer(canvas){
 const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:false,powerPreference:'low-power'});if(!gl)return null;
 function shader(type,text){const shader=gl.createShader(type);gl.shaderSource(shader,text);gl.compileShader(shader);if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS))throw Error('Particle shader unavailable');return shader;}
 const program=gl.createProgram();const vs=shader(gl.VERTEX_SHADER,vertex),fs=shader(gl.FRAGMENT_SHADER,fragment);gl.attachShader(program,vs);gl.attachShader(program,fs);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Particle renderer unavailable');gl.useProgram(program);
 const count=innerWidth<760?10500:26000,data=new Float32Array(count*3);let seed=719;
 const random=()=>{seed=(seed*16807)%2147483647;return(seed-1)/2147483646;};
 for(let i=0;i<count;i++){data[i*3]=i/count;data[i*3+1]=random();data[i*3+2]=random();}
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);const attr=gl.getAttribLocation(program,'aSeed');gl.enableVertexAttribArray(attr);gl.vertexAttribPointer(attr,3,gl.FLOAT,false,0,0);
 const uniforms=Object.fromEntries(['uTime','uScene','uAspect','uDpr','uMobile','uPointer'].map(name=>[name,gl.getUniformLocation(program,name)]));gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);gl.clearColor(0,0,0,0);
 return {resize(w,h){gl.viewport(0,0,w,h);},draw(time,scene,pointer,mobile,dpr){gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform1f(uniforms.uTime,time);gl.uniform1f(uniforms.uScene,scene);gl.uniform1f(uniforms.uAspect,canvas.width/canvas.height);gl.uniform1f(uniforms.uDpr,dpr);gl.uniform1f(uniforms.uMobile,mobile?1:0);gl.uniform2f(uniforms.uPointer,pointer.x,pointer.y);gl.drawArrays(gl.POINTS,0,count);},dispose(){gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(vs);gl.deleteShader(fs);}};
}
function cpuRenderer(canvas){
 const ctx=canvas.getContext('2d');if(!ctx)return null;const count=1800;
 return {resize(){},draw(time,scene,pointer,mobile){const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);const size=Math.min(w,h)*(mobile?.31:.36),turn=time*.075+pointer.x*.1,ct=Math.cos(turn),st=Math.sin(turn);for(let i=0;i<count;i++){const t=i/count*Math.PI*2,p=(i*.61803398875%1)*Math.PI*2,r=1+.35*Math.cos(3*t+time*.16);let x=(r+.20*Math.cos(p))*Math.cos(2*t),y=(r+.20*Math.cos(p))*Math.sin(2*t)*.7,z=.48*Math.sin(3*t)+.2*Math.sin(p);if(scene>1){const k=Math.min(1,scene-1),a=1-2*(i*.61803398875%1),b=Math.sqrt(1-a*a);x=x*(1-k)+b*Math.cos(t)*k;y=y*(1-k)+a*k;z=z*(1-k)+b*Math.sin(t)*k;}const rx=x*ct-z*st,rz=x*st+z*ct,scale=3.8/(3.8-rz),alpha=.2+.6*(rz+1.5)/3;ctx.fillStyle=`rgba(139,247,92,${alpha})`;ctx.fillRect(w*(mobile?.5:.56)+rx*size*scale,h*.48-y*size*scale,1.2*scale,1.2*scale);}},dispose(){}};
}
export function createParticleField(originalCanvas){
 let canvas=originalCanvas,renderer;try{renderer=gpuRenderer(canvas);}catch(error){console.warn('TapeGuard particle renderer unavailable; using the 2D fallback.',error);}
 if(renderer)canvas.dataset.renderer='webgl';
 if(!renderer){const replacement=canvas.cloneNode();canvas.replaceWith(replacement);canvas=replacement;renderer=cpuRenderer(canvas);canvas.dataset.renderer='canvas2d';}if(!renderer)throw Error('Canvas unavailable');
 let frame=0,paused=false,visible=true,disposed=false,scene=0,mobile=innerWidth<760,dpr=1,last=0,elapsed=8;const pointer={x:0,y:0},target={x:0,y:0};
 function draw(){renderer.draw(elapsed,scene,pointer,mobile,dpr);}
 function animate(now){frame=0;if(disposed||paused||!visible)return;if(now-last>=32){elapsed+=Math.min((now-last)/1000,.05);last=now;pointer.x+=(target.x-pointer.x)*.04;pointer.y+=(target.y-pointer.y)*.04;draw();}frame=requestAnimationFrame(animate);}
 function start(){if(!frame&&!paused&&visible&&!disposed){last=performance.now();frame=requestAnimationFrame(animate);}}
 function resize(){dpr=Math.min(devicePixelRatio||1,1.75);canvas.width=Math.round(innerWidth*dpr);canvas.height=Math.round(innerHeight*dpr);renderer.resize(canvas.width,canvas.height);draw();}
 function move(event){if(event.pointerType==='touch'||paused)return;target.x=(event.clientX/innerWidth-.5)*2;target.y=(event.clientY/innerHeight-.5)*2;}
 function lost(event){event.preventDefault();visible=false;cancelAnimationFrame(frame);frame=0;document.documentElement.classList.add('particle-fallback');}
 addEventListener('resize',resize,{passive:true});addEventListener('pointermove',move,{passive:true});canvas.addEventListener('webglcontextlost',lost);resize();draw();start();
 return {setScene(value,isMobile){scene=value;mobile=isMobile;if(paused)draw();},setPaused(value){paused=value;if(paused){cancelAnimationFrame(frame);frame=0;draw();}else start();},setVisible(value){visible=value;if(value)start();else{cancelAnimationFrame(frame);frame=0;}},dispose(){disposed=true;cancelAnimationFrame(frame);removeEventListener('resize',resize);removeEventListener('pointermove',move);canvas.removeEventListener('webglcontextlost',lost);renderer.dispose();}};
}
