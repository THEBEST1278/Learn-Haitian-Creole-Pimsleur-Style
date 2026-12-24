// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [word, pronunciation (null: made from the Creole spelling), meaning]
//   note:  optional; the story behind it, or other words built the same way
// Most Creole words came from French, spoken in West African ways and heard, not read: so French "the
// rain" became one word, lapli. The grammar, the little words before the verb, is Creole's own.
window.ETYMOLOGY = {
  'Ayiti': { en: 'Haiti', parts: [['Ayiti', null, 'land of high mountains (Taíno)']], note: 'The name the Taíno people gave the island. After independence in 1804, the founders took it back.' },
  'bonswa': { en: 'good afternoon, good evening', parts: [['bon', null, 'good'], ['swa', null, 'evening (French soir)']] },
  'bonjou': { en: 'hello, good morning', parts: [['bon', null, 'good'], ['jou', null, 'day']] },
  'kijan': { en: 'how', parts: [['ki', null, 'which'], ['jan', null, 'way, manner']], note: 'Which way? Ki makes most question words.' },
  'kisa': { en: 'what', parts: [['ki', null, 'which'], ['sa', null, 'that']] },
  'kilè': { en: 'when', parts: [['ki', null, 'which'], ['lè', null, 'hour, time']], note: 'Lè on its own is when, in the middle of a sentence: lè mwen rive, when I arrive.' },
  'poukisa': { en: 'why', parts: [['pou', null, 'for'], ['ki', null, 'which'], ['sa', null, 'that']], note: 'For what?' },
  'orevwa': { en: 'goodbye', parts: [['o', null, 'to the (French au)'], ['revwa', null, 'seeing again (French revoir)']] },
  'souple': { en: 'please', parts: [["s'il vous plaît", 'seel voo PLEH', 'if it pleases you (French)']], note: 'Three French words worn down to one.' },
  'dekwa': { en: 'in pa dekwa: you are welcome', parts: [['de', null, 'of'], ['kwa', null, 'what (French quoi)']], note: 'Pa dekwa: nothing to thank me for.' },
  'anpil': { en: 'a lot, very', parts: [['an', null, 'in'], ['pil', null, 'a pile']], note: 'In a pile. You can say it twice for even more: anpil anpil.' },
  'mezanmi': { en: 'oh my!', parts: [['mez', null, 'my (French mes)'], ['zanmi', null, 'friends']], note: 'My friends! Said at anything surprising.' },
  'zanmi': { en: 'friend', parts: [['z', null, 'the end of French les'], ['anmi', null, 'friends (French amis)']], note: 'In French the s of les slides onto the next word: les amis is le-zami. Creole kept the z.' },
  'zwazo': { en: 'bird', parts: [['z', null, 'the end of French les'], ['wazo', null, 'birds (French oiseaux)']], note: 'The same z as in zanmi.' },
  'dlo': { en: 'water', parts: [['d', null, 'some (French de)'], ['lo', null, "the water (French l'eau)"]], note: 'Some water, all in one word.' },
  'diri': { en: 'rice', parts: [['di', null, 'some (French du)'], ['ri', null, 'rice (French riz)']] },
  'lapli': { en: 'rain', parts: [['la', null, 'the (French)'], ['pli', null, 'rain (French pluie)']], note: 'The French the is stuck inside, so the rain is lapli a.' },
  'legliz': { en: 'church', parts: [['l', null, 'the (French)'], ['egliz', null, 'church']] },
  'lekòl': { en: 'school', parts: [['l', null, 'the (French)'], ['ekòl', null, 'school']] },
  'lakay': { en: 'home', parts: [['la', null, 'the (French)'], ['kay', null, 'house']], note: 'Kay is a house; lakay is home.' },
  'lafyèv': { en: 'fever', parts: [['la', null, 'the (French)'], ['fyèv', null, 'fever']] },
  'lanmè': { en: 'sea', parts: [['la', null, 'the (French)'], ['mè', null, 'sea (French mer)']] },
  'lapolis': { en: 'police', parts: [['la', null, 'the (French)'], ['polis', null, 'police']] },
  'labank': { en: 'bank', parts: [['la', null, 'the (French)'], ['bank', null, 'bank']] },
  'lopital': { en: 'hospital', parts: [['l', null, 'the (French)'], ['opital', null, 'hospital']] },
  'Ozetazini': { en: 'the United States', parts: [['oz', null, 'in the (French aux)'], ['eta', null, 'states'], ['zini', null, 'united (French unis)']] },
  'Okap': { en: 'Cap-Haïtien', parts: [['o', null, 'at the (French au)'], ['kap', null, 'cape']], note: 'At the Cape.' },
  'Pòtoprens': { en: 'Port-au-Prince', parts: [['pò', null, 'port'], ['o', null, 'of the'], ['prens', null, 'prince']] },
  'Bondye': { en: 'God', parts: [['bon', null, 'good'], ['dye', null, 'God (French Dieu)']], note: 'The good God, always in one word. So Bondye bon says good twice.' },
  'taptap': { en: 'tap-tap, a shared pickup or bus', parts: [['tap', null, 'a tap'], ['tap', null, 'a tap']], note: 'Tap tap on the side, and the driver stops.' },
  'granmè': { en: 'grandmother', parts: [['gran', null, 'grand, big'], ['mè', null, 'mother (French mère)']] },
  'granpè': { en: 'grandfather', parts: [['gran', null, 'grand, big'], ['pè', null, 'father (French père)']] },
  'edmi': { en: 'half past', parts: [['e', null, 'and'], ['dmi', null, 'half (French demi)']], note: 'And half. In the same way, eka is and a quarter.' },
  'boule': { en: 'to burn; doing great', parts: [['brûler', 'brew-LAY', 'to burn (French)']], note: "N'ap boule: we're burning, we're on fire." },
  'bagay': { en: 'thing', parts: [['bagage', 'bah-GAHZH', 'baggage (French)']], note: 'From baggage to things of any kind: yon bagay, something; tout bagay, everything; bèl bagay, great!' },
  'gade': { en: 'to look, to watch', parts: [['garder', 'gar-DAY', 'to keep, to guard (French)']], note: 'From keeping watch to watching.' },
  'kanpe': { en: 'to stand, to stop', parts: [['camper', 'kahn-PAY', 'to set up camp (French)']], note: 'An old sailor and soldier word.' },
  'anmwe': { en: 'help!', parts: [['à moi', 'ah MWAH', 'to me! (French)']], note: 'To me! What you shout so that people come running.' },
  'talè': { en: 'in a moment; a moment ago', parts: [['tou', null, 'all'], ['a', null, 'at'], ['lè', null, 'the hour']], note: "French tout à l'heure, said fast." },
  'byenveni': { en: 'welcome', parts: [['byen', null, 'well'], ['veni', null, 'come']], note: 'Well come, exactly like the English word.' },
};

