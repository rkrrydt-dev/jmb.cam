/* Présentoir 3D : la doudoune est gonflée en volume à partir des photos de face et de dos. */
(function(){
  const NX=180;
  function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src})}
  function build(front,back){
    const W=front.naturalWidth,H=front.naturalHeight;
    const cf=document.createElement('canvas');cf.width=W;cf.height=H;const xf=cf.getContext('2d');xf.drawImage(front,0,0,W,H);
    const cb=document.createElement('canvas');cb.width=W;cb.height=H;const xb=cb.getContext('2d');
    /* le dos vu de derrière : on le retourne pour qu'il colle sur la même grille que la face */
    xb.translate(W,0);xb.scale(-1,1);xb.drawImage(back,0,0,W,H);xb.setTransform(1,0,0,1,0,0);
    const NY=Math.round(NX*H/W);
    const idf=xf.getImageData(0,0,W,H),idb=xb.getImageData(0,0,W,H),af=idf.data,ab=idb.data;
    /* les deux faces partagent la même silhouette : on bouche les bords transparents ou clairs avec le noir de la doudoune */
    const U=new Uint8Array(W*H);for(let p=0;p<W*H;p++)U[p]=(af[p*4+3]>60||ab[p*4+3]>60)?1:0;
    for(let o=3;o<af.length;o+=4){const u=U[(o-3)/4];
      for(const A of [af,ab]){if(!u||A[o]<250){A[o-3]=22;A[o-2]=22;A[o-1]=24}A[o]=255}}
    /* près du bord, la photo s'étire sur les côtés : on y retire les reflets clairs du détourage */
    const r=Math.round(W*.03),I=new Int32Array((W+1)*(H+1));
    for(let y=0;y<H;y++){let row=0;for(let x=0;x<W;x++){row+=U[y*W+x]?0:1;I[(y+1)*(W+1)+x+1]=I[y*(W+1)+x+1]+row}}
    const box=(x0,y0,x1,y1)=>{x0=Math.max(0,x0);y0=Math.max(0,y0);x1=Math.min(W,x1);y1=Math.min(H,y1);return I[y1*(W+1)+x1]-I[y0*(W+1)+x1]-I[y1*(W+1)+x0]+I[y0*(W+1)+x0]};
    for(let y=0;y<H;y++)for(let x=0;x<W;x++){const o=(y*W+x)*4;if(!U[y*W+x])continue;
      if(box(x-r,y-r,x+r+1,y+r+1)>0||x<r||y<r||x>=W-r||y>=H-r){for(const A of [af,ab]){if(A[o]+A[o+1]+A[o+2]>200){A[o]=22;A[o+1]=22;A[o+2]=24}}}}
    xf.putImageData(idf,0,0);xb.putImageData(idb,0,0);
    const mask=new Float32Array((NX+1)*(NY+1));
    for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){
      const px=Math.min(W-1,Math.round(i/NX*(W-1))),py=Math.min(H-1,Math.round(j/NY*(H-1)));
      mask[j*(NX+1)+i]=U[py*W+px];
    }
    /* distance au bord (chanfrein 3-4) */
    const C=NX+1,R=NY+1,BIG=1e9,d=new Float32Array(C*R);
    for(let k=0;k<d.length;k++)d[k]=mask[k]?BIG:0;
    const g=(x,y)=>(x<0||y<0||x>=C||y>=R)?0:d[y*C+x];
    for(let y=0;y<R;y++)for(let x=0;x<C;x++){const k=y*C+x;if(!d[k])continue;d[k]=Math.min(d[k],g(x-1,y)+3,g(x,y-1)+3,g(x-1,y-1)+4,g(x+1,y-1)+4)}
    for(let y=R-1;y>=0;y--)for(let x=C-1;x>=0;x--){const k=y*C+x;if(!d[k])continue;d[k]=Math.min(d[k],g(x+1,y)+3,g(x,y+1)+3,g(x+1,y+1)+4,g(x-1,y+1)+4)}
    let mx=0;for(const v of d)mx=Math.max(mx,v);
    const sx=1,sy=H/W,depth=.2,cap=mx*.22;
    const z=new Float32Array(C*R);
    for(let k=0;k<z.length;k++){const t=Math.max(0,Math.min(1,(d[k]-3)/cap));z[k]=depth*Math.sqrt(1-(1-t)*(1-t))}
    /* lissage léger */
    const z2=new Float32Array(z);const edge=k=>d[k]<=3;
    for(let y=1;y<R-1;y++)for(let x=1;x<C-1;x++){const k=y*C+x;if(!mask[k]||edge(k))continue;z2[k]=(z[k]*4+z[k-1]+z[k+1]+z[k-C]+z[k+C])/8}
    function mesh(sign,canvas){
      const pos=new Float32Array(C*R*3),uv=new Float32Array(C*R*2),idx=[];
      for(let y=0;y<R;y++)for(let x=0;x<C;x++){const k=y*C+x;
        pos[k*3]=(x/NX-.5)*sx;pos[k*3+1]=(.5-y/NY)*sy;pos[k*3+2]=sign*z2[k];uv[k*2]=x/NX;uv[k*2+1]=1-y/NY}
      for(let y=0;y<NY;y++)for(let x=0;x<NX;x++){const a=y*C+x,b=a+1,c=a+C,e=c+1;
        if(!(mask[a]&&mask[b]&&mask[c]&&mask[e]))continue;
        if(sign>0)idx.push(a,c,b,b,c,e);else idx.push(a,b,c,b,e,c)}
      const geo=new THREE.BufferGeometry();
      geo.setAttribute('position',new THREE.BufferAttribute(pos,3));geo.setAttribute('uv',new THREE.BufferAttribute(uv,2));geo.setIndex(idx);geo.computeVertexNormals();
      const tex=new THREE.CanvasTexture(canvas);tex.encoding=THREE.sRGBEncoding;tex.anisotropy=8;
      const mat=new THREE.MeshStandardMaterial({map:tex,roughness:.62,metalness:.05});
      return new THREE.Mesh(geo,mat);
    }
    const grp=new THREE.Group();grp.add(mesh(1,cf));grp.add(mesh(-1,cb));grp.userData.h=sy;
    return grp;
  }
  window.Vest3D=function(el,opts){
    if(!window.THREE)return null;
    let renderer;
    try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true})}catch(e){return null}
    renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1));renderer.outputEncoding=THREE.sRGBEncoding;
    renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;
    el.appendChild(renderer.domElement);renderer.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%';
    const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(26,1,.1,20);
    scene.add(new THREE.HemisphereLight(0xffffff,0x3a3a3a,1.05));
    const key=new THREE.DirectionalLight(0xffffff,1.1);key.position.set(1.4,1.6,2.4);scene.add(key);
    const rim=new THREE.DirectionalLight(0xffffff,.55);rim.position.set(-2,1,-1.5);scene.add(rim);
    const pivot=new THREE.Group();scene.add(pivot);
    let cur=null,a=opts.start||0,target=null,vel=0,auto=!!opts.auto,drag=null,last=performance.now(),tilt=0;
    if(matchMedia('(prefers-reduced-motion: reduce)').matches)auto=false;
    function fit(){const w=el.clientWidth,h=el.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);cam.aspect=w/h;
      const oh=(cur?cur.userData.h:1.6)*1.12,dist=(oh/2)/Math.tan(cam.fov*Math.PI/360)*Math.max(1,(1/cam.aspect)*.8);cam.position.set(0,0,dist);cam.lookAt(0,0,0);cam.updateProjectionMatrix()}
    new ResizeObserver(fit).observe(el);
    let token=0;
    async function set(s){const t=++token;try{const [f,b]=await Promise.all([loadImg(s.face),loadImg(s.dos)]);if(t!==token)return;
      const g=build(f,b);if(cur){pivot.remove(cur);cur.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material){o.material.map&&o.material.map.dispose();o.material.dispose()}})}
      cur=g;pivot.add(g);fit()}catch(e){}}
    el.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY,a,t:performance.now()};vel=0;target=null;auto=false;el.classList.add('drag');el.setPointerCapture(e.pointerId);opts.onUser&&opts.onUser()});
    el.addEventListener('pointermove',e=>{if(!drag)return;const na=drag.a+(e.clientX-drag.x)*.55,now=performance.now();vel=(na-a)/Math.max(.016,(now-drag.t)/1000);drag.t=now;a=na;tilt=Math.max(-12,Math.min(12,(e.clientY-drag.y)*.12))});
    const up=()=>{if(!drag)return;drag=null;el.classList.remove('drag');vel=Math.max(-700,Math.min(700,vel))};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){target=a-45;auto=false;e.preventDefault()}if(e.key==='ArrowRight'){target=a+45;auto=false;e.preventDefault()}});
    function tick(t){const dt=Math.min(.05,(t-last)/1000);last=t;
      if(!drag){if(target!==null){const dd=target-a;if(Math.abs(dd)<.3){a=target;target=null}else a+=dd*Math.min(1,dt*6)}
        else if(Math.abs(vel)>.5){a+=vel*dt;vel*=Math.pow(.05,dt)}else if(auto)a+=opts.speed*dt;tilt*=Math.pow(.02,dt)}
      pivot.rotation.y=a*Math.PI/180;pivot.rotation.x=tilt*Math.PI/180;
      renderer.render(scene,cam);opts.onAngle&&opts.onAngle(((a%360)+360)%360);requestAnimationFrame(tick)}
    requestAnimationFrame(tick);
    return {set,go:v=>{const cur=((a%360)+360)%360;let d=((v-cur)%360+540)%360-180;target=a+d;auto=false},setAuto:v=>{auto=v;target=null},get auto(){return auto}};
  };
})();
