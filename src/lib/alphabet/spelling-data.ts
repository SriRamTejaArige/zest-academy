// 26 English spelling rules in two levels. Original Zest wording.
// `pairs` are [correct, wrong] spellings for the listen-and-choose practice.

export type SpellingRule = {
  id: string;
  number: number;
  level: 1 | 2;
  title: string;
  rule: string;
  examples: string[];
  exceptions: string[];
  pairs: [string, string][];
};

function R(
  id: string,
  number: number,
  title: string,
  rule: string,
  examples: string,
  exceptions: string,
  pairs: string,
): SpellingRule {
  return {
    id,
    number,
    level: number <= 10 ? 1 : 2,
    title,
    rule,
    examples: examples.split(/\s+/).filter(Boolean),
    exceptions: exceptions.split(/\s+/).filter(Boolean),
    pairs: pairs
      .split(",")
      .map((p) => p.trim().split("/") as [string, string])
      .filter((p) => p.length === 2),
  };
}

export const spellingRules: SpellingRule[] = [
  R(
    "every-syllable-has-a-vowel",
    1,
    "Every syllable has a vowel",
    "Each beat in a word needs a vowel: a, e, i, o, u, or sometimes y. When you clap a word, every clap has one.",
    "cat rab-bit pic-nic sun-set nap-kin gym sky hap-py",
    "",
    "rabbit/rabbt, picnic/picnc, napkin/napkn, sunset/sunst, muffin/muffn, basket/baskt",
  ),
  R(
    "q-takes-u",
    2,
    "q is followed by u",
    "In English words, q almost always has u straight after it. Together they say /kw/.",
    "queen quick quiz quilt quack squid square question",
    "Qatar Iraq",
    "queen/qeen, quick/qick, quiz/qiz, quilt/qilt, squid/sqid, quack/qack",
  ),
  R(
    "no-v-at-the-end",
    3,
    "Words do not end in v",
    "English words do not end in the letter v. Add a silent e: have, give, love.",
    "have give live love glove five drive save",
    "rev",
    "have/hav, give/giv, love/luv, glove/gluv, five/fiv, drive/driv",
  ),
  R(
    "floss",
    4,
    "Double f, l, s and z",
    "In a one-syllable word with a short vowel, double the f, l, s or z at the end: off, bell, kiss, buzz.",
    "off cliff stuff bell hill doll kiss dress buzz fizz",
    "if of this us bus yes gas pal",
    "bell/bel, kiss/kis, stuff/stuf, buzz/buz, hill/hil, dress/dres",
  ),
  R(
    "c-or-k",
    5,
    "c or k at the start",
    "Use k before e, i or y. Use c before a, o, u or a consonant.",
    "cat cot cup crab kid kit kept sky",
    "kangaroo koala kayak",
    "cat/kat, kit/cit, cup/kup, kid/cid, cot/kot, kept/cept",
  ),
  R(
    "ck-or-k",
    6,
    "ck or k at the end",
    "Use ck straight after a short vowel. Use k after a consonant, a long vowel or a vowel team.",
    "duck sock back kick milk bank cake week",
    "yak trek",
    "duck/duk, milk/milck, back/bak, bank/banck, sock/sok, week/weeck",
  ),
  R(
    "tch-or-ch",
    7,
    "tch or ch",
    "Use tch straight after a short vowel. Use ch after a consonant, a long vowel or a vowel team.",
    "catch fetch itch hutch lunch bench beach coach",
    "much such rich which",
    "catch/cach, lunch/luntch, itch/ich, beach/beatch, fetch/fech, bench/bentch",
  ),
  R(
    "dge-or-ge",
    8,
    "dge or ge",
    "Use dge straight after a short vowel. Use ge after a consonant or a long vowel.",
    "badge hedge bridge fudge huge large cage page",
    "",
    "badge/bage, huge/hudge, hedge/hege, large/lardge, fudge/fuge, cage/cadge",
  ),
  R(
    "magic-e",
    9,
    "Silent e changes the vowel",
    "A silent e at the end makes the vowel before it say its name: cap becomes cape, kit becomes kite.",
    "cape kite hope cube made bike note tune",
    "have give love come some",
    "kite/kit, cape/cap, hope/hop, cube/cub, note/not, pine/pin",
  ),
  R(
    "soft-c",
    10,
    "Soft c",
    "c says /s/ when e, i or y comes next. Otherwise it says /k/.",
    "city cell face ice rice pencil cycle place",
    "",
    "city/sity, face/fase, ice/ise, pencil/pensil, cycle/sycle, place/plase",
  ),
  R(
    "soft-g",
    11,
    "Soft g",
    "g usually says /j/ when e, i or y comes next. Otherwise it says /g/.",
    "gem giant gym age cage page huge magic",
    "get give girl gift",
    "gem/jem, giant/jiant, cage/caje, page/paje, magic/majic, huge/huje",
  ),
  R(
    "ai-or-ay",
    12,
    "ai or ay",
    "ai goes in the middle of a word. ay goes at the end.",
    "rain wait paint train day play tray stay",
    "crayon",
    "rain/rayn, play/plai, wait/wayt, day/dai, paint/paynt, tray/trai",
  ),
  R(
    "oi-or-oy",
    13,
    "oi or oy",
    "oi goes in the middle of a word. oy goes at the end.",
    "coin oil point join boy toy joy enjoy",
    "oyster",
    "coin/coyn, boy/boi, oil/oyl, toy/toi, point/poynt, enjoy/enjoi",
  ),
  R(
    "ou-or-ow",
    14,
    "ou or ow",
    "For the /ow/ sound, ou goes in the middle. ow goes at the end, or before n, l or d.",
    "out cloud house mouth cow now town owl",
    "",
    "cloud/clowd, cow/cou, house/howse, town/toun, mouth/mowth, owl/oul",
  ),
  R(
    "au-or-aw",
    15,
    "au or aw",
    "For the /aw/ sound, au goes at the start or middle. aw goes at the end, or before n or l.",
    "sauce haul launch August saw paw lawn crawl",
    "",
    "sauce/sawce, saw/sau, launch/lawnch, paw/pau, haul/hawl, lawn/laun",
  ),
  R(
    "y-at-the-end",
    16,
    "y at the end of a word",
    "At the end of a one-syllable word, y says /igh/. At the end of a longer word, it usually says /ee/.",
    "my fly sky cry happy funny baby lady",
    "",
    "happy/happee, fly/fli, funny/funnee, my/mi, baby/babee, cry/cri",
  ),
  R(
    "s-or-es",
    17,
    "Plurals: s or es",
    "Most words add s for more than one. Add es after s, x, z, sh or ch: you can hear the extra beat.",
    "cats dogs boxes foxes dishes wishes lunches buses",
    "",
    "boxes/boxs, cats/cates, dishes/dishs, lunches/lunchs, dogs/doges, buses/buss",
  ),
  R(
    "y-to-ies",
    18,
    "Plurals of words ending in y",
    "If a consonant comes before the y, change y to i and add es. If a vowel comes before it, just add s.",
    "babies puppies cities ladies toys days keys boys",
    "",
    "babies/babys, toys/toies, cities/citys, days/daies, puppies/puppys, keys/keies",
  ),
  R(
    "doubling",
    19,
    "Doubling before a suffix",
    "One syllable, one short vowel, one consonant at the end: double that consonant before adding ing, ed or er.",
    "hopping running sitting bigger shopped swimmer jumping raining",
    "fix box mix",
    "running/runing, hopping/hoping, sitting/siting, jumping/jumpping, bigger/biger, shopped/shoped",
  ),
  R(
    "drop-the-e",
    20,
    "Drop the silent e",
    "Drop the silent e before a suffix that starts with a vowel (making). Keep it before a suffix that starts with a consonant (hopeful).",
    "making riding hoped baker smiling hopeful lovely safely",
    "being seeing",
    "making/makeing, riding/rideing, hopeful/hopful, hoped/hopeed, lovely/lovly, smiling/smileing",
  ),
  R(
    "ed-endings",
    21,
    "The three sounds of ed",
    "The past tense ending is spelled ed, even when it sounds like /t/ (jumped), /d/ (filled) or /id/ (landed).",
    "jumped kicked helped filled played yelled landed wanted",
    "",
    "jumped/jumpt, filled/filld, landed/landid, kicked/kickt, played/playd, wanted/wantid",
  ),
  R(
    "y-to-i",
    22,
    "Change y to i before a suffix",
    "When a word ends in a consonant and y, change the y to i before adding a suffix. Keep the y before ing.",
    "happier happiness cried tried funnier crying trying played",
    "",
    "happier/happyer, cried/cryed, crying/criing, funnier/funnyer, played/plaied, tried/tryed",
  ),
  R(
    "i-before-e",
    23,
    "i before e",
    "When the sound is /ee/, write ie, except straight after c, where it is ei.",
    "field chief piece thief shield receive ceiling receipt",
    "seize weird protein",
    "field/feild, piece/peice, receive/recieve, chief/cheif, ceiling/cieling, thief/theif",
  ),
  R(
    "ful-has-one-l",
    24,
    "The suffix ful has one l",
    "As a word on its own, full has two l's. As an ending, it has only one: helpful, careful.",
    "helpful careful thankful hopeful playful useful painful joyful",
    "",
    "helpful/helpfull, useful/usefull, careful/carefull, thankful/thankfull, playful/playfull, painful/painfull",
  ),
  R(
    "al-has-one-l",
    25,
    "The prefix al has one l",
    "When all joins the start of another word, it drops an l: also, always, almost.",
    "also always almost already although altogether",
    "",
    "also/allso, always/allways, almost/allmost, already/allready, although/allthough, altogether/alltogether",
  ),
  R(
    "le-endings",
    26,
    "Words ending in le",
    "After a short vowel, double the consonant before le (little, apple). After a long vowel, use one (table, title).",
    "apple bubble little middle puzzle table title noble",
    "",
    "little/litle, apple/aple, table/tabble, bubble/buble, middle/midle, puzzle/puzle",
  ),
];

export function getRule(id: string) {
  return spellingRules.find((r) => r.id === id);
}
