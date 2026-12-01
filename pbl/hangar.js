/* CHOOSE YOUR AIRSHIP (28 Nov 2026): what the sky coins are for. Clouds (+1) and treasure boxes (+3) give coins; here the child
   buys a different-LOOKING airship with them (user: things added onto the ship looked as if they were floating, so it is a whole ship).
   Five ships: Rainbow (everyone's first), Candy, Royal, Sunset, Snow. The four new ones are the real ship picture re-coloured
   (ChatGPT, GPFIS chat), fitted to the same size, so the crew stand on the deck exactly as before.
   A bought ship is kept for ever; the child can switch between their ships at any time. No stars are used.
   The money and the save live in sky.js (__sky.Shop: list, coins(), owned(k), current(), buy(k), use(k)); this file is only the screen.
   Opens from the "Ships" button in the top bar while flying;  #ships  in the address opens it for checking. No new voice lines. */
window.Hangar = (() => {
  const $ = s => document.querySelector(s), K = () => window.__kit, Shop = () => window.__sky.Shop;
  let el = null, shown = -1, tick = 0;
  function draw() {
    const S = Shop(), have = S.coins(); shown = have;
    el.querySelector('.sheet').innerHTML = `<h1>CHOOSE YOUR AIRSHIP <small>비행선 고르기</small></h1><button class="x">✕</button>` +
      `<div class="purse"><img src="art/coin.png" alt=""><b>${have}</b></div><div class="grid">` +
      S.list.map(([k, en, ko, cost, src]) => { const on = S.current() === k, mine = S.owned(k), can = have >= cost;
        return `<button class="shp${on ? ' on' : mine ? ' mine' : can ? '' : ' no'}" data-k="${k}"><img class="pic" src="${src}" alt=""><b>${en}<small>${ko}</small></b>` +
          `<span class="buy">${on ? 'Flying now ✓' : mine ? 'Fly this one' : `<img src="art/coin.png" alt="">${cost}`}</span>` +
          (!mine && !can ? `<em>${cost - have} more</em>` : '') + `</button>`; }).join('') + `</div>` +
      `<p class="tip"><img src="art/cloud1.png" alt=""> +1 &nbsp;·&nbsp; <img src="art/crate.png" alt=""> +3 &nbsp;·&nbsp; Catch clouds and treasure boxes to earn sky coins <small>구름과 보물 상자를 잡아 코인을 모아요</small></p>`;
    el.querySelector('.x').addEventListener('click', close);
    el.querySelectorAll('.shp').forEach(b => b.addEventListener('click', () => {
      const k = b.dataset.k, S2 = Shop();
      if (S2.current() === k) { K().again(b, 'tap'); K().snd.pop(); return; }
      if (S2.owned(k)) { S2.use(k); K().snd.boing(); draw(); return; }
      if (S2.buy(k)) { draw(); const n = el.querySelector(`.shp[data-k="${k}"]`); if (n) K().again(n, 'new'); return; }
      K().snd.nope(); K().again(b, 'shake');   // not enough coins yet: the card shakes and shows how many more are needed
    }));
  }
  function fit() { if (el) el.style.setProperty('--s', Math.min(1, (K().W() - 60) / 1560).toFixed(3)); }
  function open() {
    if (el || document.body.classList.contains('inroom') || document.body.classList.contains('onisle')) return;
    el = document.createElement('div'); el.id = 'hangar'; el.innerHTML = '<div class="sheet"></div>'; $('#stage').appendChild(el);
    el.addEventListener('pointerdown', e => { e.stopPropagation(); if (e.target === el) close(); });
    fit(); draw(); K().snd.boing(); if (window.Crew) { Crew.hush(); Crew.mute(true); }
    tick = setInterval(() => { if (el && Shop().coins() !== shown) draw(); }, 400);   // the ship can still catch a cloud behind the shop: the coins shown here keep up   // the helpers stay quiet while the shop is open
  }
  function close() { if (!el) return; clearInterval(tick); el.remove(); el = null; K().snd.pop(); if (window.Crew) Crew.mute(false); }
  addEventListener('resize', () => setTimeout(fit, 0));
  addEventListener('DOMContentLoaded', () => { const b = $('#shipbtn'); if (b) b.addEventListener('click', () => el ? close() : open()); });
  addEventListener('load', () => { if (/[#&]ships\b/.test(location.hash)) setTimeout(open, 500); });
  return { open, close };
})();
