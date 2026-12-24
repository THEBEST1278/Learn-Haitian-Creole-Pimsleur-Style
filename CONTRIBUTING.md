# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Creole:** the Creole of everyday life in Haiti and in Haitian families abroad, in the official
  spelling. Use the full pronouns (*mwen*, *li*, *nou*), and *m'ap*, *w'ap*, *l'ap*, *n'ap*, *y'ap* with an
  apostrophe.
- **Capitals:** names keep their capital (*Ayiti*, *Jakmèl*). Everything else is lowercase, even
  at the start of a phrase, so a tapped word always finds its meaning in `app/lexicon.js`.
- **Pronunciation guide:** leave `rom` out: it is made from the spelling (`LANG.romanize` in
  `app/lang.js`). If the guide for a word is wrong, add the word to `EXCEPT` there.
- **Gender:** write both forms inline, `{male|female}` for the speaker and `{>to a man|to a woman}` for
  the listener (see `app/course.js`): `mwen se {etidyan|etidyant}`, `èske ou se {>Ayisyen|Ayisyèn}?`.
- **Check your work:** `node tools/check_course.js` catches mismatches and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
