// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Creole, pronunciation (null: made from the spelling), meaning]   gender marks {m|f} and {>m|f} as in course.js
// node tools/check_course.js checks these too.
window.SENTENCES = [
  { unit: 'greetings', items: [
    ['bonswa, kijan ou ye?', null, 'Good evening, how are you?'],
    ['mèsi anpil, orevwa', null, 'Thank you very much, goodbye.'],
    ['bonjou, mwen rele Mari', null, 'Hello, my name is Mari.'],
    ['mwen pa pi mal, e ou menm?', null, 'I\'m not too bad, and you?'],
  ] },
  { unit: 'getting-by', items: [
    ['mwen pa pale angle', null, 'I don\'t speak English.'],
    ['èske ou konprann?', null, 'Do you understand?'],
    ['mwen konprann yon ti kras', null, 'I understand a little.'],
    ['kijan ou di sa an angle?', null, 'How do you say that in English?'],
  ] },
  { unit: 'numbers', items: [
    ['en, de, twa', null, 'One, two, three.'],
    ['kat, senk, sis', null, 'Four, five, six.'],
    ['sèt, uit, nèf', null, 'Seven, eight, nine.'],
    ['dis, onz, douz', null, 'Ten, eleven, twelve.'],
  ] },
  { unit: 'money', items: [
    ['li koute senkant goud', null, 'It costs fifty gourdes.'],
    ['li pa chè', null, 'It\'s not expensive.'],
    ['konbyen pou twa?', null, 'How much for three?'],
    ['mwen pa gen monnen', null, 'I don\'t have change.'],
  ] },
  { unit: 'want-have-can', items: [
    ['mwen ta renmen yon te', null, 'I\'d like a tea.'],
    ['mwen pa bezwen èd', null, 'I don\'t need help.'],
    ['èske ou vle dlo?', null, 'Do you want water?'],
    ['mwen ka ede ou', null, 'I can help you.'],
  ] },
  { unit: 'question-words', items: [
    ['ki kote ou ye?', null, 'Where are you?'],
    ['kilè ou prale?', null, 'When are you going?'],
    ['poukisa ou vle sa?', null, 'Why do you want that?'],
    ['ki moun ki rele ou?', null, 'Who called you?'],
  ] },
  { unit: 'cafe', items: [
    ['yon ji san sik', null, 'A juice without sugar.'],
    ['yon kafe ak lèt, souple', null, 'A coffee with milk, please.'],
    ['de byè glase', null, 'Two cold beers.'],
    ['ban mwen yon vè dlo', null, 'Give me a glass of water.'],
  ] },
  { unit: 'food', items: [
    ['mwen pa grangou', null, 'I\'m not hungry.'],
    ['mwen vle diri ak poul', null, 'I want rice and chicken.'],
    ['soup la gou', null, 'The soup is tasty.'],
    ['pwason an twò chè', null, 'The fish is too expensive.'],
  ] },
  { unit: 'shopping', items: [
    ['mache a fèmen jodi a', null, 'The market is closed today.'],
    ['m\'ap chèche yon malèt', null, 'I\'m looking for a suitcase.'],
    ['chemiz la twò piti', null, 'The shirt is too small.'],
    ['boutik la louvri', null, 'The shop is open.'],
  ] },
  { unit: 'directions', items: [
    ['legliz la agoch', null, 'The church is on the left.'],
    ['lekòl la toupre', null, 'The school is nearby.'],
    ['mache a lwen', null, 'The market is far.'],
    ['li dèyè legliz la', null, 'It\'s behind the church.'],
  ] },
  { unit: 'transport', items: [
    ['taptap la plen', null, 'The tap-tap is full.'],
    ['bis la pa an reta', null, 'The bus isn\'t late.'],
    ['konbyen pou ale Okap?', null, 'How much to go to Cap-Haïtien?'],
    ['mwen pa prese', null, 'I\'m not in a hurry.'],
  ] },
  { unit: 'about-you', items: [
    ['mwen pa soti Miami', null, 'I\'m not from Miami.'],
    ['ki kote manman ou rete?', null, 'Where does your mother live?'],
    ['papa mwen se Ayisyen', null, 'My father is Haitian.'],
    ['mwen gen ven an', null, 'I\'m twenty.'],
    ['èske ou se {>Ameriken|Amerikèn}?', null, 'Are you American?'],
    ['èske ou se {>etidyan|etidyant}?', null, 'Are you a student?'],
  ] },
  { unit: 'family', items: [
    ['sè mwen rele Mari', null, 'My sister\'s name is Mari.'],
    ['ou gen yon frè?', null, 'Do you have a brother?'],
    ['granmè mwen rete Jakmèl', null, 'My grandmother lives in Jacmel.'],
    ['pitit fi mwen gen sis an', null, 'My daughter is six.'],
  ] },
  { unit: 'home', items: [
    ['manman mwen nan kwizin nan', null, 'My mother is in the kitchen.'],
    ['fèmen pòt la, souple', null, 'Close the door, please.'],
    ['pa gen kouran lakay mwen', null, 'There\'s no power at my house.'],
    ['kay la bèl', null, 'The house is beautiful.'],
  ] },
  { unit: 'free-time', items: [
    ['li renmen danse', null, 'She likes to dance.'],
    ['nou jwe domino chak jou', null, 'We play dominoes every day.'],
    ['mwen pa renmen foutbòl', null, 'I don\'t like soccer.'],
    ['ann danse ansanm', null, 'Let\'s dance together.'],
  ] },
  { unit: 'days', items: [
    ['jodi a se lendi', null, 'Today is Monday.'],
    ['demen se dimanch', null, 'Tomorrow is Sunday.'],
    ['mwen pa travay samdi', null, 'I don\'t work on Saturday.'],
    ['mache a louvri vandredi', null, 'The market is open on Friday.'],
  ] },
  { unit: 'telling-time', items: [
    ['li dizè nan maten', null, 'It\'s ten in the morning.'],
    ['bis la ap pati a midi', null, 'The bus leaves at noon.'],
    ['li uitè edmi', null, 'It\'s half past eight.'],
    ['m\'ap vini pita', null, 'I\'m coming later.'],
  ] },
  { unit: 'weather', items: [
    ['li pa fè frèt', null, 'It\'s not cold.'],
    ['lapli ap tonbe Jakmèl', null, 'It\'s raining in Jacmel.'],
    ['jodi a li fè cho anpil', null, 'It\'s very hot today.'],
    ['pa gen van', null, 'There\'s no wind.'],
  ] },
  { unit: 'feelings', items: [
    ['mwen pa fache', null, 'I\'m not angry.'],
    ['ou fatige?', null, 'Are you tired?'],
    ['manman mwen kontan', null, 'My mother is happy.'],
    ['nou sonje ou', null, 'We miss you.'],
  ] },
  { unit: 'health', items: [
    ['pitit mwen malad', null, 'My child is sick.'],
    ['pye mwen ap fè mwen mal', null, 'My foot is hurting me.'],
    ['famasi a louvri', null, 'The pharmacy is open.'],
    ['doktè a la', null, 'The doctor is here.'],
  ] },
  { unit: 'past-1', items: [
    ['yè nou te manje griyo', null, 'Yesterday we ate fried pork.'],
    ['mwen pa te dòmi', null, 'I didn\'t sleep.'],
    ['li te achte twa mango', null, 'She bought three mangoes.'],
    ['ou te travay jodi a?', null, 'Did you work today?'],
  ] },
  { unit: 'future', items: [
    ['nou pral danse aswè a', null, 'We\'re going to dance tonight.'],
    ['demen li pral fè cho', null, 'Tomorrow it\'s going to be hot.'],
    ['mwen pral achte pen', null, 'I\'m going to buy bread.'],
    ['m\'ap vini semèn pwochèn', null, 'I\'ll come next week.'],
  ] },
  { unit: 'already-never', items: [
    ['bis la poko rive', null, 'The bus hasn\'t arrived yet.'],
    ['li malad toujou', null, 'He\'s still sick.'],
    ['mwen pa janm manje pistach', null, 'I never eat peanuts.'],
    ['kouran ale ankò', null, 'The power went out again.'],
  ] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const set of window.SENTENCES) for (const it of set.items) if (!it[1]) it[1] = window.LANG.romanize(it[0]);
