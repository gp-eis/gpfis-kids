/* GPFIS shared voice — Penny and Gerry speak with RECORDED clips, so they are heard on every phone
   (the phone's own reading voice is missing in KakaoTalk's browser and on many Korean Android phones:
   the GB Magic Library problem of 12 Nov 2026).

   Voice.say(text, { who: 'penny' | 'gerry', slow, lang })  -> Promise, resolves when the line ends
   Voice.stop()            Voice.mute(true | false)
   onWord (optional, in the options): called with the number of the word being said (0 = first word of text, split on spaces)
   and with -1 when the line ends, so a page can move a highlight along the words. Recorded clips have no word times, so the
   place is worked out from how far the clip has played and how long each word is (pauses after , . ! ?); the phone's own
   voice reports its words where it can, and is timed the same way where it cannot.

   A line's clip is found from the words themselves (Voice.id(text)), so pages need no line numbers:
   voice/<who>/<id>.mp3, listed in voice/clips.js (window.GPCLIPS), made by tools/make_voice.cjs.
   A line with no clip (a number that changes, Korean) falls back to the phone's reading voice.
   Phones only allow sound after a touch: the first tap anywhere switches the player on.
   Right now the clips are the free Windows stand-in voice (voice/made-with.txt); real voices replace the files later. */
(function () {
  const here = (document.currentScript && document.currentScript.src || '').replace(/kit\/voice\.js.*$/, '');
  const norm = t => String(t).toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim();
  const id = t => { let h = 2166136261; for (const c of norm(t)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16).padStart(8, '0'); };
  const PITCH = { penny: 1.4, gerry: 1.15 };
  const a = new Audio(); a.preload = 'auto';
  let muted = false, unlocked = false, done = null;
  let tick = 0, word = null;
  /* Pause (the story's Pause button): while held nothing starts and no time passes for the lit word or the safety timer.
     clock() = time that stands still while held. A clip that was still loading when Pause was pressed stops as soon as it starts. */
  let held = false, heldAt = 0, heldSum = 0; const clock = () => (held ? heldAt : performance.now()) - heldSum;
  a.addEventListener('play', () => { if (held) a.pause(); });
  const finish = () => { tick++; const w = word; word = null; if (w) w(-1); const d = done; done = null; if (d) d(); };
  function follow(text, cb, where) {          // where() = how far through the line we are (0..1), or 'own' while the voice reports its own words
    if (!cb) return; const my = ++tick; word = cb;
    const w = text.trim().split(/\s+/).map(x => x.replace(/[^\w']/g, '').length + 1.5 + (/[.!?…]$/.test(x) ? 5 : /[,;:]$/.test(x) ? 2.5 : 0)), total = w.reduce((x, y) => x + y, 0);
    let last = -1;
    const step = () => { if (my !== tick) return; const f = where();
      if (f !== 'own') { let sum = 0, i = 0; while (i < w.length - 1 && (sum += w[i]) <= f * total) i++; if (i !== last) cb(last = i); }
      requestAnimationFrame(step); };
    step();
  }
  a.onended = finish; a.onerror = finish;
  function unlock() {
    if (unlocked) return; unlocked = true;
    try { a.src = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='; const p = a.play(); if (p) p.catch(() => {}); } catch (e) {}
    try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) {}   // iPhone: play even with the silent switch on
  }
  addEventListener('pointerdown', unlock, true); addEventListener('keydown', unlock, true);
  function synth(text, o) {
    return new Promise(res => {
      if (!('speechSynthesis' in window)) return res();
      const u = new SpeechSynthesisUtterance(text.replace(/×/g, ' times ').replace(/</g, ' less than ').replace(/>/g, ' greater than '));
      u.lang = o.lang || 'en-US'; u.pitch = PITCH[o.who] || 1.3; u.rate = o.rate || (o.slow ? .7 : 1);
      const end = () => { if (o.onWord && word === o.onWord) finish(); res(); }; u.onend = end; u.onerror = end;
      let own = false; const t0 = clock(), est = (350 + text.length * 68) / u.rate;
      u.onboundary = e => { if (e.name && e.name !== 'word') return; own = true; if (word === o.onWord && o.onWord) o.onWord(Math.max(0, u.text.slice(0, e.charIndex).trim().split(/\s+/).filter(Boolean).length)); };
      follow(text, o.onWord, () => own ? 'own' : Math.min(.999, (clock() - t0) / est));
      speechSynthesis.cancel(); speechSynthesis.speak(u); if (held) speechSynthesis.pause();
      const guard = setInterval(() => { if (clock() - t0 > 900 + text.length * 110) { clearInterval(guard); res(); } }, 200); u.addEventListener('end', () => clearInterval(guard));   // never hang on a silent phone
    });
  }
  const V = window.Voice = {
    id, norm,
    has(text, who = 'penny') { const c = (window.GPCLIPS || {})[who]; return !!(c && c[id(text)]); },
    stop() { if (held) { heldSum += performance.now() - heldAt; held = false; } try { a.pause(); } catch (e) {} if ('speechSynthesis' in window) speechSynthesis.cancel(); finish(); },
    mute(m) { muted = !!m; if (muted) V.stop(); },
    pause() { if (!held) { held = true; heldAt = performance.now(); } try { a.pause(); } catch (e) {} if ('speechSynthesis' in window) speechSynthesis.pause(); },      // the line stays where it is (the story's Pause button)
    resume() { if (held) { heldSum += performance.now() - heldAt; held = false; } if ('speechSynthesis' in window) speechSynthesis.resume(); if (done && a.src && a.paused && !a.ended) { const p = a.play(); if (p) p.catch(() => {}); } },
    say(text, o = {}) {
      V.stop(); if (muted || !text) return Promise.resolve();
      const who = o.who || 'penny';
      if ((o.lang || 'en-US') !== 'en-US' || !V.has(text, who)) return synth(text, { ...o, who });
      return new Promise(res => {
        done = res; a.src = here + 'voice/' + who + '/' + id(text) + '.mp3'; a.playbackRate = o.rate || (o.slow ? .78 : 1);   // rate (optional): the story's three speeds
        follow(text, o.onWord, () => a.duration ? Math.min(.999, a.currentTime / a.duration) : 0);
        const p = a.play(); if (p) p.catch(() => { if (held) return;   /* Pause came while the clip was loading: resume() plays it */
          done = null; synth(text, { ...o, who }).then(res); });
      });
    },
  };
})();
