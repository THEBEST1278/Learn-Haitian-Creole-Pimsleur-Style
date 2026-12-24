// Haitian Creole has no tones, so the engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that
// differ in one sound an English speaker easily mixes up, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[Creole, pronunciation, meaning], ...] }  (pronunciation made from the
//   spelling, app/lang.js)
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];
  const SOUNDS = [
    { key: 'open-1', kind: 'open', title: 'e or è', words: [W('se', 'is'), W('sè', 'sister')] },
    { key: 'open-2', kind: 'open', title: 'e or è', words: [W('pe', 'to hush'), W('pè', 'afraid')] },
    { key: 'open-3', kind: 'open', title: 'o or ò', words: [W('po', 'skin'), W('pò', 'port')] },
    { key: 'open-4', kind: 'open', title: 'o or ò', words: [W('bo', 'to kiss'), W('bò', 'side')] },
    { key: 'nose-1', kind: 'nose', title: 'o or on', words: [W('bo', 'to kiss'), W('bon', 'good')] },
    { key: 'nose-2', kind: 'nose', title: 'a or an', words: [W('sa', 'that'), W('san', 'hundred; without')] },
    { key: 'nose-3', kind: 'nose', title: 'e or en', words: [W('pe', 'to hush'), W('pen', 'bread')] },
    { key: 'nose-4', kind: 'nose', title: 'è or en', words: [W('vè', 'a glass'), W('ven', 'twenty')] },
    { key: 'nose-5', kind: 'nose', title: 'an or on', words: [W('san', 'hundred; without'), W('son', 'sound')] },
    { key: 'cons-1', kind: 'cons', title: 'ch or j', words: [W('chou', 'cabbage'), W('jou', 'day')] },
    { key: 'cons-2', kind: 'cons', title: 'r or w', words: [W('ri', 'to laugh'), W('wi', 'yes')] },
    { key: 'cons-3', kind: 'cons', title: 'ou or o', words: [W('tou', 'also'), W('to', 'rate')] },
  ];
  const KINDS = { open: 'With or without the accent', nose: 'Through the nose', cons: 'ch, j, r, w, ou' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