// Word families: pieces that come back again and again.
window.ROOTS = [
  { root: 'ki', en: 'which, what', note: 'Ki plus a word makes a question.', words: [['kijan', null, 'how (which way)'], ['kisa', null, 'what'], ['kilè', null, 'when (which hour)'], ['ki moun', null, 'who (which person)'], ['ki kote', null, 'where (which side)']] },
  { root: "'ap", en: 'doing it now', note: 'Mwen, ou, li, nou and yo shrink in front of ap. The short forms are said as one word.', words: [["m'ap", null, "I'm (doing)"], ["w'ap", null, "you're (doing)"], ["l'ap", null, "he's, she's (doing)"], ["n'ap", null, "we're (doing)"], ["y'ap", null, "they're (doing)"]] },
  { root: 'la-, l-', en: 'French "the", stuck on', note: 'It means nothing any more: it is simply part of the word.', words: [['lapli', null, 'rain'], ['lanmè', null, 'sea'], ['lekòl', null, 'school'], ['legliz', null, 'church'], ['lakay', null, 'home']] },
  { root: 'z-', en: 'French les, stuck on', words: [['zanmi', null, 'friend'], ['zwazo', null, 'bird'], ['zorèy', null, 'ear'], ['zetwal', null, 'star'], ['zonyon', null, 'onion']] },
  { root: '-syon', en: 'English -tion', note: 'Change -tion to -syon and you can often guess the word.', words: [['felisitasyon', null, 'congratulations'], ['rezèvasyon', null, 'reservation'], ['nasyon', null, 'nation'], ['edikasyon', null, 'education'], ['kesyon', null, 'question']] },
  { root: '-è', en: 'English -er, -or', note: 'The person who does it.', words: [['doktè', null, 'doctor'], ['pwofesè', null, 'teacher, professor'], ['chantè', null, 'singer'], ['dansè', null, 'dancer'], ['vandè', null, 'seller']] },
  { root: 'pw = pr', en: 'English pr', note: 'After p, a French or English r often turned into w.', words: [['pwoblèm', null, 'problem'], ['pwogram', null, 'program'], ['pwomès', null, 'promise'], ['pwofesè', null, 'professor, teacher'], ['pwochèn', null, 'next (approaching)']] },
  { root: '-yen, -yèn', en: 'English -an, -ian', note: 'A man ends in -yen, through the nose. A woman ends in -yèn, with an n you say.', words: [['Ayisyen', null, 'a Haitian man'], ['Ayisyèn', null, 'a Haitian woman'], ['Kanadyen', null, 'a Canadian man'], ['Kanadyèn', null, 'a Canadian woman'], ['Dominikèn', null, 'a Dominican woman']] },
  { root: 'pa', en: 'not', note: 'One little word for every kind of no. It always comes first.', words: [['pa', null, 'not'], ['pap', null, "won't, not doing"], ['poko', null, 'not yet'], ['pa janm', null, 'never'], ['pa anyen', null, 'nothing']] },
  { root: 'men', en: 'three words in one', note: 'They sound the same. The sentence tells you which one it is.', words: [['men', null, 'but'], ['men li', null, 'here it is'], ['men mwen', null, 'my hand']] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0].replace(/^-|-$/g, ''));
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
