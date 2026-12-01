// Source: Let's Go Readers worksheet 1, week 2 (letter B), reading "My Bat" (worksheets/lets-go-readers/lgr-01-letters-a-d/readings.cjs).
// DRAFT TEXT: written by the worksheet chat in the boss's pattern (10 sentences, a different verb each); the boss has not checked it yet.
// Pictures (28 Nov 2026): the bat with open wings is the worksheet's own (art/b/bat); the other poses, the cave and the girl with the bat
// are one ChatGPT sheet in the Let's Go Readers chat (design/chatgpt/week2/bat-sheet-v1.png, cut with tools/greenkey.py into art/bat/).
// No lavender backgrounds (the bat is purple). Night pages are dark blue with a moon. The bat's eyes are closed only on "sleeps".
(function () {
  const YOLK = 'bg:#ffd23f', BLUE = 'bg:#6fb1e4', MINT = 'bg:#8fd6c0', TEAL = 'bg:#1f8a8a', SALMON = 'bg:#f6b3a3', NIGHT = 'bg:#1f3a5f', DUSK = 'bg:#3d3f7a', GRASS = '#4da863', SAND = '#c98a4b';
  window.LGR_BOOK = {
    id: 'b-bat', title: 'My Bat', cover: ['bat', 400, 150, 400, 0], draft: true,
    pages: [
      { en: 'I {see} a bat.', ko: '나는 박쥐를 봐요.', scene: [MINT, ['ground', 0, 410, 72, GRASS], ['girl', 120, 106, 215], ['bat', 480, 90, 350, 0, 'float']] },
      { en: 'A bat {lives} in a cave.', ko: '박쥐는 동굴에 살아요.', scene: [YOLK, ['ground', 0, 400, 82, SAND], ['bat-cave', 90, 62, 520], ['bat-fly', 660, 110, 220, 0, 'float']] },
      { en: 'A bat {sleeps} in the day.', ko: '박쥐는 낮에 자요.', scene: [BLUE, ['sun', 740, 50, 120], ['cloud', 80, 110, 210], ['bat-sleep', 349, 0, 250]] },
      { en: 'A bat {hangs} upside down.', ko: '박쥐는 거꾸로 매달려요.', scene: [TEAL, ['bat-hang', 284, 0, 380], ['arcs', 700, 250, 1]] },
      { en: 'A bat {wakes} up at night.', ko: '박쥐는 밤에 일어나요.', scene: [NIGHT, ['sun', 730, 50, 120], ['spark', 110, 80, 1], ['spark', 250, 300, .8], ['bat', 264, 110, 420, 0, 'hop']] },
      { en: 'A bat {flies} in the dark.', ko: '박쥐는 어둠 속을 날아요.', scene: [DUSK, ['spark', 90, 60, .9], ['spark', 720, 320, .9], ['lines', 90, 200, 120], ['bat-fly', 280, 100, 460, 0, 'zoomr']] },
      { en: 'A bat {flaps} its wings.', ko: '박쥐는 날개를 퍼덕여요.', scene: [SALMON, ['lines-down', 130, 150], ['lines-down', 730, 150], ['bat-flap', 254, 100, 440, 0, 'flap']] },
      { en: 'A bat {eats} bugs.', ko: '박쥐는 벌레를 먹어요.', scene: [MINT, ['spark', 760, 90, 1.1], ['bat-eat', 244, 80, 460]] },
      { en: 'A bat {hears} very well.', ko: '박쥐는 아주 잘 들어요.', scene: [YOLK, ['arcs', 130, 190, 1], ['arcs', 700, 190, 1], ['bat-hear', 304, 132, 340]] },
      { en: 'I {like} the little bat.', ko: '나는 작은 박쥐가 좋아요.', scene: [BLUE, ['ground', 0, 420, 62, GRASS], ['bat-girl', 274, 24, 400], ['heart', 150, 110, 1], ['heart', 790, 90, 1.1], ['heart', 190, 300, .8], ['heart', 760, 300, .8]] }
    ],
    activity: { find: [3, 5, 7], own: { en: 'A bat {flies} at night.', ko: '박쥐는 밤에 날아요.' } }
  };
})();
