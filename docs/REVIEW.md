# Checking the Haitian Creole: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would a Haitian actually say it this way?** The course teaches everyday spoken Haitian Creole, not
   textbook Haitian Creole. If people would say it differently, change it.
2. **Gender forms.** Some phrases have a male and a female version, written like `{etidyan|etidyant}`
   (the speaker) or `{>Ayisyen|Ayisyèn}` (the person spoken to). Please check both.
3. **The pronunciation guide.** It is made from the spelling, with a capital N for a vowel through the nose:
   *bohN-zhoo*, *mwehN*. Does it give a fair idea of the sound? A wrong word can be fixed in `EXCEPT` in
   [app/lang.js](../app/lang.js).
4. **The English meaning** and the short notes the narrator reads.
5. **The computer voice.** Listen to the phrase in the app: if the voice says it badly, note it. A native
   recording ([RECORDING-GUIDE.md](RECORDING-GUIDE.md)) fixes it for good.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `how-are-you`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **Spelling and sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*se* / *sè*).
- **Word families** in [app/etymology.js](../app/etymology.js): pieces that words share, and where words come from.
- **Songs** in [app/songs.js](../app/songs.js): traditional lyrics, and their translations.

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `little-creole` | *mwen pale yon ti kras kreyòl*: or *mwen pale kreyòl tou piti* first? |
| `youre-welcome` | *pa dekwa*: or *padekwa*, or *merite*? |
| `how-weather` | *kijan tan an ye?*: what people say? |
| `is-there` | *gen wifi isit la?*: fine without *èske*? |
| `last-price` | *ki dènye pri a?*: natural at the market? |
| `lost` | *mwen pèdi*: clear for "I'm lost", or does it need *wout mwen*? |
| `allergic` | *mwen alèji ak pistach*: or *mwen fè alèji ak pistach*? |
| `phone-hello` | *alo?*: fine for every region? |
| `stolen` | *yo vòlè telefòn mwen*: or *yo vòlè telefòn mwen an*? |
| `flat-tyre` | *kawotchou a plat*: or *mwen pran pàn kawotchou*? |
| `independence` | *fèt endepandans lan*: right article? |
| `was-at` | *mwen te kay granmè mwen*: natural? |
| `ever-haiti` | *ou te janm ale an Ayiti?*: or *ou konn ale Ayiti?*; and *an Ayiti* or *Ayiti* alone? |
| `rocks` | The proverb's wording: is this the version people say? |
| Full forms | The course says *mwen*, *li*, *nou* in full. Too stiff anywhere? Where should it teach *m*, *l*, *n*? |
| Songs | The words of *Dodo ti pitit*, *Ti zwazo* and *Panama* as you know them. |
| Pronunciation | The guide writes *en* as *ehN* and *on* as *ohN*. Good defaults? |

## Please record these first

A speech recognizer listened to every phrase the computer voice says. These came out least clear, the worst
first, mostly single words. (It is not a native ear: some may be fine.)

*krik?* · *sèt* · *vre?* · *yè* · *a uitè* · *epi* · *mil* · *pen* · *uit* · *ak lèt* · *kilès?* · *onè!* ·
*pafwa* · *dakò* · *en* · *jedi* · *pita* · *sis* · *wi* · *bòn ane* · *vin chita* · *bòn fèt* · *bòdwo a,
souple* · *douz* · *kenz* · *petèt* · *senk* · *zewo* · *adwat* · *kay la* · *kanaval* · *tou dwat* · *mèsi,
chofè* · *dabò* · *dis* · *kat* · *ki kote?* · *ki moun?* · *kilè?* · *krak!* · *li twò gwo* · *men wi!* ·
*nèf* · *onz* · *orevwa* · *poul* · *san* · *se fini* · *talè* · *twa* · *vandredi* · *nan wikenn nan* ·
*lòtbò a* · *vennsenk* · *agoch* · *kidonk* · *souple* · *dèyè mòn gen mòn* · *lanmè a bèl* · *alo?* · *ankò*
· *kisa?* · *mèsi* · *èske ou gen dlo?* · *bòn nwit* · *dimanch* · *geri vit!* · *mèkredi* · *sak pase?* ·
*èske dejene a enkli?* · *èske ou pale angle?* · *ki nimewo ou?* · *wout la bloke*
