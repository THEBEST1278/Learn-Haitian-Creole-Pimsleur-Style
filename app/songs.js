// Songs for the Song tab. Only songs whose words are free to use: traditional Haitian songs (public
// domain), a round everyone knows put into Creole for this course, and a Bible verse in our own words.
// (A modern song needs its writer's permission; one without it can still be "words only", with
// sections: [], teaching its vocabulary while the lyrics are read at the source.)
//   sections: lines of th (Creole; spaces mark the pieces used for reverse building), en (meaning),
//             gloss: [English, Creole] pairs in English order, so the meaning lights up word by word.
//             rom is left out: it is made from the spelling (app/lang.js: romanize).
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// Traditional songs are sung with small differences from place to place; these are common versions.
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const Ln = (th, en, gloss) => ({ th, en, gloss });
window.SONGS = [
  {
    id: 'fre-jak',
    title: 'Frè Jak',
    titleEn: 'Brother John',
    artist: 'Traditional · a children\'s round',
    source: yt('Frè Jak kreyòl ayisyen chante timoun'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'You already know the tune: Frère Jacques, Are you sleeping, Brother John? Here it is in Creole. The easiest place to start.',
    sections: [
      { name: 'Song', lines: [
        Ln('frè Jak, frè Jak', 'Brother John, Brother John', [['Brother', 'frè'], ['John', 'Jak']]),
        Ln('w\'ap dòmi? w\'ap dòmi?', 'are you sleeping? are you sleeping?', [['are you', 'w\'ap'], ['sleeping', 'dòmi']]),
        Ln('klòch yo ap sonnen, klòch yo ap sonnen', 'the bells are ringing, the bells are ringing', [['the', 'yo'], ['bells', 'klòch'], ['are', 'ap'], ['ringing', 'sonnen']]),
        Ln('ding, dang, dong, ding, dang, dong', 'ding, dang, dong', [['ding', 'ding'], ['dang', 'dang'], ['dong', 'dong']]),
      ] },
    ],
    words: [
      { id: 'song-sleeping', en: 'are you sleeping?', th: 'w\'ap dòmi?' },
      { id: 'song-bells', en: 'the bells', th: 'klòch yo' },
      { id: 'song-ring', en: 'to ring', th: 'sonnen' },
    ],
  },
  {
    id: 'dodo-ti-pitit',
    title: 'dodo ti pitit manman',
    titleEn: 'Sleep, Mama\'s Little Child',
    artist: 'Traditional lullaby',
    source: yt('Dodo ti pitit manman Haitian lullaby'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'The lullaby every Haitian knows. Like many old lullabies it has a small threat in it: if you don\'t sleep, the crab will eat you. The crab is waiting in the kalalou, the okra stew.',
    sections: [
      { name: 'Song', lines: [
        Ln('dodo ti pitit manman', 'sleep, mama\'s little child', [['sleep', 'dodo'], ['mama\'s', 'manman'], ['little', 'ti'], ['child', 'pitit']]),
        Ln('si ou pa dodo, krab la ap manje ou', 'if you don\'t sleep, the crab will eat you', [['if', 'si'], ['you', 'ou'], ['don\'t', 'pa'], ['sleep', 'dodo'], ['the', 'la'], ['crab', 'krab'], ['will', 'ap'], ['eat', 'manje'], ['you', 'ou']]),
        Ln('manman ou pa la, li ale nan mache', 'your mama isn\'t here, she went to the market', [['your', 'ou'], ['mama', 'manman'], ['isn\'t', 'pa'], ['here', 'la'], ['she', 'li'], ['went', 'ale'], ['to', 'nan'], ['market', 'mache']]),
        Ln('dodo ti pitit, krab nan kalalou', 'sleep, little child, there\'s a crab in the okra stew', [['sleep', 'dodo'], ['little', 'ti'], ['child', 'pitit'], ['crab', 'krab'], ['in', 'nan'], ['okra stew', 'kalalou']]),
      ] },
    ],
    words: [
      { id: 'song-dodo', en: 'sleep, beddy-bye (to a child)', th: 'dodo' },
      { id: 'song-crab', en: 'the crab', th: 'krab la' },
      { id: 'song-kalalou', en: 'okra, okra stew', th: 'kalalou' },
      { id: 'song-little', en: 'a little child', th: 'yon ti pitit' },
    ],
  },
  {
    id: 'ti-zwazo',
    title: 'ti zwazo, kote ou prale?',
    titleEn: 'Little Bird, Where Are You Going?',
    artist: 'Traditional · children\'s song',
    source: yt('Ti zwazo kote ou prale chante ayisyen'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'A little bird is warned about the house of Fiyèt Lalo, who eats children. Everyone in Haiti sang it at school. Kote is the short form of ki kote, where.',
    sections: [
      { name: 'Song', lines: [
        Ln('ti zwazo, kote ou prale?', 'little bird, where are you going?', [['little', 'ti'], ['bird', 'zwazo'], ['where', 'kote'], ['you', 'ou'], ['going', 'prale']]),
        Ln('mwen prale kay Fiyèt Lalo', 'I\'m going to Fiyèt Lalo\'s house', [['I\'m', 'mwen'], ['going', 'prale'], ['Fiyèt', 'Fiyèt'], ['Lalo\'s', 'Lalo'], ['house', 'kay']]),
        Ln('Fiyèt Lalo konn manje timoun', 'Fiyèt Lalo eats children', [['Fiyèt', 'Fiyèt'], ['Lalo', 'Lalo'], ['eats', 'manje'], ['children', 'timoun']]),
        Ln('si ou ale, l\'ap manje ou tou', 'if you go, she\'ll eat you too', [['if', 'si'], ['you', 'ou'], ['go', 'ale'], ['she\'ll', 'l\'ap'], ['eat', 'manje'], ['you', 'ou'], ['too', 'tou']]),
      ] },
    ],
    words: [
      { id: 'song-bird', en: 'a little bird', th: 'yon ti zwazo' },
      { id: 'song-children', en: 'children, a child', th: 'timoun' },
      { id: 'song-kay', en: 'at Mari\'s house', th: 'kay Mari' },
    ],
  },
  {
    id: 'panama',
    title: 'Panama mwen tonbe',
    titleEn: 'My Panama Hat Fell Off',
    artist: 'Traditional · 1890s',
    source: yt('Panama m tonbe chante ayisyen'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'On the road from Jacmel, somebody\'s Panama hat falls off. The story goes that it was President Hyppolite\'s, in 1896, and a very bad sign: he died that same day. When it is sung, mwen is just m.',
    sections: [
      { name: 'Song', lines: [
        Ln('Panama mwen tonbe', 'my Panama hat fell off', [['my', 'mwen'], ['Panama hat', 'Panama'], ['fell', 'tonbe']]),
        Ln('sa ki dèyè, ranmase li pou mwen', 'whoever is behind, pick it up for me', [['whoever', 'sa ki'], ['behind', 'dèyè'], ['pick', 'ranmase'], ['it', 'li'], ['for', 'pou'], ['me', 'mwen']]),
        Ln('mwen soti lavil Jakmèl, mwen prale Lavale', 'I come from Jacmel town, I\'m going to Lavale', [['I', 'mwen'], ['come from', 'soti'], ['Jacmel', 'Jakmèl'], ['town', 'lavil'], ['I\'m', 'mwen'], ['going', 'prale'], ['Lavale', 'Lavale']]),
        Ln('Panama mwen tonbe', 'my Panama hat fell off', [['my', 'mwen'], ['Panama hat', 'Panama'], ['fell', 'tonbe']]),
      ] },
    ],
    words: [
      { id: 'song-hat', en: 'my hat', th: 'chapo mwen' },
      { id: 'song-fall', en: 'it fell', th: 'li tonbe' },
      { id: 'song-pick-up', en: 'pick it up for me', th: 'ranmase li pou mwen' },
    ],
  },
  {
    id: 'psalm-23',
    title: 'Senyè a se gadò mwen',
    titleEn: 'The Lord Is My Shepherd',
    artist: 'Psalm 23 · our own plain wording',
    source: yt('Sòm 23 kreyòl ayisyen chante'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Psalm 23:1: the Lord is my shepherd, I shall not want. A gadò is someone who watches over, from gade, to watch.',
    sections: [
      { name: 'Song', lines: [
        Ln('Senyè a se gadò mwen', 'the Lord is my shepherd', [['the', 'a'], ['Lord', 'Senyè'], ['is', 'se'], ['my', 'mwen'], ['shepherd', 'gadò']]),
        Ln('mwen pap manke anyen', 'I will lack nothing', [['I', 'mwen'], ['will', 'pap'], ['lack', 'manke'], ['nothing', 'anyen']]),
      ] },
    ],
    words: [
      { id: 'song-lord', en: 'the Lord', th: 'Senyè a' },
      { id: 'song-shepherd', en: 'my shepherd', th: 'gadò mwen' },
      { id: 'song-lack', en: 'to lack, to miss', th: 'manke' },
      { id: 'song-nothing', en: 'nothing', th: 'anyen' },
    ],
  },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections) for (const l of sec.lines) if (!l.rom) l.rom = window.LANG.romanize(l.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
