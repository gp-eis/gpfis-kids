// Source: Let's Go Readers worksheet 1, week 2 (letter B), reading "My Bus" (worksheets/lets-go-readers/lgr-01-letters-a-d/readings.cjs).
// DRAFT TEXT: written by the worksheet chat in the boss's pattern (10 sentences, a different verb each); the boss has not checked it yet.
// Pictures (28 Nov 2026): the bus alone is the worksheet's own (art/b/bus); the bus stop, open door, children, school and the girl with
// her backpack are one ChatGPT sheet in the Let's Go Readers chat (design/chatgpt/week2/bus-sheet-v1.png, cut with tools/greenkey.py
// into art/bus/). No yellow backgrounds (yellow bus). The road is grey.
(function () {
  const LAV = 'bg:#b9a3e3', BLUE = 'bg:#6fb1e4', MINT = 'bg:#8fd6c0', TEAL = 'bg:#1f8a8a', PINK = 'bg:#f7c6d9', SALMON = 'bg:#f6b3a3', LIME = 'bg:#c9e4a8', GRASS = '#4da863', ROAD = '#5c6470';
  window.LGR_BOOK = {
    id: 'b-bus', title: 'My Bus', cover: ['bus', 400, 150, 400, 0], draft: true,
    pages: [
      { en: 'I {see} a bus.', ko: '나는 버스를 봐요.', scene: [MINT, ['ground', 0, 400, 82, ROAD], ['girl', 90, 100, 215], ['bus', 400, 112, 480]] },
      { en: 'A bus {stops} at the bus stop.', ko: '버스가 버스 정류장에 서요.', scene: [BLUE, ['ground', 0, 400, 82, ROAD], ['bus-stop', 194, 36, 560]] },
      { en: 'The door {opens}.', ko: '문이 열려요.', scene: [LAV, ['ground', 0, 400, 82, ROAD], ['bus-door', 194, 40, 560], ['arcs', 770, 150, 1]] },
      { en: 'I {get} on the bus.', ko: '나는 버스에 타요.', scene: [TEAL, ['ground', 0, 420, 62, ROAD], ['bus-geton', 264, 10, 420]] },
      { en: 'I {sit} by the window.', ko: '나는 창가에 앉아요.', scene: [PINK, ['bus-window', 274, 36, 400]] },
      { en: 'A bus {goes} to school.', ko: '버스가 학교에 가요.', scene: [LIME, ['ground', 0, 400, 82, ROAD], ['bus-school', 610, 128, 300], ['bus', 110, 156, 410, 0, 'zoomr']] },
      { en: 'A bus {turns} left.', ko: '버스가 왼쪽으로 돌아요.', scene: [SALMON, ['ground', 0, 400, 82, ROAD], ['arcs', 110, 190, 1], ['bus', 264, 96, 440, -9]] },
      { en: 'A bus {carries} many children.', ko: '버스가 많은 어린이를 태워요.', scene: [BLUE, ['cloud', 720, 50, 190], ['ground', 0, 400, 82, ROAD], ['bus-kids', 204, 50, 500, 0, 'zoomr']] },
      { en: 'I {wave} to my friend.', ko: '나는 친구에게 손을 흔들어요.', scene: [LAV, ['ground', 0, 410, 72, GRASS], ['bus-wavegirl', 240, 66, 248], ['bus-waveboy', 530, 70, 192]] },
      { en: 'I {walk} into my school.', ko: '나는 학교로 걸어 들어가요.', scene: [MINT, ['ground', 0, 410, 72, GRASS], ['bus-school', 470, 50, 400], ['bus-walk', 170, 110, 230, 0, 'hop']] }
    ],
    activity: { find: [1, 5, 8], own: { en: 'A bus {goes} to my school.', ko: '버스가 우리 학교에 가요.' } }
  };
})();
