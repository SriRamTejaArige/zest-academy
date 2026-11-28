// How the content library is packaged into courses on /alphabet.
import {
  units,
  getLesson,
  allLessons,
  TRICKY_WORDS,
  type Lesson,
  type Unit,
} from "./phonics-data";
import { spellingRules } from "./spelling-data";
import { pictures, skills } from "./awareness-data";

const lessonsOf = (...ids: string[]) =>
  ids.map((id) => {
    const l = getLesson(id);
    if (!l) throw new Error(`Unknown lesson ${id}`);
    return l;
  });
const unitLessons = (...unitIds: string[]) =>
  units
    .filter((u) => unitIds.includes(u.id))
    .flatMap((u) => u.lessons.map((l) => getLesson(l.id)!));

// ── Blending practice: 9 units, short vowels to trigraphs ──
export type BlendUnit = {
  id: string;
  title: string;
  summary: string;
  lessons: ReturnType<typeof lessonsOf>;
};

export const blendUnits: BlendUnit[] = [
  {
    id: "short-vowels",
    title: "Short vowels",
    summary: "CVC words with a, e, i, o and u",
    lessons: unitLessons("short-vowels"),
  },
  {
    id: "digraphs",
    title: "Digraphs",
    summary: "sh, ch, th, wh, ph, ng and nk",
    lessons: unitLessons("digraphs"),
  },
  {
    id: "beginning-blends",
    title: "Beginning blends",
    summary: "l-, r- and s-blends, then three-letter blends",
    lessons: unitLessons("beginning-blends"),
  },
  {
    id: "ending-blends",
    title: "Ending blends",
    summary: "nd, nt, mp, st, lk, ft and blends at both ends",
    lessons: unitLessons("ending-blends"),
  },
  {
    id: "magic-e",
    title: "Magic e",
    summary: "a_e, i_e, o_e, u_e and e_e",
    lessons: unitLessons("magic-e"),
  },
  {
    id: "vowel-teams",
    title: "Vowel teams",
    summary: "ai, ay, ee, ea, oa, ow and oo",
    lessons: lessonsOf(
      "ai",
      "ay",
      "ee",
      "ea",
      "oa",
      "ow-snow",
      "oo-moon",
      "oo-book",
      "ew",
    ),
  },
  {
    id: "bossy-r",
    title: "Bossy r",
    summary: "ar, or, er, ir and ur",
    lessons: unitLessons("bossy-r"),
  },
  {
    id: "gliding-vowels",
    title: "Gliding vowels",
    summary: "oi, oy, ou, ow, au and aw",
    lessons: unitLessons("gliding-vowels"),
  },
  {
    id: "trigraphs",
    title: "Trigraphs",
    summary: "Three letters, one sound: igh, tch and dge",
    lessons: lessonsOf("igh", "tch", "dge"),
  },
];

// ── Decodable sentences: sound by sound, from CVC to dge ──
export type SentenceSection = {
  id: string;
  title: string;
  lessons: ReturnType<typeof lessonsOf>;
};

export const sentenceSections: SentenceSection[] = [
  { id: "cvc", title: "CVC words", lessons: unitLessons("short-vowels") },
  { id: "digraphs", title: "Digraphs", lessons: unitLessons("digraphs") },
  {
    id: "blends",
    title: "Blends",
    lessons: unitLessons("beginning-blends", "ending-blends"),
  },
  {
    id: "endings",
    title: "Word endings",
    lessons: unitLessons("word-endings"),
  },
  { id: "magic-e", title: "Magic e", lessons: unitLessons("magic-e") },
  {
    id: "vowel-teams",
    title: "Vowel teams",
    lessons: unitLessons("long-a-e", "long-i-o", "oo-ew-ue"),
  },
  { id: "bossy-r", title: "Bossy r", lessons: unitLessons("bossy-r") },
  {
    id: "gliding",
    title: "Gliding vowels",
    lessons: unitLessons("gliding-vowels"),
  },
  {
    id: "advanced",
    title: "Soft c and g, tch, dge and more",
    lessons: unitLessons("soft-c-g", "tricky-spellings"),
  },
];
export const sentenceLessons = sentenceSections.flatMap((s) => s.lessons);

// ── Fluency kits ──
export type FluencyKit = {
  id: string;
  title: string;
  summary: string;
  lessons: Lesson[];
};

export const fluencyKits: FluencyKit[] = [
  {
    id: "cvc",
    title: "CVC words",
    summary: "Three-sound words with short vowels",
    lessons: unitLessons("short-vowels"),
  },
  {
    id: "digraphs",
    title: "Digraph words",
    summary: "Words with sh, ch, th, ng and nk",
    lessons: unitLessons("digraphs"),
  },
  {
    id: "blends",
    title: "Blend words",
    summary: "Blends at the start, the end and both",
    lessons: unitLessons("beginning-blends", "ending-blends"),
  },
  {
    id: "long-vowels",
    title: "Long vowels",
    summary: "Magic e and vowel teams",
    lessons: unitLessons("magic-e", "long-a-e", "long-i-o", "oo-ew-ue"),
  },
];

