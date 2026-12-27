// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Haitian Creole, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["louvri", null, "Open"],
    ["fèmen jodi a", null, "Closed today"],
    ["sòti", null, "Exit"],
    ["twalèt", null, "Toilet"],
    ["famasi", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Mari introduces herself", kind: "An introduction", lines: [
    ["bonjou! mwen rele Mari.", null, "Hello! My name is Mari."],
    ["mwen rete Pòtoprens.", null, "I live in Port-au-Prince."],
    ["mwen gen trant an, epi mwen se pwofesè.", null, "I'm thirty, and I'm a teacher."],
    ["mwen marye, epi mwen gen de pitit.", null, "I'm married and I have two children."],
    ["mwen renmen mizik.", null, "I like music."],
  ], questions: [
    ["How old is Mari?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["alo! padon, mwen an reta.", null, "Hi! Sorry, I'm late."],
    ["lapli ap tonbe anpil.", null, "It's raining a lot."],
    ["mwen nan bis la.", null, "I'm on the bus."],
    ["mwen pral nan kafe a nan dis minit.", null, "I'll be at the café in ten minutes."],
    ["mwen grangou anpil! n'a wè pita!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "shopping", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["ale nan mache a, tanpri.", null, "Please go to the market."],
    ["nou bezwen pen, lèt ak ze.", null, "We need bread, milk and eggs."],
    ["epi yon kilo tomat.", null, "And a kilo of tomatoes."],
    ["pa achte pwason: li twò chè.", null, "Don't buy fish: it's too expensive."],
    ["mèsi! n'a wè aswè a.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past-1", voice: "female", title: "A message from Jacmel", kind: "A message", lines: [
    ["alo! kounye a mwen Jakmèl.", null, "Hi! I'm in Jacmel now."],
    ["se premye fwa mwen isit la, epi li bèl anpil.", null, "This is my first time here, and it's very beautiful."],
    ["yè mwen te ale nan mize a.", null, "Yesterday I went to the museum."],
    ["manje a gou anpil, epi li bon mache.", null, "The food is very good, and it's cheap."],
    ["demen lapli pral tonbe, kidonk mwen rete nan otèl la.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["mwen sonje ou!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["bonjou, cheri! kijan ou ye jodi a?", null, "Hello, my dear! How are you today?"],
    ["manman ou di ou gen lafyèv.", null, "Your mum says you have a fever."],
    ["bwè te epi dòmi anpil.", null, "Drink tea and sleep a lot."],
    ["pa ale travay demen.", null, "Don't go to work tomorrow."],
    ["m'ap priye pou ou.", null, "I'm praying for you."],
    ["geri vit! Bondye beni ou!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["yon jou, Woz te ale nan mache a.", null, "One day Woz went to the market."],
    ["toudenkou li di: \"kote bous mwen?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["li te enkyè anpil.", null, "She was very worried."],
    ["yon mesye di: \"se bous ou sa?\"", null, "A man said: “Is this your wallet?”"],
    ["\"wi! mèsi!\" Woz di.", null, "“Yes! Thank you!” said Woz."],
    ["alafen li te kontan. \"mèsi Bondye!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Woz go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
