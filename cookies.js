/* Bandeau d'information « cookies » de jmb.cam.
   Le site ne dépose aucun cookie : ce bandeau informe seulement de l'usage du stockage local
   (parties, réglages), qui sert aux fonctions demandées par le visiteur. Il s'affiche une fois. */
(function () {
  var CLE = 'jmb-info-cookies';
  try { if (localStorage.getItem(CLE)) return; } catch (e) { return; }
  function afficher() {
    var st = document.createElement('style');
    st.textContent =
      '.jmb-ck{position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:620px;margin:auto;display:flex;gap:14px;align-items:center;flex-wrap:wrap;' +
      'background:#1b1b1b;color:#f2f2f2;border:4px solid #fff;box-shadow:6px 6px 0 #000;padding:14px 16px;font:16px/1.4 Barlow,system-ui,sans-serif}' +
      '.jmb-ck p{margin:0;flex:1 1 260px}.jmb-ck b{color:#ffd23f}.jmb-ck a{color:#ffd23f}' +
      '.jmb-ck button{font:600 15px Barlow,system-ui,sans-serif;min-height:42px;padding:0 18px;border:0;background:#ffd23f;color:#1b1b1b;cursor:pointer;box-shadow:3px 3px 0 #8a6d00}' +
      '.jmb-ck button:focus-visible,.jmb-ck a:focus-visible{outline:3px solid #6fb8ff;outline-offset:2px}' +
      '@media print{.jmb-ck{display:none}}';
    document.head.appendChild(st);
    var d = document.createElement('div');
    d.className = 'jmb-ck';
    d.setAttribute('role', 'region');
    d.setAttribute('aria-label', 'Information sur les cookies');
    d.innerHTML = '<p>🍪 <b>Pas de cookies ici.</b> Le site garde juste tes parties et tes réglages sur ton appareil, rien n\'est suivi ni revendu. <a href="/mentions-legales/#cookies">En savoir plus</a></p><button type="button">J\'ai compris</button>';
    d.querySelector('button').onclick = function () { try { localStorage.setItem(CLE, '1'); } catch (e) {} d.remove(); };
    document.body.appendChild(d);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', afficher); else afficher();
})();
