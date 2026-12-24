// The language this app teaches. Everything the engine (app.js) needs to know about Haitian Creole is here.
(function () {
  // ---- The pronunciation guide, made from the spelling --------------------------------------------
  // Creole is written exactly as it is said: one spelling for each sound, and no silent letters. So the
  // guide is worked out from the spelling, one guide word per Creole word, syllables split by hyphens.
  //   a = ah, e = ay, è = eh, i = ee, o = oh, ò = aw, ou = oo
  //   an, en, on before a consonant or at the end of a word = ahN, ehN, ohN: a vowel through the nose,
  //     and the n itself is not said. konnen is kohN-nehN.
  //   àn, èn, òn = ahn, ehn, awn: a plain vowel and an n you do say
  //   ch = sh, tch = ch, j = zh, y = y, r = a soft r at the back of the mouth, g always hard, s never z
  // The stress is on the last syllable, always, so the guide does not mark it.
  // Words the rules get wrong are in EXCEPT (the whole guide for the word).
  const EXCEPT = { whatsapp: 'waht-sahp', boston: 'baws-tohn', wifi: 'wee-fee', sam: 'sahm' };
  const VOWEL = { ou: 'oo', a: 'ah', e: 'ay', i: 'ee', o: 'oh', u: 'oo', 'è': 'eh', 'ò': 'aw', 'à': 'ah', 'é': 'ay' };
  const NASAL = { an: 'ahN', en: 'ehN', on: 'ohN' };
  const CONS = { tch: 'ch', ch: 'sh', j: 'zh' };
  const isV = x => x in VOWEL || x in NASAL;
  // Consonants that start a syllable together.
  const ONSET = /^([pbtdkgfv][rl]|[a-z]*[wy])$/;

  function guideWord(w0) {
    const w = w0.toLowerCase().replace(/[’']/g, '');
    if (EXCEPT[w]) return EXCEPT[w];
    // 1. The sounds.
    const u = [];
    for (let i = 0; i < w.length;) {
      const two = w.slice(i, i + 2), after = w[i + 2] || '';
      if (two in NASAL && !/[aeiouàèòé]/.test(after)) { u.push(two); i += 2; continue; }
      if (w.startsWith('tch', i)) { u.push('tch'); i += 3; continue; }
      if (two === 'ui') { u.push('w', 'i'); i += 2; continue; }
      if (two === 'ou' || two === 'ch') { u.push(two); i += 2; continue; }
      u.push(w[i]); i += 1;
    }
    // 2. Syllables: a consonant between two vowels starts the next one, and so do pairs like tr and mw.
    const syl = []; let cur = [], k = 0;
    while (k < u.length) {
      if (!isV(u[k])) { cur.push(u[k++]); continue; }
      cur.push(u[k++]);
      const cons = [];
      while (k < u.length && !isV(u[k])) cons.push(u[k++]);
      if (k >= u.length) { cur.push(...cons); break; }
      let keep = Math.max(0, cons.length - 1);
      if (cons.length >= 2 && ONSET.test(cons.slice(-2).join(''))) keep = cons.length - 2;
      cur.push(...cons.slice(0, keep)); syl.push(cur); cur = cons.slice(keep);
    }
    if (cur.length) syl.push(cur);
    return syl.map(s => s.map(x => VOWEL[x] || NASAL[x] || CONS[x] || x).join('')).join('-');
  }

  // For the optional microphone check: browsers have no Creole speech recognition, so French listens and
  // writes French. This folds French spelling towards Creole spelling so that merci can match mèsi.
  const fold = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/qu/g, 'k').replace(/ph/g, 'f').replace(/c(?=[eiy])/g, 's').replace(/ch/g, '#').replace(/c/g, 'k').replace(/#/g, 'ch')
    .replace(/eau|au/g, 'o').replace(/oi/g, 'wa').replace(/tion/g, 'syon').replace(/r(?![aeiouy])/g, '')
    .replace(/(.)\1/g, '$1').replace(/[\s.,!?…'’"«»-]/g, '');

  const api = {
    code: 'ht',
    // Browsers have no Haitian Creole voice and no Haitian Creole speech recognition. French is the
    // nearest they have: it is used only if the recorded audio is missing, and for the optional
    // "check my answer with the microphone".
    bcp47: 'fr-FR',
    name: 'Haitian Creole',
    dir: 'ltr',
    // The two people in every conversation. The male voice is Meta's Haitian Creole voice (MMS); the
    // female voice is the same voice raised in pitch, until native recordings replace them.
    speakers: { male: 'Pyè', female: 'Mari' },
    testPhrase: 'bonjou! kijan ou ye?',
    // Anything that is not part of a word. The apostrophe stays: m'ap and n'ap are one word, as they are said.
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿ'’]/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿ]/,
    // One guide word per Creole word, syllables split by hyphens: kee-zhahN.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    speechNorm: fold,
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-haitian-creole-sync.businessempire767.workers.dev',

    // The guide for a whole text: each word by the rules above (marks like {etidyan|etidyant} stay).
    romanize(text) {
      return text.replace(/[A-Za-zÀ-ÖØ-öø-ÿ’']+/g, w => guideWord(w));
    },

    // Letters › Sounds: which characters of `text` make the sound of the card `it`, so they can stand out
    // and light up: the ch in chat, the an in san.
    //   a vowel: its first place in the word that is not part of ou or of a nose vowel
    //   a nose vowel (an, en, on): only where it is one (not before a vowel)
    //   anything else: everywhere it is, and everywhere its other spellings are (it.also)
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false), s = low.join('');
      const nose = i => /^(an|en|on)(?![aeiouàèò])/.test(s.slice(i));
      if (it.kind === 'vowel' && it.th.length === 1) {
        const v = it.th.toLowerCase();
        let i = low.findIndex((c, k) => c === v && !nose(k) && !(c === 'o' && low[k + 1] === 'u'));
        if (i < 0) i = low.indexOf(v);
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th, ...(it.also || [])].map(x => [...x.toLowerCase()])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
          if (it.kind === 'nasal' && !nose(i)) continue;
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'vowel', nasal: 'nose vowel', plain: 'vowel with an n', consonant: 'spelling' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the seven vowels, the vowels said through the nose, and the spellings that sound different from English, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // Creole has one form for almost everything. Only a few words for people change, written inline:
    //   {etidyan|etidyant}       the speaker's form: male | female
    //   {>Ayisyen|Ayisyèn}       the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. The pronunciation guide uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
