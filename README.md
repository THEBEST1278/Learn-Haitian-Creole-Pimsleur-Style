# Learn Haitian Creole by Ear

*Aprann kreyòl ayisyen ak zòrèy ou*

A free, audio-first course in **Haitian Creole** for English speakers. It works like Pimsleur and Anki
combined: **you learn by listening and speaking, with no reading required at the start.**

It is built from [Learn Thai by Ear](https://github.com/newhopelaw/learn-thai) by NewhopeLaw, by way of
Learn Hebrew by Ear: the same method and engine, adapted for Haitian Creole.

## How to use it

1. **Every day: Words.** Press Start. About 15 minutes.
2. **After each unit: Talk.** Its lesson puts the words in a conversation. Hands free, 20 to 30 minutes.
3. **From week two: Letters.** Five minutes on how Creole uses the letters.
4. **When you have spare minutes: Listen.**

The **Today** card on the Words tab always says what's next. See [docs/FIRST-MONTH.md](docs/FIRST-MONTH.md).

## The method

- **Words** is audio flashcards with spaced repetition (like Anki). Every phrase has two cards:
  *What does this mean?* (Haitian Creole → English, trains the ear) and *How do you say…?* (English →
  Haitian Creole, trains the mouth). Due cards come back just before you'd forget them.
- **Talk** is a Pimsleur-style lesson for each unit, built around a conversation between Pyè and Mari
  ([app/dialogues.js](app/dialogues.js)): the conversation at natural speed, each line built up from its
  end, saying the line before you hear it, lines coming back at growing intervals, and the conversation
  again at the end.
- **Letters** teaches how Creole uses the alphabet you already know ([app/letters.js](app/letters.js)):
  the seven vowels (*a*, *i*, *ou*, *e*, *è*, *o*, *ò*), the vowels said through the nose (*an*, *en*, *on*),
  and the spellings that sound different from English (*ch*, *j*, *r*, *w*, *y*, *g*, *s*).
  **Read** shows phrases you already know by ear, written, to read aloud.
- **Listen** is practice the app marks for you, nothing self-rated: who a phrase is said to, sound
  pairs (*se* / *sè*, *sa* / *san*, *chou* / *jou*), and new sentences made only of words
  you know.
- **Families** (Words › Families): the pieces Creole words are built from. *Ki* plus a word makes a
  question (*kijan*, *kisa*, *kilè*), English *-tion* is *-syon* (*rezèvasyon*), and one little word, *pa*,
  makes every kind of no.
- **Songs:** traditional Haitian songs, taught line by line: *Dodo ti pitit manman*, *Ti zwazo* and
  *Panama mwen tonbe*, with *Frè Jak* and Psalm 23.
- **Follow along:** while Haitian Creole plays, the text and its pronunciation guide are shown with the word
  being spoken lit up. Tap a word to hear it on its own and see what it means.

### The pronunciation guide

Creole is written exactly as it is said: every letter counts, and each spelling has one sound. So the guide
is made from the spelling (`LANG.romanize` in [app/lang.js](app/lang.js)), split into syllables. *a* is
*ah*, *e* is *ay*, *è* is *eh*, *i* is *ee*, *o* is *oh*, *ò* is *aw*, *ou* is *oo*, *ch* is *sh* and *j* is
*zh*. A capital *N* means the vowel goes through the nose and the n itself is not said: *mwen* is *mwehN*,
*bonjou* is *bohN-zhoo*. The stress is always on the last syllable, so the guide doesn't mark it.

### The spelling

The official spelling (IPN, 1979), with the full pronouns (*mwen*, *li*, *nou*) that beginners need to hear.
In fast speech they shrink to *m*, *l*, *n*. The forms with *ap* are written with an apostrophe, *m'ap*,
*w'ap*, *n'ap*, as most people type them, so that each is one word on screen, the way it is said.

### Him or her

Creole has one word, *li*, for he, she and it, and almost nothing changes for men and women. A few words for
people do: "I'm a student" is *mwen se etidyan* from a man and *mwen se etidyant* from a woman; "are you
Haitian?" is *èske ou se Ayisyen?* to a man and *èske ou se Ayisyèn?* to a woman. The app asks two things and
fills in every phrase to match:

- **I speak as** a man or a woman: your own forms.
- **I'm talking to** a man or a woman: the listener's forms.

### The voices

There is no Haitian Creole voice from Microsoft or Apple. The computer voice is Meta's open MMS
text-to-speech model for Haitian Creole, [facebook/mms-tts-hat](https://huggingface.co/facebook/mms-tts-hat)
(licence CC BY-NC 4.0). Pyè is that voice; Mari is the same voice raised in pitch with
[WORLD](https://github.com/mmorise/World) (`tools/generate_audio.py`). Every take comes out a little
different, so `tools/pick_takes.py` makes several takes of each phrase, lets Meta's speech recognizer write
down what it hears, and keeps the clearest. It is still a computer: it can be flat, it hardly raises its
voice for a question, and it may blur a short word. Recordings by Haitian speakers are the real fix, and the
app is built for them.

### Native speaker audio

Wherever a native speaker has recorded a phrase, the app plays their recording instead of the computer
voice (learners can turn this off under More › Settings). Record on [record.html](record.html).

## Status

- **The engine** works for Haitian Creole: the MMS computer voices (Pyè and Mari), follow-along text with
  the pronunciation guide, both gender settings, native speaker audio, sync between devices.
- **A1, Units 1 to 30:** greetings, getting by, numbers, money, want / have / can, questions, drinks, food,
  the market, directions, tap-taps and buses, the airport, the hotel, about you, family, at home, free time,
  days, time, weather, feelings, health, the phone, holidays, faith, reactions, around town, problems,
  opinions, proverbs.
- **A2, Units 31 to 38:** the past with *te*, the little words before the verb (*te*, *ap*, *pral*, *pa*), the
  future, want to / have to / can, but / because / if, already / not yet / never, telling a story.
- **Letters**, Sounds and Read, a printable chart; **Listen** (12 sound pairs, new sentences in 23 sets);
  10 word families; five songs.

Every phrase should be checked by a native speaker: [docs/REVIEW.md](docs/REVIEW.md).

## Project layout

```
index.html              the app (the home page)
app/lang.js             everything about Haitian Creole the engine needs: codes, voices, gender forms, the pronunciation guide
app/course.js           course content: units and phrases  ← add material here
app/dialogues.js        a conversation for each unit's Talk lesson
app/lexicon.js          the meaning of each word, for the word card
app/letters.js          spelling and sounds, for the Letters tab
app/tones.js            the sound pairs for Listen › Tricky sounds (Creole has no tones)
app/drills.js           sentences for Listen: New sentences, Build, Fill in the blank, Write what you hear
app/texts.js            short texts to read, with questions (Letters › Read)
app/etymology.js        word stories, and the word families (Words › Families)
app/songs.js            the songs
app/native-audio.js     which phrases have native recordings (written by tools/add_native.py)
app/app.js              player, scheduling, speech, sessions (from the Thai course)
audio/male, audio/female    computer voice recordings (tools/generate_audio.py; CC BY-NC 4.0, as the MMS model)
audio/native            native speaker recordings (tools/add_native.py)
docs/recording-*.md     what to record (tools/recording_list.js)
docs/RECORDING-GUIDE.md how to record your voice, step by step
worker/                 sync between devices (a Cloudflare Worker)
```

### Adding phrases

Add an item to a unit in `app/course.js`:

```js
{ id: 'want-coffee', en: "I'd like a coffee", th: 'mwen ta renmen yon kafe' },
```

`{male|female}` is the speaker's form, `{>to a man|to a woman}` the listener's. The pronunciation guide is made from the spelling. Then:

```sh
pip install torch transformers scipy pyworld "setuptools<81"      # and ffmpeg
node tools/check_course.js          # catch mistakes: gender marks, missing meanings
python tools/pick_takes.py          # choose the clearest take of each new phrase (slow, optional)
python tools/generate_audio.py      # computer voices for every new phrase and form
node tools/recording_list.js        # update the recording lists
sh tools/bump.sh                    # new version, so installed apps update themselves
```

### Adding native recordings

See [docs/RECORDING-GUIDE.md](docs/RECORDING-GUIDE.md). In short: record the phrases in
[docs/recording-male.md](docs/recording-male.md), name each file after the phrase's file name
(`1a2b3c4d5e.m4a`), put them in a folder and run:

```sh
python tools/add_native.py --voice male --by "Your name" path/to/folder
node tools/recording_list.js
sh tools/bump.sh
```

## Anki deck

The whole course (not the songs) is also an Anki deck, with subdecks for the units, the sounds, the
conversations, the new sentences and the word families, and the same recordings (a native speaker's
where there is one). `.github/workflows/anki.yml` rebuilds it whenever the course or its audio changes
and attaches it to the [anki release](../../releases/tag/anki); the Help tab links to it. To build it
yourself: `pip install genanki && python tools/make_anki.py`.

## Publishing

The app is plain static files: there is nothing to build. To publish with **GitHub Pages**: repository
**Settings › Pages**, source **Deploy from a branch**, branch `main`, folder `/ (root)`. On a free
GitHub plan the repository must be public. Personal links (`<site>/dana`) work through the 404 page.

**Sync between devices** runs on a small Cloudflare Worker (`worker/`). Its address is `syncUrl` in
`app/lang.js`, and it only accepts requests from the sites in `ALLOWED_ORIGINS` in
`worker/wrangler.toml`. A learner's progress is kept under the name in their personal link, so the same
link on a phone and a laptop shares progress, live. There are no passwords: the link is the key. On a new
device, the first screen also takes the name from a link (*Already learning on another device?*). To
redeploy: `cd worker && npm install && npx wrangler deploy`.

## License

CC BY-SA 4.0, as the Thai course it is built from. The computer voice recordings in `audio/male` and
`audio/female` are made with Meta's MMS model and share its licence, CC BY-NC 4.0: free to use, not for
commercial use. See [LICENSE](LICENSE).
