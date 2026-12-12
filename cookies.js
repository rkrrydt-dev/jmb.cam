/* Bandeau d'information « cookies » de jmb.cam.
   Le site ne dépose aucun cookie : ce bandeau informe seulement de l'usage du stockage local
   (parties, réglages), qui sert aux fonctions demandées par le visiteur. Il s'affiche une fois. */
(function () {
  var CLE = 'jmb-info-cookies';
  try { if (localStorage.getItem(CLE)) return; } catch (e) { return; }

  // Cookie en pixel art (14 × 14), avec trois bouchées qui disparaissent quand on clique.
  function cookieSVG() {
    var N = 14, c = 6.5, r = '', puces = { '4,4': 1, '8,3': 1, '3,8': 1, '7,7': 1, '10,7': 1, '6,10': 1, '9,10': 1 };
    var bouchees = [[12.6, 2.2, 2.6], [13.4, 6.2, 2.4], [10.2, 0.6, 2.2]];
    for (var y = 0; y < N; y++) for (var x = 0; x < N; x++) {
      var d = Math.hypot(x - c, y - c);
      if (d > 6.6) continue;
      var coul = d > 5.6 ? '#a8692e' : '#d9a25f';
      if (d <= 5.6 && x + y < 9 && d > 3.2) coul = '#f0c27b';
      if (puces[x + ',' + y]) coul = '#4a2a14';
      var g = 0;
      for (var b = 0; b < bouchees.length; b++) if (Math.hypot(x - bouchees[b][0], y - bouchees[b][1]) < bouchees[b][2]) { g = b + 1; break; }
      r += '<rect x="' + x + '" y="' + y + '" width="1" height="1" fill="' + coul + '"' + (g ? ' class="jmb-ck-b' + g + '"' : '') + '/>';
    }
    return '<svg viewBox="0 0 14 14" shape-rendering="crispEdges" aria-hidden="true">' + r + '</svg>';
  }

  function afficher() {
    if (!document.querySelector('link[href="/fonts/polices.css"]')) {
      var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = '/fonts/polices.css'; document.head.appendChild(l);
    }
    var st = document.createElement('style');
    st.textContent =
      '.jmb-ck{position:fixed;left:18px;bottom:18px;z-index:9999;width:min(430px,calc(100vw - 36px));color:#fff;font:21px/1.2 VT323,ui-monospace,monospace;' +
      'background:#1b1b1b;border:5px solid #fff;box-shadow:8px 8px 0 #1b3a63,8px 8px 0 5px #000;padding:16px 18px 18px;animation:jmbCkIn .45s steps(6) both}' +
      '.jmb-ck::before{content:"";position:absolute;inset:0;pointer-events:none;background:repeating-linear-gradient(0deg,rgba(255,255,255,.035) 0 2px,transparent 2px 4px)}' +
      '.jmb-ck-haut{display:flex;gap:14px;align-items:center}' +
      '.jmb-ck svg{flex:none;width:70px;height:70px;filter:drop-shadow(4px 4px 0 #000);animation:jmbCkFlotte 2.4s steps(2) infinite}' +
      '.jmb-ck h2{margin:0;font:400 13px/1.6 "Press Start 2P",ui-monospace,monospace;color:#ffd23f;text-shadow:3px 3px 0 #8a2b0e}' +
      '.jmb-ck h2 span{display:block;color:#fff;font-size:10px;text-shadow:none;margin-top:6px;letter-spacing:.04em}' +
      '.jmb-ck p{margin:12px 0 0;color:#e6e6e6}' +
      '.jmb-ck-bas{display:flex;gap:14px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:14px}' +
      '.jmb-ck button{display:inline-flex;align-items:center;gap:10px;min-height:46px;padding:0 16px;border:0;background:#ffd23f;color:#1b1b1b;cursor:pointer;' +
      'font:400 11px "Press Start 2P",ui-monospace,monospace;box-shadow:4px 4px 0 #8a6d00}' +
      '.jmb-ck button:hover{transform:translate(-2px,-2px);box-shadow:6px 6px 0 #8a6d00}.jmb-ck button:active{transform:translate(2px,2px);box-shadow:2px 2px 0 #8a6d00}' +
      '.jmb-ck a{color:#6fb8ff;font-size:20px}.jmb-ck a:hover{color:#ffd23f}' +
      '.jmb-ck button:focus-visible,.jmb-ck a:focus-visible{outline:3px solid #6fb8ff;outline-offset:3px}' +
      '.jmb-ck.m1 .jmb-ck-b1,.jmb-ck.m2 .jmb-ck-b1,.jmb-ck.m2 .jmb-ck-b2,.jmb-ck.m3 .jmb-ck-b1,.jmb-ck.m3 .jmb-ck-b2,.jmb-ck.m3 .jmb-ck-b3{display:none}' +
      '.jmb-ck.part{animation:jmbCkOut .35s steps(5) forwards}' +
      '@keyframes jmbCkIn{from{transform:translateY(140%)}to{transform:none}}' +
      '@keyframes jmbCkOut{to{transform:translateY(140%);opacity:0}}' +
      '@keyframes jmbCkFlotte{50%{transform:translateY(-4px)}}' +
      '@media(max-width:520px){.jmb-ck{left:10px;bottom:10px;width:calc(100vw - 20px);font-size:20px}.jmb-ck svg{width:56px;height:56px}}' +
      '@media(prefers-reduced-motion:reduce){.jmb-ck,.jmb-ck svg,.jmb-ck.part{animation:none}}' +
      '@media print{.jmb-ck{display:none}}';
    document.head.appendChild(st);
    var d = document.createElement('div');
    d.className = 'jmb-ck';
    d.setAttribute('role', 'region');
    d.setAttribute('aria-label', 'Information sur les cookies');
    d.innerHTML = '<div class="jmb-ck-haut">' + cookieSVG() + '<h2>PAS DE COOKIES !<span>SAUF CELUI-CI, A CROQUER</span></h2></div>' +
      '<p>Ici, rien n\'est pisté ni revendu. Le site garde juste tes parties et tes réglages sur ton appareil.</p>' +
      '<div class="jmb-ck-bas"><button type="button">MIAM, COMPRIS ▶</button><a href="/mentions-legales/#cookies">En savoir plus</a></div>';
    var bouton = d.querySelector('button');
    bouton.onclick = function () {
      try { localStorage.setItem(CLE, '1'); } catch (e) {}
      bouton.disabled = true;
      var reduit = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduit) { d.remove(); return; }
      // Trois bouchées, puis le bandeau s'en va.
      var etape = 0, t = setInterval(function () {
        etape++;
        if (etape <= 3) d.className = 'jmb-ck m' + etape;
        else { clearInterval(t); d.className = 'jmb-ck m3 part'; setTimeout(function () { d.remove(); }, 380); }
      }, 170);
    };
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', afficher); else afficher();
})();
