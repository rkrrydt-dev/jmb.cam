/* Présentoir photo simple : face, côté, dos, avec un fondu. */
(function(){
  window.VestPhoto=function(el,opts){
    el.innerHTML='<div class="sh"></div><div class="pv"><img alt="" draggable="false"></div>'+(opts.hint?'<div class="hint">← glisse pour changer de vue →</div>':'');
    const img=el.querySelector('img');let src=null,idx=0,x0=null;
    const ANG=[0,90,180];
    function paint(fade){if(!src)return;const u=[src.face,src.cote,src.dos][idx];
      if(!fade){img.src=u;img.style.opacity=1}else{img.style.opacity=0;setTimeout(()=>{img.src=u;img.onload=()=>{img.style.opacity=1}},160)}
      opts.onAngle&&opts.onAngle(ANG[idx])}
    function show(n){n=(n+3)%3;if(n===idx)return;idx=n;paint(true)}
    el.addEventListener('pointerdown',e=>{x0=e.clientX;opts.onUser&&opts.onUser()});
    el.addEventListener('pointerup',e=>{if(x0===null)return;const dx=e.clientX-x0;x0=null;if(Math.abs(dx)>40)show(idx+(dx<0?1:-1))});
    el.addEventListener('pointercancel',()=>{x0=null});
    el.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){show(idx-1);e.preventDefault()}if(e.key==='ArrowRight'){show(idx+1);e.preventDefault()}});
    return {set:s=>{const first=!src;src=s;paint(!first)},go:a=>show(Math.round(a/90)%3),setAuto:()=>{},get auto(){return false}};
  };
})();
