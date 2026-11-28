// Phonemic awareness: listening games with picture cards. No letters needed.
// Each picture: word, picture, syllable parts (spelled to be spoken aloud),
// first and last sound, rhyme family and number of sounds (phonemes).

export type Picture = {
  word: string;
  pic: string;
  parts: string[];
  first: string;
  last: string;
  rime: string;
  sounds: number;
};

function P(
  word: string,
  pic: string,
  parts: string,
  first: string,
  last: string,
  rime: string,
  sounds: number,
): Picture {
  return { word, pic, parts: parts.split("|"), first, last, rime, sounds };
}

export const pictures: Picture[] = [
  P("cat", "🐱", "cat", "k", "t", "at", 3),
  P("hat", "🎩", "hat", "h", "t", "at", 3),
  P("bat", "🦇", "bat", "b", "t", "at", 3),
  P("rat", "🐀", "rat", "r", "t", "at", 3),
  P("dog", "🐶", "dog", "d", "g", "og", 3),
  P("frog", "🐸", "frog", "f", "g", "og", 4),
  P("log", "🪵", "log", "l", "g", "og", 3),
  P("bee", "🐝", "bee", "b", "ee", "ee", 2),
  P("tree", "🌳", "tree", "t", "ee", "ee", 3),
  P("key", "🔑", "key", "k", "ee", "ee", 2),
  P("cake", "🎂", "cake", "k", "k", "ake", 3),
  P("snake", "🐍", "snake", "s", "k", "ake", 4),
  P("ring", "💍", "ring", "r", "ng", "ing", 3),
  P("king", "🤴", "king", "k", "ng", "ing", 3),
  P("bear", "🐻", "bear", "b", "air", "air", 2),
  P("pear", "🍐", "pear", "p", "air", "air", 2),
  P("chair", "🪑", "chair", "ch", "air", "air", 2),
  P("moon", "🌙", "moon", "m", "n", "oon", 3),
  P("spoon", "🥄", "spoon", "s", "n", "oon", 4),
  P("car", "🚗", "car", "k", "ar", "ar", 2),
  P("star", "⭐", "star", "s", "ar", "ar", 3),
  P("jar", "🫙", "jar", "j", "ar", "ar", 2),
  P("fish", "🐟", "fish", "f", "sh", "ish", 3),
  P("dish", "🍽️", "dish", "d", "sh", "ish", 3),
  P("box", "📦", "box", "b", "ks", "ox", 4),
  P("fox", "🦊", "fox", "f", "ks", "ox", 4),
  P("bed", "🛏️", "bed", "b", "d", "ed", 3),
  P("sled", "🛷", "sled", "s", "d", "ed", 4),
  P("mouse", "🐭", "mouse", "m", "s", "ouse", 3),
  P("house", "🏠", "house", "h", "s", "ouse", 3),
  P("goat", "🐐", "goat", "g", "t", "oat", 3),
  P("boat", "⛵", "boat", "b", "t", "oat", 3),
  P("coat", "🧥", "coat", "k", "t", "oat", 3),
  P("bell", "🔔", "bell", "b", "l", "ell", 3),
  P("shell", "🐚", "shell", "sh", "l", "ell", 3),
  P("egg", "🥚", "egg", "e", "g", "eg", 2),
  P("leg", "🦵", "leg", "l", "g", "eg", 3),
  P("nose", "👃", "nose", "n", "z", "ose", 3),
  P("rose", "🌹", "rose", "r", "z", "ose", 3),
  P("hen", "🐔", "hen", "h", "n", "en", 3),
  P("pen", "🖊️", "pen", "p", "n", "en", 3),
  P("ten", "🔟", "ten", "t", "n", "en", 3),
  P("whale", "🐳", "whale", "w", "l", "ale", 3),
  P("snail", "🐌", "snail", "s", "l", "ale", 4),
  P("sock", "🧦", "sock", "s", "k", "ock", 3),
  P("clock", "🕐", "clock", "k", "k", "ock", 4),
  P("sun", "☀️", "sun", "s", "n", "un", 3),
  P("bus", "🚌", "bus", "b", "s", "us", 3),
  P("book", "📖", "book", "b", "k", "ook", 3),
  P("milk", "🥛", "milk", "m", "k", "ilk", 4),
  P("map", "🗺️", "map", "m", "p", "ap", 3),
  P("nest", "🪺", "nest", "n", "t", "est", 4),
  P("duck", "🦆", "duck", "d", "k", "uck", 3),
  P("drum", "🥁", "drum", "d", "m", "um", 4),
  P("cow", "🐄", "cow", "k", "ow", "ow", 2),
  P("cup", "☕", "cup", "k", "p", "up", 3),
  P("corn", "🌽", "corn", "k", "n", "orn", 3),
  P("kite", "🪁", "kite", "k", "t", "ite", 3),
  P("gift", "🎁", "gift", "g", "t", "ift", 4),
  P("hand", "✋", "hand", "h", "d", "and", 4),
  P("tent", "⛺", "tent", "t", "t", "ent", 4),
  P("train", "🚆", "train", "t", "n", "ain", 4),
  P("web", "🕸️", "web", "w", "b", "eb", 3),
  P("fork", "🍴", "fork", "f", "k", "ork", 3),
  P("van", "🚐", "van", "v", "n", "an", 3),
  P("ship", "🚢", "ship", "sh", "p", "ip", 3),
  P("cheese", "🧀", "cheese", "ch", "z", "eese", 3),
  P("chick", "🐤", "chick", "ch", "k", "ick", 3),
  P("thumb", "👍", "thumb", "th", "m", "umb", 3),
  P("zebra", "🦓", "zee|bra", "z", "uh", "", 5),
  P("apple", "🍎", "ap|pull", "a", "l", "", 4),
  P("rabbit", "🐰", "rab|bit", "r", "t", "", 5),
  P("pencil", "✏️", "pen|sil", "p", "l", "", 6),
  P("rocket", "🚀", "rock|it", "r", "t", "", 5),
  P("monkey", "🐒", "monk|ee", "m", "ee", "", 5),
  P("tiger", "🐯", "tie|ger", "t", "er", "", 4),
  P("pizza", "🍕", "peet|zuh", "p", "uh", "", 5),
  P("carrot", "🥕", "carr|ot", "k", "t", "", 5),
  P("lemon", "🍋", "lem|un", "l", "n", "", 5),
  P("turtle", "🐢", "tur|tull", "t", "l", "", 4),
  P("penguin", "🐧", "peng|gwin", "p", "n", "", 7),
  P("cupcake", "🧁", "cup|cake", "k", "k", "", 6),
  P("banana", "🍌", "buh|nah|nuh", "b", "uh", "", 6),
  P("elephant", "🐘", "el|eh|funt", "e", "t", "", 7),
  P("butterfly", "🦋", "but|ter|fly", "b", "igh", "", 7),
  P("umbrella", "☂️", "um|brel|luh", "u", "uh", "", 7),
  P("dinosaur", "🦕", "die|no|sore", "d", "or", "", 6),
  P("kangaroo", "🦘", "kang|guh|roo", "k", "oo", "", 7),
  P("octopus", "🐙", "ock|tuh|pus", "o", "s", "", 7),
  P("computer", "💻", "com|pew|ter", "k", "er", "", 7),
  P("sunflower", "🌻", "sun|flow|er", "s", "er", "", 7),
  P("ladybug", "🐞", "lay|dee|bug", "l", "g", "", 7),
  P("caterpillar", "🐛", "cat|er|pill|er", "k", "er", "", 9),
  P("watermelon", "🍉", "wor|ter|mel|un", "w", "n", "", 9),
  P("helicopter", "🚁", "hel|ee|cop|ter", "h", "er", "", 9),
];

