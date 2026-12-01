// Source: Let's Go Readers worksheet 1, week 2 (letter B), reading "My Bird" (worksheets/lets-go-readers/lgr-01-letters-a-d/readings.cjs).
// DRAFT TEXT: written by the worksheet chat in the boss's pattern (10 sentences, a different verb each); the boss has not checked it yet.
// Pictures (28 Nov 2026): the bird alone is the worksheet's own (art/b/bird); the nine poses are one ChatGPT sheet in the Let's Go
// Readers chat (design/chatgpt/week2/bird-sheet-v1.png, cut with tools/gridcut.py into art/bird/). The music notes are drawn in code.
// No blue or yellow backgrounds (blue bird, yellow tummy). The bird's eyes are closed only on "sleeps".
(function () {
  const LAV = 'bg:#b9a3e3', MINT = 'bg:#8fd6c0', TEAL = 'bg:#1f8a8a', PINK = 'bg:#f7c6d9', SALMON = 'bg:#f6b3a3', LIME = 'bg:#c9e4a8', CREAM = 'bg:#f3e3c0', NIGHT = 'bg:#1f3a5f', GRASS = '#4da863', SAND = '#c98a4b';
  window.LGR_BOOK = {
    id: 'b-bird', title: 'My Bird', cover: ['bird', 440, 120, 270, 0], draft: true,
    pages: [
      { en: 'I {see} a bird.', ko: '나는 새를 봐요.', scene: [MINT, ['ground', 0, 410, 72, GRASS], ['girl', 120, 106, 215], ['bird', 540, 172, 250], ['spark', 800, 110, 1.1]] },
      { en: 'A bird {sits} in a tree.', ko: '새가 나무에 앉아요.', scene: [SALMON, ['bird-sit', 174, 40, 600]] },
      { en: 'A bird {sings} a song.', ko: '새가 노래를 불러요.', scene: [PINK, ['ground', 0, 410, 72, GRASS], ['bird-sing', 250, 90, 330], ['notes', 560, 150, 1]] },
      { en: 'A bird {spreads} its wings.', ko: '새가 날개를 펴요.', scene: [TEAL, ['ground', 0, 420, 62, SAND], ['bird-spread', 264, 54, 420]] },
      { en: 'A bird {flies} in the sky.', ko: '새가 하늘을 날아요.', scene: [LAV, ['cloud', 80, 70, 220], ['cloud', 660, 300, 200], ['lines', 110, 250, 110], ['bird-fly', 300, 90, 360, 0, 'zoomr']] },
      { en: 'A bird {finds} a worm.', ko: '새가 벌레를 찾아요.', scene: [MINT, ['ground', 0, 400, 82, SAND], ['bird-find', 214, 94, 520], ['spark', 760, 190, 1]] },
      { en: 'A bird {eats} the worm.', ko: '새가 벌레를 먹어요.', scene: [LIME, ['ground', 0, 400, 82, SAND], ['bird-eat', 274, 108, 400]] },
      { en: 'A bird {makes} a nest.', ko: '새가 둥지를 만들어요.', scene: [CREAM, ['ground', 0, 410, 72, GRASS], ['bird-make', 194, 80, 560]] },
      { en: 'A bird {lays} an egg.', ko: '새가 알을 낳아요.', scene: [SALMON, ['bird-lay', 254, 60, 440], ['spark', 730, 110, 1.2], ['spark', 150, 230, 1]] },
      { en: 'A bird {sleeps} in the nest.', ko: '새가 둥지에서 자요.', scene: [NIGHT, ['sun', 750, 40, 110], ['spark', 110, 90, 1], ['spark', 200, 330, .8], ['bird-sleep', 264, 90, 420]] }
    ],
    activity: { find: [2, 4, 7], own: { en: 'A bird {sings} in the tree.', ko: '새가 나무에서 노래해요.' } }
  };
})();
