/* GPFIS demo child, Start PBL part (24 Nov 2026). Loaded ONLY by gpfis-site/demo/fill.html; the game never loads this file.
   GPDemoFill.pbl()  writes Island 1 · week 1 ("Who am I?") as FINISHED for a child called Mina:
     the video watched, all eight activities done with their answers and stars (six with 3, two with 2), a finished drawing in the
     mirror and a painting on the easel, a voice clip for every "Say it!", the week's Speech Book done and the first place built.
     Weeks 2-4 are left as they are (the month's book stays closed). It does not call GPTrack: fill.html does that afterwards.
   SPLIT IN TWO on 25 Nov (the boss: the sample took too long to open):
     GPDemoFill.pbl()   only the two saves, written at once with no file to wait for. The two drawings are stored as the ADDRESS of
                        their picture file (demo/mirror.webp, demo/easel.webp, read from the Start PBL page's own folder), not as data.
     GPDemoVoice.pbl()  only the six clips into IndexedDB spbl-voice, fetched side by side. Safe to run twice; never touches the saves.
                        Until it has run, "Hear me!" in the book is read by Gerry or Penny instead of the clip.
   GPDemoClear.pbl() removes everything Start PBL keeps on this device (the same as ?reset).
   The pictures and clips are in airship/demo/:
     mirror.webp, easel.webp ... child-style crayon drawings (ChatGPT, GPFIS chat), cut to the two canvas sizes
     voice/<activity>.mp3 ..... Gerry's recorded clip of that sentence where one exists (tablet, easel);
                                the sentences nobody has recorded (mirror and name "My name is Mina.", face, hair, grow, words)
                                are the Windows built-in voice. No paid voice was used. */
(function () {
  const BASE = (document.currentScript && document.currentScript.src || '').replace(/[^/]*$/, '') + 'demo/';
  const PAGES = 'spbl.pages', SHIP = 'spbl.airship';
  const get = k => { try { return JSON.parse(localStorage.getItem(k) || 'null') || {}; } catch (e) { return {}; } };
  const blob = f => fetch(BASE + f).then(r => { if (!r.ok) throw new Error(f + ' ' + r.status); return r.blob(); });
  const db = () => new Promise((res, rej) => { const r = indexedDB.open('spbl-voice', 1); r.onupgradeneeded = () => r.result.createObjectStore('clips'); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
  const NAME = 'Mina';
  // id, the sentence the child said, stars, and what the activity itself saves
  // WEEK 1 FOLLOWS THE WORKSHEET'S EIGHT PAGES since 3 Dec (name, face, hair, grow, words are new; Sam and Lily etc. wait for week 3)
  const WEEK = [['mirror', `My name is ${NAME}.`, 3, { name: NAME }], ['tablet', 'Emma is eight.', 3, {}], ['name', `My name is ${NAME}.`, 3, { name: NAME, n: NAME.length }],
    ['face', 'I have two eyes.', 2, { miss: [2], heard: 'I have to eyes' }], ['hair', 'I have long hair.', 3, { pick: 'long' }], ['grow', 'I am growing!', 3, {}],
    ['words', 'This is me.', 3, { words: ['eyes', 'nose', 'hair'] }], ['easel', 'I like animals.', 2, { like: 'animals', miss: [2], heard: 'I like animal' }]];

  window.GPDemoFill = window.GPDemoFill || {}; window.GPDemoClear = window.GPDemoClear || {}; window.GPDemoVoice = window.GPDemoVoice || {};
  window.GPDemoVoice.pbl = async () => {
    const clips = await Promise.all(WEEK.map(w => blob('voice/' + w[0] + '.mp3')));
    const d = await db();
    await new Promise((res, rej) => { const tx = d.transaction('clips', 'readwrite'), st = tx.objectStore('clips'); WEEK.forEach((w, i) => st.put(clips[i], '1-1-' + w[0])); tx.oncomplete = res; tx.onerror = () => rej(tx.error); });
    d.close();
  };
  window.GPDemoFill.pbl = async () => {
    const draw = { mirror: 'demo/mirror.webp', easel: 'demo/easel.webp', grow: 'demo/baby.webp' }, draw2 = { grow: 'demo/now.webp' };   // addresses inside the Start PBL folder: the mirror, the easel and the book load the picture themselves
    const now = Date.now(), W = { _tv: 1 };
    WEEK.forEach(([id, said, stars, own], i) => { W[id] = Object.assign({}, own, draw[id] ? { draw: draw[id] } : {}, draw2[id] ? { draw2: draw2[id] } : {}, { ok: true, said, stars, voice: 1, at: now - (WEEK.length - i) * 4 * 60000 }); });
    W.book = { ok: true, at: now };
    const P = get(PAGES); P[1] = P[1] || {}; P[1][1] = W; localStorage.setItem(PAGES, JSON.stringify(P));
    const S = Object.assign({ v: 2, stars: 0, built: {}, x: 600, y: 900 }, get(SHIP)); S.v = 2;
    const b = S.built[1] = S.built[1] || []; if (!b.includes(0)) { b.push(0); S.stars = (S.stars || 0) + 5; }   // the first place stands on the island
    localStorage.setItem(SHIP, JSON.stringify(S));
  };
  window.GPDemoClear.pbl = async () => {
    localStorage.removeItem(PAGES); localStorage.removeItem(SHIP);
    // The clips are EMPTIED, not the whole store deleted (25 Nov): deleting waits for every other open Start PBL page to let go of the
    // store, and could then finish late, AFTER the new clips had been put in, wiping them (seen on the live site: six clips gone).
    try { const d = await db(); await new Promise(res => { const tx = d.transaction('clips', 'readwrite'); tx.objectStore('clips').clear(); tx.oncomplete = tx.onerror = tx.onabort = () => res(); }); d.close(); } catch (e) {}
  };
})();
