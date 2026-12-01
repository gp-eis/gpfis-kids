// The reading sets of Ruby · 1: "My A Book", "My B Book" ... one for each week / letter. Shared by the shelf, every ending page and
// the Speak, Grammar and Speaking Book lists (they use the pictures and colours for their reading cards).
// The file keeps its first name (set-a.js) because many pages load it; since 28 Nov 2026 it holds every letter.
// window.LGR_SET = the set this page is about, picked from the address: ?set=b, or a reading (?b=b-ball, ?r=b-ball), or a week (?w=2).
// soon: true = the book is not made yet (the shelf shows its card without a link).
(function () {
  const SETS = {
    a: { name: 'My A Book', letter: 'A', books: [
      { id: 'a-airplane', word: 'airplane', title: 'My Airplane', img: 'plane', color: '#1f8a8a' },
      { id: 'a-alligator', word: 'alligator', title: 'My Alligator', img: 'alligator', color: '#ffd23f' },
      { id: 'a-ant', word: 'ant', title: 'My Ant', img: 'ant', color: '#8fd6c0' },
      { id: 'a-apple', word: 'apple', title: 'My Apple', img: 'apple', color: '#6fb1e4' },
      { id: 'a-arrow', word: 'arrow', title: 'My Arrow', img: 'arrow', color: '#b9a3e3' },
      { id: 'a-ax', word: 'ax', title: 'My Ax', img: 'ax', color: '#f6b3a3' } ] },
    // week 2. Card colours chosen against each picture: red ball on teal, red balloon on blue, purple bat on yellow, wooden bed on
    // salmon, blue bird on mint, yellow bus on lavender.
    b: { name: 'My B Book', letter: 'B', books: [
      { id: 'b-ball', word: 'ball', title: 'My Ball', img: 'ball', color: '#1f8a8a' },
      { id: 'b-balloon', word: 'balloon', title: 'My Balloon', img: 'balloon', color: '#6fb1e4' },
      { id: 'b-bat', word: 'bat', title: 'My Bat', img: 'bat', color: '#ffd23f' },
      { id: 'b-bed', word: 'bed', title: 'My Bed', img: 'bed', color: '#f6b3a3' },
      { id: 'b-bird', word: 'bird', title: 'My Bird', img: 'bird', color: '#8fd6c0' },
      { id: 'b-bus', word: 'bus', title: 'My Bus', img: 'bus', color: '#b9a3e3' } ] }
  };
  const Q = new URLSearchParams(location.search), one = Q.get('b') || Q.get('r') || '', wk = +Q.get('w') || 0;
  const L = (Q.get('set') || one[0] || 'abcd'[wk - 1] || 'a').toLowerCase();
  window.LGR_SETS = SETS; window.LGR_SET = SETS[L] || SETS.a;
})();
