// Spelling and sounds for the Letters tab. The Latin alphabet is already known: this is how Haitian Creole
// uses it, grouped in the order the sounds are learned. Creole spelling is a dream: every letter is
// said, and each spelling has one sound. Once these are known, any word can be read aloud.
//
// Each item is one spelling and the sound it makes.
//   th      – the spelling, shown big on screen
//   name    – a key word with that sound, said by the voice (stands in for a letter's name)
//   rom     – the key word's pronunciation guide (null: made from the spelling, app/lang.js)
//   kind    – 'vowel', 'nasal' (said through the nose), 'plain' (a vowel and an n you do say) or 'consonant'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   also    – other spellings of the same sound, lit up in words too
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom: null, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, rom: null, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Vowels',
        items: [
          S('vowel', 'a', 'papa', 'ah', 'a is ah, as in father. Always, never the a of cat or cake', ex('kat', 'four')),
          S('vowel', 'i', 'diri', 'ee', 'i is ee, as in ski', ex('piti', 'small')),
          S('vowel', 'ou', 'jou', 'oo', 'o u is one sound, oo, as in soup', ex('douz', 'twelve')),
          S('vowel', 'e', 'de', 'ay', 'e is ay, as in café: short, with no glide at the end', ex('ede', 'to help')),
          S('vowel', 'è', 'frè', 'eh', 'e with the accent is eh, as in bed. The accent is part of the letter: it changes the sound, and the word', ex('mèsi', 'thank you')),
          S('vowel', 'o', 'dlo', 'oh', 'o is oh, as in go: short, with no glide at the end', ex('zewo', 'zero')),
          S('vowel', 'ò', 'fò', 'aw', 'o with the accent is aw, as in for', ex('pòt', 'door')),
        ],
      },
      {
        key: 'nasals', title: 'Sounds 2 · Through the nose',
        items: [
          S('nasal', 'an', 'san', 'ahN', 'a n is ah, said through your nose. The n itself is not said', ex('tan', 'time; weather')),
          S('nasal', 'en', 'pen', 'ehN', 'e n is eh, said through your nose. The n itself is not said', ex('demen', 'tomorrow')),
          S('nasal', 'on', 'bon', 'ohN', 'o n is oh, said through your nose. The n itself is not said', ex('non', 'no')),
          S('plain', 'àn', 'pàn', 'ahn', 'with the accent, nothing goes through the nose: ah, and then an n you do say', ex('pàn kouran', 'power cut')),
          S('plain', 'èn', 'amèn', 'ehn', 'e with the accent, and then an n you do say', ex('Ayisyèn', 'a Haitian woman')),
          S('plain', 'òn', 'mòn', 'awn', 'o with the accent, and then an n you do say', ex('telefòn', 'phone')),
        ],
      },
      {
        key: 'consonants', title: 'Sounds 3 · ch, j, r, w, y',
        items: [
          S('consonant', 'ch', 'cho', 'sh', 'c h is sh, as in shoe, never the ch of chair', ex('chita', 'to sit')),
          S('consonant', 'j', 'jodi a', 'zh', 'j is zh, the sound in the middle of measure', ex('manje', 'to eat; food')),
          S('consonant', 'r', 'renmen', 'r', 'r is soft, at the back of the mouth, a bit like a light gargle. Next to ou, o and ò it sounds almost like w', ex('rele', 'to call')),
          S('consonant', 'w', 'mwen', 'w', 'w is w, as in English. It is very common after m, p and b: say mwen in one beat', ex('pwason', 'fish')),
          S('consonant', 'y', 'yon', 'y', 'y is y, as in yes. After a vowel it makes a glide: travay ends like the word eye', ex('byen', 'well, fine')),
          S('consonant', 'g', 'gen', 'g', 'g is always hard, as in go, even before e and i', ex('gade', 'to look')),
          S('consonant', 's', 'sis', 's', 's is always s, never z, even between vowels', ex('mèsi', 'thank you')),
        ],
      },
    ],
  };

  // The pronunciation guide comes from the spelling (app/lang.js: romanize).
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
