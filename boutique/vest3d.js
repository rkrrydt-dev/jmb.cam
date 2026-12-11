/* Doudoune sans manches modélisée en 3D : corps matelassé, emmanchures, col montant, zip, logo sur le cœur. */
(function(){
  const TAU=Math.PI*2;
  const lerp=(a,b,t)=>a+(b-a)*t,ss=t=>t*t*(3-2*t);
  function curve(pts,t){if(t<=pts[0][0])return pts[0][1];for(let i=1;i<pts.length;i++)if(t<=pts[i][0]){const u=(t-pts[i-1][0])/(pts[i][0]-pts[i-1][0]);return lerp(pts[i-1][1],pts[i][1],ss(u))}return pts[pts.length-1][1]}
  const SH=.84; /* hauteur de l'épaule sur le corps */
  const SHAPE={
    homme:{a:[[0,.335],[.18,.345],[.5,.36],[.72,.365],[SH,.35]],b:[[0,.185],[.5,.2],[SH,.19]]},
    femme:{a:[[0,.335],[.14,.33],[.38,.295],[.58,.32],[.72,.33],[SH,.315]],b:[[0,.18],[.38,.175],[.6,.195],[SH,.18]]}
  };
  const NECK={a:.15,b:.13};
  const CH=11; /* nombre de boudins */
  function yOf(t){return t<=SH?-.56+t*1.03:-.56+SH*1.03+Math.pow((t-SH)/(1-SH),.75)*.15}
  function quilt(t){if(t>SH)return 1+.012*Math.sin(Math.PI*(t-SH)/(1-SH));const u=(t*CH/SH)%1;return 1+.022*Math.pow(Math.sin(Math.PI*u),.55)-.004}
  function body(m,th,t){
    const s=SHAPE[m];let a,b;
    if(t<=SH){a=curve(s.a,t);b=curve(s.b,t);a*=1-.035*Math.pow(1-Math.min(1,t/.05),2);b*=1-.05*Math.pow(1-Math.min(1,t/.05),2)}
    else{const u=(t-SH)/(1-SH),a0=curve(s.a,SH),b0=curve(s.b,SH);a=lerp(a0,NECK.a,ss(u));b=lerp(b0,NECK.b,Math.pow(u,.6))}
    const q=quilt(t),fz=Math.sin(th)>0?1.04:1; /* devant un peu plus bombé */
    return [Math.cos(th)*a*q,yOf(t),Math.sin(th)*b*q*fz];
  }
  /* emmanchures : on coupe tout ce qui dépasse le bord de l'épaule, vu de face */
  const T0=.42;
  function xEdge(m,t){if(t<T0)return 9;const a0=curve(SHAPE[m].a,T0)*1.02;if(t<.62){const u=(t-T0)/(.62-T0);return lerp(a0,.285,1-Math.pow(1-u,2.2))}return lerp(.285,.27,Math.min(1,(t-.62)/.38))}
  function inArm(m,th,t){const p=body(m,th,t);return Math.abs(p[0])>xEdge(m,t)}
  function armLoop(m,sx){
    let lo=.6,hi=1;for(let k=0;k<30;k++){const mid=(lo+hi)/2;Math.abs(body(m,0,mid)[0])>xEdge(m,mid)?lo=mid:hi=mid}const tt=lo;
    const side=[],N=40;
    for(const fr of [1,-1]){const seg=[];for(let k=0;k<=N;k++){const t=T0+.005+(tt-T0-.005)*(k/N);const a=Math.abs(body(m,0,t)[0]),r=Math.min(1,xEdge(m,t)/a);let th=Math.acos(sx*r);th=fr>0?th:-th;const p=body(m,th,t);seg.push(new THREE.Vector3(p[0]*1.002,p[1],p[2]*1.002))}side.push(fr>0?seg:seg.reverse())}
    return side[0].concat(side[1].slice(1));}
  function surface(fn,nu,nv,keep){
    const pos=[],uv=[],idx=[];
    for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=fn(i/nu,j/nv);pos.push(p[0],p[1],p[2]);uv.push(i/nu,j/nv)}
    const C=nu+1;
    for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){if(keep&&!keep((i+.5)/nu,(j+.5)/nv))continue;const a=j*C+i,b=a+1,c=a+C,d=c+1;idx.push(a,b,c,b,d,c)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g;
  }
  function envMap(renderer){
    const sc=new THREE.Scene();sc.background=new THREE.Color(0x2a2a2e);
    const box=(w,h,x,y,z,col)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:col,side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);sc.add(m)};
    box(6,3,4,4,6,0xffffff);box(3,6,-6,2,2,0xcfd8ff);box(8,2,0,-5,4,0x555555);box(4,4,0,3,-7,0xffe9d0);
    const pm=new THREE.PMREMGenerator(renderer);const t=pm.fromScene(sc,.03).texture;pm.dispose();return t;
  }
  function build(m,logoImg){
    const g=new THREE.Group();
    const fabric=new THREE.MeshPhysicalMaterial({color:new THREE.Color(0x1a1a1d).convertSRGBToLinear(),roughness:.5,metalness:0,clearcoat:.35,clearcoatRoughness:.4,side:THREE.DoubleSide,envMapIntensity:.5});
    /* corps : θ commence à -π/2 (dos) pour que la couture tombe dans le dos */
    const bodyG=surface((u,v)=>body(m,-Math.PI/2+u*TAU,v),260,300,(u,v)=>!inArm(m,-Math.PI/2+u*TAU,v));
    g.add(new THREE.Mesh(bodyG,fabric));
    /* liseré des emmanchures */
    for(const sx of [1,-1]){g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(armLoop(m,sx),true),160,.012,8,true),fabric))}
    /* col montant matelassé */
    const yN=yOf(1),colH=.105;
    const colG=surface((u,v)=>{const th=-Math.PI/2+u*TAU,s=1+.1*v+.05*Math.pow(Math.sin(Math.PI*((v*2)%1)),.6);return [Math.cos(th)*NECK.a*s,yN-.01+v*colH,Math.sin(th)*NECK.b*s*1.05]},120,40);
    g.add(new THREE.Mesh(colG,fabric));
    const rim=new THREE.Mesh(new THREE.TorusGeometry(1,.012,8,96),fabric);rim.scale.set(NECK.a*1.15,NECK.b*1.2,1);rim.rotation.x=Math.PI/2;rim.position.y=yN-.01+colH;rim.scale.z=1;g.add(rim);
    /* ourlet du bas */
    const hem=new THREE.Mesh(new THREE.TorusGeometry(1,.014,8,140),fabric);const s0=SHAPE[m];hem.scale.set(curve(s0.a,0)*.97,curve(s0.b,0)*.95,1);hem.rotation.x=Math.PI/2;hem.position.y=yOf(0)+.004;g.add(hem);
    /* fermeture éclair au milieu du devant */
    const zipMat=new THREE.MeshStandardMaterial({color:new THREE.Color(0x202024).convertSRGBToLinear(),roughness:.4,metalness:.3});
    const zp=[];for(let k=0;k<=60;k++){const t=k/60;const p=body(m,Math.PI/2,t);zp.push(new THREE.Vector3(p[0],p[1],p[2]+.006))}
    for(let k=0;k<=8;k++){const v=k/8;zp.push(new THREE.Vector3(0,yN-.01+v*colH,NECK.b*(1+.1*v+.05)*1.05+.006))}
    g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(zp),200,.007,6,false),zipMat));
    const pull=new THREE.Mesh(new THREE.BoxGeometry(.022,.05,.008),new THREE.MeshStandardMaterial({color:0x8a8a90,roughness:.25,metalness:.9}));
    pull.position.set(0,yN+colH-.05,NECK.b*1.2+.012);g.add(pull);
    /* poches */
    for(const sx of [-1,1]){const th=Math.PI/2-sx*.95,pts=[];for(let k=0;k<=10;k++){const t=.16+k*.017;const p=body(m,th+sx*k*.004,t);pts.push(new THREE.Vector3(p[0]*1.004,p[1],p[2]*1.004))}
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),20,.004,6,false),zipMat))}
    /* logo CIFA + pôle sur le cœur (à gauche de la personne, donc à droite pour nous) */
    if(logoImg){
      const tex=new THREE.Texture(logoImg);tex.needsUpdate=true;tex.encoding=THREE.sRGBEncoding;tex.anisotropy=8;
      const asp=logoImg.naturalHeight/logoImg.naturalWidth,tc=.6,th0=Math.PI/2-.5,dTh=.5,dT=.5*asp*.34;
      const lg=surface((u,v)=>{const p=body(m,th0-(u-.5)*dTh,tc+(.5-v)*dT);return [p[0]*1.008,p[1],p[2]*1.008]},24,24);
      const uvA=lg.attributes.uv;for(let k=0;k<uvA.count;k++){uvA.setY(k,1-uvA.getY(k))}
      g.add(new THREE.Mesh(lg,new THREE.MeshStandardMaterial({map:tex,transparent:true,side:THREE.DoubleSide,roughness:.6,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})));
    }
    return g;
  }
  window.Vest3D=function(el,opts){
    if(!window.THREE)return null;
    let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return null}
    renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.outputEncoding=THREE.sRGBEncoding;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
    el.appendChild(renderer.domElement);renderer.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%';
    const scene=new THREE.Scene();scene.environment=envMap(renderer);
    const cam=new THREE.PerspectiveCamera(24,1,.1,20);
    scene.add(new THREE.HemisphereLight(0xffffff,0x202024,.35));
    const key=new THREE.DirectionalLight(0xffffff,1.3);key.position.set(2,2.5,3);scene.add(key);
    const rimL=new THREE.DirectionalLight(0xdfe6ff,1.1);rimL.position.set(-3,1.5,-2);scene.add(rimL);
    const pivot=new THREE.Group();scene.add(pivot);
    let cur=null,a=opts.start||0,target=null,vel=0,auto=!!opts.auto,drag=null,last=performance.now(),tilt=0;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)auto=false;
    function fit(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;
      const need=1.2,dist=Math.max((need/2)/Math.tan(cam.fov*Math.PI/360),(need*.62/cam.aspect)/Math.tan(cam.fov*Math.PI/360));cam.position.set(0,.02,dist);cam.lookAt(0,-.02,0);cam.updateProjectionMatrix()}
    new ResizeObserver(fit).observe(el);fit();
    const cache={};
    function logo(k){if(!cache[k])cache[k]=new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=`img/logo3d-${k}.png`});return cache[k]}
    let token=0;
    async function set(s){const t=++token;const img=await logo(s.pole);if(t!==token)return;
      const g=build(s.model,img);if(cur){pivot.remove(cur);cur.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}})}cur=g;pivot.add(g)}
    el.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,a,t:performance.now()};vel=0;target=null;auto=false;el.classList.add('drag');el.setPointerCapture(e.pointerId);opts.onUser&&opts.onUser()});
    el.addEventListener('pointermove',e=>{if(!drag)return;const na=drag.a+(e.clientX-drag.x)*.5,now=performance.now();vel=(na-a)/Math.max(.016,(now-drag.t)/1000);drag.t=now;a=na;tilt=Math.max(-10,Math.min(14,(e.clientY-drag.y)*.1))});
    const up=()=>{if(!drag)return;drag=null;el.classList.remove('drag');vel=Math.max(-600,Math.min(600,vel))};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){target=a-45;auto=false;e.preventDefault()}if(e.key==='ArrowRight'){target=a+45;auto=false;e.preventDefault()}});
    let raf=0;function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;
      if(!drag){if(target!==null){const dd=target-a;if(Math.abs(dd)<.3){a=target;target=null}else a+=dd*Math.min(1,dt*6)}else if(Math.abs(vel)>.5){a+=vel*dt;vel*=Math.pow(.05,dt)}else if(auto)a+=opts.speed*dt;tilt*=Math.pow(.03,dt)}
      pivot.rotation.y=a*Math.PI/180;pivot.rotation.x=tilt*Math.PI/180;renderer.render(scene,cam);opts.onAngle&&opts.onAngle(((a%360)+360)%360);raf=requestAnimationFrame(tick)}
    raf=requestAnimationFrame(tick);
    return {set,go:v=>{const c=((a%360)+360)%360;const d=((v-c)%360+540)%360-180;target=a+d;auto=false},setAuto:v=>{auto=v;target=null},get auto(){return auto},_render:ang=>{a=ang;tilt=0;pivot.rotation.y=a*Math.PI/180;pivot.rotation.x=0;renderer.render(scene,cam)}};
  };
})();
