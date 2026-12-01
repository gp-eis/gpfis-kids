// Source: Let's Go Readers worksheet 1, week 2 (letter B), reading "My Ball" (worksheets/lets-go-readers/lgr-01-letters-a-d/readings.cjs).
// DRAFT TEXT: written by the worksheet chat in the boss's pattern (10 sentences, a different verb each); the boss has not checked it yet.
// Pictures (28 Nov 2026): the red ball is the worksheet's own (art/b/ball); the six poses of the girl and the boy WITH the ball are one
// ChatGPT sheet in the Let's Go Readers chat (design/chatgpt/week2/ball-sheet-v1.png, cut with tools/greenkey.py into art/ball/).
// Each child really holds / kicks / hits the ball (user's rule: a person never just stands beside the thing). Eyes open on every page.
(function () {
  const YOLK = 'bg:#ffd23f', LAV = 'bg:#b9a3e3', BLUE = 'bg:#6fb1e4', MINT = 'bg:#8fd6c0', TEAL = 'bg:#1f8a8a', GRASS = '#4da863', SAND = '#c98a4b', FOREST = '#1f6b4a';
  window.LGR_BOOK = {
    id: 'b-ball', title: 'My Ball', cover: ['ball', 324, 150, 300, 0], draft: true,
    pages: [
      { en: 'I {see} a ball.', ko: '나는 공을 봐요.', scene: [MINT, ['ground', 0, 400, 82, GRASS], ['girl', 120, 96, 215], ['ball', 560, 208, 196], ['spark', 770, 150, 1.2]] },
      { en: 'I {kick} a ball.', ko: '나는 공을 차요.', scene: [BLUE, ['ground', 0, 400, 82, GRASS], ['ball-kick', 250, 62, 370], ['lines', 690, 250, 120]] },
      { en: 'A ball {rolls} on the grass.', ko: '공이 잔디 위를 굴러가요.', scene: [YOLK, ['ground', 0, 330, 152, GRASS], ['lines', 150, 200, 150], ['ball', 400, 150, 220, 0, 'zoom']] },
      { en: 'I {throw} a ball.', ko: '나는 공을 던져요.', scene: [LAV, ['ground', 0, 410, 72, GRASS], ['ball-throw', 330, 28, 268], ['arcs', 620, 120, 1]] },
      { en: 'My friend {catches} the ball.', ko: '내 친구가 공을 잡아요.', scene: [MINT, ['ground', 0, 410, 72, SAND], ['ball-catch', 355, 32, 228], ['spark', 610, 110, 1.3], ['spark', 230, 190, 1]] },
      { en: 'A ball {bounces} up and down.', ko: '공이 위아래로 통통 튀어요.', scene: [BLUE, ['ground', 0, 400, 82, SAND], ['lines-down', 300, 110], ['lines-down', 560, 150], ['ball', 370, 150, 210, 0, 'hop']] },
      { en: 'I {hit} the ball.', ko: '나는 공을 쳐요.', scene: [YOLK, ['ground', 0, 405, 77, GRASS], ['ball-hit', 240, 46, 400], ['spark', 660, 150, 1.3]] },
      { en: 'The ball {goes} far.', ko: '공이 멀리 가요.', scene: [TEAL, ['cloud', 90, 70, 210], ['cloud', 300, 205, 170], ['hill', 60, 330, 820], ['lines', 560, 82, 110], ['ball', 700, 60, 96, 0, 'float']] },
      { en: 'We {play} with a ball.', ko: '우리는 공을 가지고 놀아요.', scene: [LAV, ['ground', 0, 405, 77, FOREST], ['ball-both', 275, 44, 392, 0, 'hop']] },
      { en: 'I {love} my red ball.', ko: '나는 내 빨간 공을 사랑해요.', scene: [MINT, ['ground', 0, 420, 62, GRASS], ['ball-hug', 334, 62, 276], ['heart', 150, 120, 1], ['heart', 760, 90, 1.1], ['heart', 230, 300, .8], ['heart', 720, 290, .8]] }
    ],
    activity: { find: [1, 3, 4], own: { en: 'I {kick} my red ball.', ko: '나는 내 빨간 공을 차요.' } }
  };
})();
