// Source: Let's Go Readers worksheet 1, week 2 (letter B), reading "My Balloon" (worksheets/lets-go-readers/lgr-01-letters-a-d/readings.cjs).
// DRAFT TEXT: written by the worksheet chat in the boss's pattern (10 sentences, a different verb each); the boss has not checked it yet.
// Pictures (28 Nov 2026): the red balloon alone is the worksheet's own (art/b/balloon); the girl's five poses and the pop are one ChatGPT
// sheet in the Let's Go Readers chat (design/chatgpt/week2/balloon-sheet-v1.png, cut with tools/greenkey.py into art/balloon/).
// No red, pink or salmon backgrounds: the balloon and the dress are red.
(function () {
  const YOLK = 'bg:#ffd23f', LAV = 'bg:#b9a3e3', BLUE = 'bg:#6fb1e4', MINT = 'bg:#8fd6c0', TEAL = 'bg:#1f8a8a', GRASS = '#4da863', SAND = '#c98a4b', FOREST = '#1f6b4a';
  window.LGR_BOOK = {
    id: 'b-balloon', title: 'My Balloon', cover: ['balloon', 500, 96, 180, 0], draft: true,
    pages: [
      { en: 'I {have} a balloon.', ko: '나는 풍선이 있어요.', scene: [BLUE, ['ground', 0, 410, 72, GRASS], ['balloon-have', 322, 30, 304], ['spark', 680, 120, 1.2]] },
      { en: 'I {blow} up a balloon.', ko: '나는 풍선을 불어요.', scene: [LAV, ['ground', 0, 410, 72, FOREST], ['balloon-blow', 300, 42, 344], ['arcs', 680, 190, 1]] },
      { en: 'A balloon {gets} big.', ko: '풍선이 커져요.', scene: [MINT, ['ground', 0, 420, 62, SAND], ['spark', 180, 130, 1.2], ['spark', 690, 210, 1], ['balloon', 364, 22, 220, 0, 'grow']] },
      { en: 'I {hold} a balloon.', ko: '나는 풍선을 잡아요.', scene: [YOLK, ['ground', 0, 410, 72, GRASS], ['balloon-hold', 316, 36, 316]] },
      { en: 'A balloon {floats} in the air.', ko: '풍선이 공중에 떠요.', scene: [BLUE, ['cloud', 80, 250, 220], ['cloud', 650, 90, 190], ['balloon', 392, 50, 164, 0, 'float']] },
      { en: 'The wind {pushes} the balloon.', ko: '바람이 풍선을 밀어요.', scene: [TEAL, ['cloud', 640, 330, 200], ['lines', 110, 120, 190], ['balloon', 520, 60, 170, 18, 'ride']] },
      { en: 'A balloon {flies} away.', ko: '풍선이 날아가요.', scene: [LAV, ['cloud', 90, 120, 220], ['cloud', 420, 250, 180], ['hill', 60, 370, 820], ['balloon', 720, 40, 74, 14, 'away']] },
      { en: 'I {chase} the balloon.', ko: '나는 풍선을 쫓아가요.', scene: [MINT, ['ground', 0, 410, 72, GRASS], ['lines', 60, 190, 110], ['balloon-chase', 230, 34, 330], ['balloon', 730, 30, 96, 14, 'float']] },
      { en: 'A balloon {pops}!', ko: '풍선이 터져요!', scene: [YOLK, ['ground', 0, 420, 62, SAND], ['balloon-pop', 294, 34, 360, 0, 'shake']] },
      { en: 'I {want} a new balloon.', ko: '나는 새 풍선을 원해요.', scene: [BLUE, ['ground', 0, 410, 72, FOREST], ['balloon-wish', 230, 44, 290], ['balloon', 610, 50, 150, 0, 'float'], ['spark', 780, 90, 1.1]] }
    ],
    activity: { find: [2, 7, 9], own: { en: 'I {hold} my red balloon.', ko: '나는 내 빨간 풍선을 잡아요.' } }
  };
})();