export type SkillId =
  | "rhyme"
  | "syllables"
  | "syllable-blend"
  | "first-sound"
  | "last-sound"
  | "odd-one-out"
  | "count-sounds";

export type Skill = {
  id: SkillId;
  title: string;
  summary: string;
  howTo: string;
};

export const skills: Skill[] = [
  {
    id: "rhyme",
    title: "Rhyme match",
    summary: "Hear a word and find the picture that rhymes with it",
    howTo: "Words rhyme when their endings sound the same: cat, hat, bat",
  },
  {
    id: "syllables",
    title: "Clap the syllables",
    summary: "Clap each beat in a word and count the claps",
    howTo:
      "Put a hand under your chin. Each time your chin drops, that is one syllable",
  },
  {
    id: "syllable-blend",
    title: "Put the word together",
    summary: "Hear a word in parts, join the parts and find the picture",
    howTo: "Say the parts faster and faster until they join into one word",
  },
  {
    id: "first-sound",
    title: "First sound",
    summary: "Find the picture that starts with the same sound",
    howTo:
      "Stretch the start of the word: sssun. Listen for the very first sound",
  },
  {
    id: "last-sound",
    title: "Last sound",
    summary: "Find the picture that ends with the same sound",
    howTo: "Say the word slowly and listen to the very end: ca-t",
  },
  {
    id: "odd-one-out",
    title: "Odd one out",
    summary:
      "Two pictures start with the same sound. Find the one that does not",
    howTo: "Say each word and listen only to the first sound",
  },
  {
    id: "count-sounds",
    title: "Count the sounds",
    summary: "Say a word slowly and count every sound in it",
    howTo: "Hold up a finger for each sound: c-a-t is three. sh is one sound",
  },
];

export function getSkill(id: string) {
  return skills.find((s) => s.id === id);
}
