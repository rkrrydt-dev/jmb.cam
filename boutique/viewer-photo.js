/* Présentoir photo : vraies photos, inclinaison 3D légère et rotation d'une vue à l'autre. */
(function(){
  window.VestPhoto=function(el,opts){
    el.innerHTML='<div class="sh"></div><div class="pv"><img alt="" draggable="false"></div>'+(opts.hint?'<div class="hint">← glisse pour tourner →</div>':'');
    const pv=el.querySelector('.pv'),img=pv.querySelector('img');
    const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
    let src=null,idx=0,busy=false,auto=!!opts.auto&&!red,drag=null,timer=null,rx=0,ry=0;
    const views=()=>[src.face,src.cote,src.dos,src.cote];
    const ANG=[0,90,180,270];
    function paint(){img.src=views()[idx];img.style.transform=idx===3?'scaleX(-1)':'';opts.onAngle&&opts.onAngle(ANG[idx])}
    function tilt(){pv.style.transform=`perspective(1100px) rotateX(${rx}deg) rotateY(${ry}deg)`}
    function turn(dir,to){
      if(busy||!src)return;const next=to!==undefined?to:(idx+dir+4)%4;if(next===idx)return;
      if(to!==undefined){const d=(next-idx+4)%4;dir=d===3?-1:1}
      if(red){idx=next;paint();return}
      busy=true;pv.style.transition='transform .22s ease-in';pv.style.transform=`perspective(1100px) rotateY(${-dir*90}deg)`;
      setTimeout(()=>{idx=next;paint();pv.style.transition='none';pv.style.transform=`perspective(1100px) rotateY(${dir*90}deg)`;
        requestAnimationFrame(()=>requestAnimationFrame(()=>{pv.style.transition='transform .26s ease-out';rx=0;ry=0;tilt();setTimeout(()=>{busy=false;pv.style.transition='transform .15s ease-out'},270)}))},220);
    }
    function loop(){clearInterval(timer);if(auto)timer=setInterval(()=>turn(1),2400)}
    el.addEventListener('pointerdown',e=>{drag={x:e.clientX,done:false};el.classList.add('drag');el.setPointerCapture(e.pointerId);auto=false;loop();opts.onUser&&opts.onUser()});
    el.addEventListener('pointermove',e=>{
      if(drag){const dx=e.clientX-drag.x;if(!drag.done&&Math.abs(dx)>50){drag.done=true;turn(dx>0?-1:1)}return}
      if(busy||e.pointerType!=='mouse')return;const r=el.getBoundingClientRect();
      ry=((e.clientX-r.left)/r.width-.5)*16;rx=-((e.clientY-r.top)/r.height-.5)*10;tilt()});
    el.addEventListener('pointerleave',()=>{if(!busy&&!drag){rx=0;ry=0;tilt()}});
    const up=()=>{drag=null;el.classList.remove('drag')};
    el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
    el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){turn(-1);e.preventDefault()}if(e.key==='ArrowRight'){turn(1);e.preventDefault()}});
    pv.style.transition='transform .15s ease-out';loop();
    return {set:s=>{src=s;paint()},go:a=>{auto=false;loop();turn(1,Math.round(((a%360)+360)%360/90)%4)},setAuto:v=>{auto=v&&!red;loop();if(auto)turn(1)},get auto(){return auto}};
  };
})();
