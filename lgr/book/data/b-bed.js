// Source: Let's Go Readers worksheet 1, week 2 (letter B), reading "My Bed" (worksheets/lets-go-readers/lgr-01-letters-a-d/readings.cjs).
// DRAFT TEXT: written by the worksheet chat in the boss's pattern (10 sentences, a different verb each); the boss has not checked it yet.
// Pictures (28 Nov 2026): the bed alone is the worksheet's own (art/b/bed); the girl and Mom with the bed, the teddy hug and the dream
// cloud are one ChatGPT sheet in the Let's Go Readers chat (design/chatgpt/week2/bed-sheet-v1.png, cut with tools/greenkey.py into art/bed/).
// No blue, yellow or orange backgrounds behind the bed (blue blanket, yellow pillow, orange wood). Eyes are closed only on
// "close my eyes", "sleep" and "dream".
(function () {
  const YOLK = 'bg:#ffd23f', LAV = 'bg:#b9a3e3', MINT = 'bg:#8fd6c0', TEAL = 'bg:#1f8a8a', PINK = 'bg:#f7c6d9', LIME = 'bg:#c9e4a8', NIGHT = 'bg:#1f3a5f', DUSK = 'bg:#3d3f7a', PLUM = 'bg:#5b4a9c',
    FLOOR = '#f3e3c0', RUG = '#7fbfae', DARK = '#16294a', DEEP = '#3b2f6e';
  window.LGR_BOOK = {
    id: 'b-bed', title: 'My Bed', cover: ['bed', 430, 110, 330, 0], draft: true,
    pages: [
      { en: 'I {have} a bed.', ko: '나는 침대가 있어요.', scene: [MINT, ['ground', 0, 410, 72, FLOOR], ['girl', 120, 110, 215], ['bed', 470, 70, 400]] },
      { en: 'I {make} my bed.', ko: '나는 침대를 정리해요.', scene: [LAV, ['ground', 0, 410, 72, FLOOR], ['bed-make', 244, 44, 460]] },
      { en: 'I {jump} on my bed.', ko: '나는 침대 위에서 뛰어요.', scene: [TEAL, ['ground', 0, 420, 62, FLOOR], ['lines-down', 190, 110], ['lines-down', 680, 110], ['bed-jump', 324, 14, 300]] },
      { en: 'Mom {reads} me a book.', ko: '엄마가 나에게 책을 읽어 줘요.', scene: [PINK, ['ground', 0, 420, 62, RUG], ['bed-read', 284, 14, 380]] },
      { en: 'I {hug} my teddy bear.', ko: '나는 곰 인형을 안아요.', scene: [YOLK, ['ground', 0, 410, 72, RUG], ['bed-hug', 329, 40, 290], ['heart', 190, 130, 1], ['heart', 740, 110, 1.1]] },
      { en: 'I {lie} in my bed.', ko: '나는 침대에 누워요.', scene: [LIME, ['ground', 0, 420, 62, FLOOR], ['bed-lie', 289, 24, 370]] },
      { en: 'I {close} my eyes.', ko: '나는 눈을 감아요.', scene: [DUSK, ['spark', 110, 80, 1], ['spark', 760, 120, .9], ['bed-close', 264, 53, 420]] },
      { en: 'I {sleep} in my bed.', ko: '나는 침대에서 자요.', scene: [NIGHT, ['sun', 750, 40, 110], ['spark', 110, 90, 1], ['ground', 0, 420, 62, DARK], ['bed-sleep', 294, 44, 360]] },
      { en: 'I {dream} sweet dreams.', ko: '나는 달콤한 꿈을 꿔요.', scene: [PLUM, ['ground', 0, 430, 52, DEEP], ['bed-sleep', 110, 180, 240], ['bed-dream', 440, 50, 400, 0, 'float']] },
      { en: 'I {love} my soft bed.', ko: '나는 내 포근한 침대를 사랑해요.', scene: [LAV, ['ground', 0, 410, 72, RUG], ['bed', 90, 80, 390], ['girl', 600, 110, 215, 0, 'hop'], ['heart', 500, 70, 1], ['heart', 850, 90, .9], ['heart', 520, 300, .8]] }
    ],
    activity: { find: [2, 4, 7], own: { en: 'I {sleep} in my soft bed.', ko: '나는 내 포근한 침대에서 자요.' } }
  };
})();