// ── Flashcard decks ──
export type Flashcard = {
  front: string;
  back: string;
  say: string;
  units?: boolean;
};
export type Deck = {
  id: string;
  title: string;
  summary: string;
  cards: Flashcard[];
};

function soundDeck(): Flashcard[] {
  const seen = new Set<string>();
  const cards: Flashcard[] = [];
  for (const l of allLessons) {
    for (const s of l.sounds) {
      const key = `${s.g}|${s.sound}`;
      if (seen.has(key)) continue;
      seen.add(key);
      cards.push({
        front: s.g,
        back: `says ${s.sound} as in ${s.keyword}`,
        say: s.keyword,
      });
    }
  }
  return cards;
}

function unitDeck(u: Unit): Flashcard[] {
  return u.lessons.flatMap((l) =>
    l.words.map((w) => ({ front: w, back: w, say: w, units: true })),
  );
}

export const decks: Deck[] = [
  {
    id: "sounds",
    title: "Sound cards",
    summary: "Every spelling taught in the course, with its sound and keyword",
    cards: soundDeck(),
  },
  {
    id: "tricky-words",
    title: "Tricky words",
    summary: "Common words learned by sight",
    cards: TRICKY_WORDS.map((w) => ({
      front: w,
      back: "Say it, spell it, say it again",
      say: w,
    })),
  },
  ...units.map((u) => ({
    id: `unit-${u.number}`,
    title: `Unit ${u.number}: ${u.title}`,
    summary: u.summary,
    cards: unitDeck(u),
  })),
];

// ── Course catalogue ──
export type CourseCard = {
  id: string;
  to: string;
  title: string;
  summary: string;
  ages: string;
  meta: string;
};

const book1 = units.filter((u) => u.book === 1);
const book2 = units.filter((u) => u.book === 2);
const count = (us: Unit[]) => us.reduce((n, u) => n + u.lessons.length, 0);

export const courses: CourseCard[] = [
  {
    id: "phonics-1",
    to: "/alphabet/phonics",
    title: "Phonics, book 1",
    summary:
      "From the first letter sounds to reading words with digraphs, blends and endings",
    ages: "3–6",
    meta: `${book1.length} units · ${count(book1)} lessons`,
  },
  {
    id: "phonics-2",
    to: "/alphabet/phonics",
    title: "Phonics, book 2",
    summary:
      "Magic e, vowel teams, bossy r and gliding vowels, up to words like caterpillar",
    ages: "5–8",
    meta: `${book2.length} units · ${count(book2)} lessons`,
  },
  {
    id: "blending",
    to: "/alphabet/blending",
    title: "Blending practice",
    summary:
      "Lines of words to sound out and blend, from short vowels to trigraphs",
    ages: "4–7",
    meta: `${blendUnits.length} units · ${new Set(blendUnits.flatMap((b) => b.lessons.flatMap((l) => l.words))).size} words`,
  },
  {
    id: "sentences",
    to: "/alphabet/sentences",
    title: "Decodable sentences",
    summary:
      "Sentences sorted sound by sound, from CVC words to dge, with a check after each set",
    ages: "4–8",
    meta: `${sentenceLessons.length} sets · ${sentenceLessons.reduce((n, l) => n + l.sentences.length, 0)} sentences`,
  },
  {
    id: "spelling",
    to: "/alphabet/spelling",
    title: "Spelling rules",
    summary:
      "The rules that make English spelling predictable, each with practice and dictation",
    ages: "6–9",
    meta: `${spellingRules.length} rules · 2 levels`,
  },
  {
    id: "fluency",
    to: "/alphabet/fluency",
    title: "Fluency kits",
    summary:
      "One-minute timed reading with words-correct-per-minute scores and a progress chart",
    ages: "5–8",
    meta: `${fluencyKits.length} kits`,
  },
  {
    id: "flashcards",
    to: "/alphabet/flashcards",
    title: "Flashcards",
    summary: "Sound cards, tricky words and a word deck for every unit",
    ages: "3–8",
    meta: `${decks.length} decks · ${decks.reduce((n, d) => n + d.cards.length, 0)} cards`,
  },
  {
    id: "word-bank",
    to: "/alphabet/word-bank",
    title: "Word bank",
    summary: "Every word in the course, searchable and sorted by sound",
    ages: "Teachers",
    meta: `${new Set(allLessons.flatMap((l) => l.words.map((w) => w.toLowerCase()))).size} words`,
  },
  {
    id: "awareness",
    to: "/alphabet/awareness",
    title: "Phonemic awareness",
    summary:
      "Listening games for rhyme, syllables and sounds, before any letters",
    ages: "3–5",
    meta: `${skills.length} games · ${pictures.length} pictures`,
  },
];
