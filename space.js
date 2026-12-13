// Locally generated seamless equirectangular star panorama, no external requests.
// An inclined galactic band is drawn using spherical directions, not a flat screen overlay.
export function createSpaceSky(T){
 const canvas=document.createElement('canvas'),w=4096,h=2048;canvas.width=w;canvas.height=h;
 const ctx=canvas.getContext('2d');ctx.fillStyle='#000';ctx.fillRect(0,0,w,h);
 let seed=9542;const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
 const gauss=()=>Math.sqrt(-2*Math.log(Math.max(rnd(),1e-9)))*Math.cos(2*Math.PI*rnd());
 function plot(lon,lat,r,alpha,tone){let x=((lon/(2*Math.PI)+.5)%1+1)%1*w,y=(.5-lat/Math.PI)*h;ctx.globalAlpha=alpha;ctx.fillStyle=tone;const rx=Math.min(r*4,r/Math.max(.24,Math.cos(lat)));for(const xx of [x,x-w,x+w]){if(xx<-rx||xx>w+rx)continue;ctx.beginPath();ctx.ellipse(xx,y,rx,r,0,0,Math.PI*2);ctx.fill()}}
 function galactic(lon,lat){const x=Math.cos(lat)*Math.cos(lon),y=Math.sin(lat),z=Math.cos(lat)*Math.sin(lon),tilt=.55;return [Math.atan2(z,y*Math.sin(tilt)+x*Math.cos(tilt)),Math.asin(Math.max(-1,Math.min(1,y*Math.cos(tilt)-x*Math.sin(tilt))))]}
 // Dim granular dust leaves most pixels true black.
 for(let i=0;i<34000;i++){const lon=(rnd()-.5)*Math.PI*2,lat=gauss()*.09*(.7+.45*Math.sin(lon*3)**2),[a,b]=galactic(lon,lat);const darkLane=Math.abs(lat-.017*Math.sin(lon*7))<.018;plot(a,b,.6+rnd()*1.35,(darkLane?.035:.09)*(.35+rnd()),rnd()<.55?'#a0adc2':'#a79b88')}
 for(let i=0;i<18000;i++){const lon=(rnd()-.5)*Math.PI*2,lat=Math.asin(rnd()*2-1);const bright=Math.pow(rnd(),6);plot(lon,lat,.35+bright*1.65,.12+bright*.8,rnd()<.68?'#ffffff':rnd()<.6?'#c3d7ff':'#ffe0bf')}
 for(let i=0;i<110;i++){const lon=(rnd()-.5)*Math.PI*2,lat=Math.asin(rnd()*2-1);plot(lon,lat,2.3,.10,'#b2ceff');plot(lon,lat,1.05,.94,'#ffffff')}
 ctx.globalAlpha=1;const texture=new T.CanvasTexture(canvas);texture.colorSpace=T.SRGBColorSpace;texture.wrapS=T.RepeatWrapping;texture.minFilter=T.LinearMipmapLinearFilter;texture.magFilter=T.LinearFilter;const mesh=new T.Mesh(new T.SphereGeometry(220,48,32),new T.MeshBasicMaterial({map:texture,side:T.BackSide,depthWrite:false,toneMapped:false}));mesh.renderOrder=-100;mesh.frustumCulled=false;return mesh;
}
