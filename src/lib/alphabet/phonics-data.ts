// Zest phonics path: 17 units in two books, from first letter sounds to long words.
// All words, sentences and tips are original Zest content. Sentences are written to
// be decodable with the sounds taught so far, plus the tricky words in TRICKY_WORDS.

export type SoundCard = { g: string; sound: string; keyword: string };

export type Lesson = {
  id: string;
  title: string;
  tip: string;
  sounds: SoundCard[];
  words: string[];
  sentences: string[];
};

export type Unit = {
  id: string;
  number: number;
  book: 1 | 2;
  title: string;
  summary: string;
  lessons: Lesson[];
};

/** "sh:/sh/:ship, ch:/ch/:chip" → sound cards */
function cards(spec: string): SoundCard[] {
  if (!spec.trim()) return [];
  return spec.split(",").map((part) => {
    const [g, sound, keyword] = part.split(":").map((s) => s.trim());
    return { g, sound, keyword };
  });
}

function L(
  id: string,
  title: string,
  sounds: string,
  words: string,
  sentences: string,
  tip: string,
): Lesson {
  return {
    id,
    title,
    tip,
    sounds: cards(sounds),
    words: words.split(/\s+/).filter(Boolean),
    sentences: sentences
      .split("|")
      .map((s) => s.trim())
      .filter(Boolean),
  };
}

export const units: Unit[] = [
  // ───────────── Book 1: sounds to reading ─────────────
  {
    id: "first-sounds",
    number: 1,
    book: 1,
    title: "First sounds",
    summary:
      "Eight high-use letter sounds, chosen so children can blend real words in the first week",
    lessons: [
      L(
        "s-a-t-p",
        "s, a, t, p",
        "s:/s/:sun, a:/a/:ant, t:/t/:tap, p:/p/:pan",
        "at sat pat tap sap pats taps spat",
        "Pat sat.|Tap, tap, pat.|Pat taps.",
        "Keep the sounds short: /s/, not 'suh'. Clipped sounds blend more easily.",
      ),
      L(
        "i-n-m-d",
        "i, n, m, d",
        "i:/i/:ink, n:/n/:net, m:/m/:map, d:/d/:dot",
        "in pin tin man map dip mad sit and sand mist dim",
        "Tim and Pam sit.|Dad sat in sand.|A man taps a tin.|Pip is mad.",
        "Point under each letter as you say its sound, then sweep your finger under the word to blend.",
      ),
    ],
  },
  {
    id: "more-sounds",
    number: 2,
    book: 1,
    title: "More letter sounds",
    summary: "Ten more sounds, including the two ways to write /k/",
    lessons: [
      L(
        "g-o-c-k",
        "g, o, c, k",
        "g:/g/:gum, o:/o/:octopus, c:/k/:cat, k:/k/:kit",
        "dog got cot cap kid kit pot dig cod pig cat gap",
        "The dog got a cap.|Kim can dig in a pit.|A cat sat on a pot.|Pop the cot on top.",
        "c and k make the same sound. A later lesson shows which one to use.",
      ),
      L(
        "ck-e-u-r",
        "ck, e, u, r",
        "ck:/k/:duck, e:/e/:egg, u:/u/:up, r:/r/:red",
        "duck sock neck pen red run sun cup rug peck tuck rock",
        "The red duck can run.|Put a sock on the rock.|A pup is in the sun.|Ken got a cup and a pen.",
        "Short e and short i sound close. Make a wide smile for /e/.",
      ),
      L(
        "h-b-f-l",
        "h, b, f, l",
        "h:/h/:hat, b:/b/:bat, f:/f/:fan, l:/l/:leg",
        "hat hen bat bed fan fig leg lip bus fun hot lab",
        "The hen is in the bed.|Bob had fun in the sun.|A bat bit the fig.|Let the fat cat nap.",
        "Lips pop for /b/. For /f/, the top teeth rest on the bottom lip.",
      ),
    ],
  },
  {
    id: "last-letters",
    number: 3,
    book: 1,
    title: "The last letters",
    summary:
      "The rarer letters, qu, and the double letters at the end of short words",
    lessons: [
      L(
        "j-v-w-x",
        "j, v, w, x",
        "j:/j/:jam, v:/v/:van, w:/w/:web, x:/ks/:box",
        "jam jet jog van vet web wet wig box fox six mix",
        "Jen has jam on a bun.|The vet has a red van.|A fox is in the box.|Mix six eggs in a pot.",
        "x makes two sounds together: /k/ and /s/.",
      ),
      L(
        "y-z-qu",
        "y, z, qu",
        "y:/y/:yak, z:/z/:zip, qu:/kw/:quiz",
        "yes yet yum zip zap zigzag quit quiz quick quack",
        "Yes, we can zip it up.|The duck can quack.|Quick, get the quiz.|Zig and zag up the hill.",
        "q almost never goes without u. Teach qu together as /kw/.",
      ),
      L(
        "ff-ll-ss-zz",
        "ff, ll, ss, zz",
        "ff:/f/:cliff, ll:/l/:bell, ss:/s/:kiss, zz:/z/:buzz",
        "off puff huff bell doll hill fill mess kiss boss buzz fizz",
        "The bell fell off the hill.|Jess will kiss the doll.|A bug can buzz.|Puff, puff, huff.",
        "Two letters, one sound. Double letters come at the end of short words.",
      ),
    ],
  },
  {
    id: "short-vowels",
    number: 4,
    book: 1,
    title: "Short vowel words",
    summary:
      "Consonant–vowel–consonant words, one short vowel at a time, then all mixed",
    lessons: [
      L(
        "short-a",
        "Short a",
        "a:/a/:apple",
        "cat bag jam map van ham rat fan cap bat hat pan",
        "The cat sat on a bag.|Dad had ham and jam.|Pam has a map in the van.|A fat rat ran at the cat.|Can Sam pat the cat?|Put the hat in the bag.",
        "Ask: what is the middle sound? The vowel in the middle is the trickiest part.",
      ),
      L(
        "short-e",
        "Short e",
        "e:/e/:egg",
        "bed hen net pen web leg ten wet jet red vet peg",
        "Ten hens get wet.|Ben has a red pen.|The jet is up, up, up.|Let the vet get the pet.|Meg fell on the bed.|Get the net, Ted.",
        "Check the vowel by swapping in the keyword: e as in egg.",
      ),
      L(
        "short-i",
        "Short i",
        "i:/i/:igloo",
        "pig sit lid fin wig zip big hit dig kid tin win",
        "The big pig can sit.|Tim hid the lid.|Did the kid win?|Dig, dig, dig in the pit.|Pin the wig on the kid.|It is a big tin.",
        "Play swap the vowel: pin, pan, pen. Same word, new middle sound.",
      ),
      L(
        "short-o",
        "Short o",
        "o:/o/:octopus",
        "dog pot log top hop fox mop box cot rod hot job",
        "A dog can hop on a log.|Mom got a hot pot.|The fox is on top of the box.|Bob has a job.|Tom got a rod.|Mop the hot spot.",
        "The mouth makes an O shape. Try it in a mirror.",
      ),
      L(
        "short-u",
        "Short u",
        "u:/u/:umbrella",
        "bus cup sun mud bug hut rug tub nut run gum pup",
        "A bug is in the mud.|Run to the bus in the sun.|The pup is in the tub.|Gus has a cup of nuts.|Hum and run up the hill.|Tuck the rug in the hut.",
        "/u/ is the sound you make when you are surprised: uh.",
      ),
      L(
        "mixed-vowels",
        "Mixed short vowels",
        "a:/a/:apple, e:/e/:egg, i:/i/:igloo, o:/o/:octopus, u:/u/:umbrella",
        "cap pen kit hot gum jet nap fun wax fog lip bud",
        "The kid had fun in the sun.|Get a hot dog and a cup.|A red bug sat on the lid.|Jen and Max nap in the hut.|The dog dug in the mud.|Pat the pup on the rug.",
        "Every vowel is in play now. Check the middle sound each time.",
      ),
    ],
  },
  {
    id: "digraphs",
    number: 5,
    book: 1,
    title: "Digraphs",
    summary: "Two letters that make one sound: sh, ch, th, wh, ph, ng and nk",
    lessons: [
      L(
        "sh",
        "sh",
        "sh:/sh/:ship",
        "ship shop fish dish shed wish cash shut shell rush shin gush",
        "A fish is in the dish.|Shut the shed.|Run to the shop with the cash.|Josh has a red shell.|I wish I had a ship.|Rush to the bus.",
        "Finger to lips: shh. Two letters, one sound.",
      ),
      L(
        "ch",
        "ch",
        "ch:/ch/:chip",
        "chip chin chop chat much rich chest lunch bench chick such check",
        "Chad had chips at lunch.|Chop the log on the bench.|The chick sat in the sun.|Check the chest.|I had such fun.|Sit on the bench and chat.",
        "ch sounds like a little train: ch, ch, ch.",
      ),
      L(
        "th",
        "th",
        "th:/th/:thumb",
        "this that then with bath moth thin math thud them thick path",
        "This moth is thin.|Then I had a bath.|Seth ran up the path.|That is a thick log.|Sit with them.|The bag fell with a thud.",
        "The tongue peeks out between the teeth.",
      ),
      L(
        "wh",
        "wh",
        "wh:/w/:whale",
        "when which whip whiz whim whisk wham whiff",
        "When can we chat?|Which chip is big?|Whisk the eggs.|Wham, the lid shut.",
        "wh starts many question words: when, which, what.",
      ),
      L(
        "ph",
        "ph",
        "ph:/f/:phone",
        "phone photo graph Phil dolphin elephant",
        "Phil has a phone.|Get a photo of the dolphin.|The elephant is big.",
        "ph says /f/. It often turns up in words that came from Greek, like phone and graph.",
      ),
      L(
        "ng",
        "ng",
        "ng:/ng/:ring",
        "ring king sing long song hang wing lung bang thing sting rang",
        "The king can sing a long song.|Hang the ring on the peg.|A bug has a wing.|Bang went the lid.|This is a long thing.|The bell rang.",
        "ng is made at the back of the throat. Hum it.",
      ),
      L(
        "nk",
        "nk",
        "nk:/ngk/:bank",
        "bank pink sink think honk junk tank wink drink trunk thank skunk",
        "The pink pig is in the sink.|Think of a long drink.|Honk, honk went the van.|Put the junk in the trunk.|The skunk can wink.|Thank Mum for the tank.",
        "nk is ng plus a quick /k/. Say bank slowly and listen.",
      ),
    ],
  },
  {
    id: "beginning-blends",
    number: 6,
    book: 1,
    title: "Beginning blends",
    summary:
      "Two or three consonants at the start of a word, each keeping its own sound",
    lessons: [
      L(
        "l-blends",
        "l-blends",
        "bl:/bl/:block, cl:/cl/:clap, fl:/fl/:flag, gl:/gl/:glad, pl:/pl/:plum, sl:/sl/:slip",
        "clap flag plum slip glad block flip plan clock flat glum slim",
        "Clap for the flag.|I am glad the plum did not slip.|Glen has a plan.|Slip on a black sock.|Flip the flat block.|The clock is on the bench.",
        "In a blend you can hear both sounds: b and l, not one new sound.",
      ),
      L(
        "r-blends",
        "r-blends",
        "br:/br/:brick, cr:/cr/:crab, dr:/dr/:drum, fr:/fr/:frog, gr:/gr/:grin, tr:/tr/:truck",
        "frog drum trip grin crab brick trap drip from grab crib trot",
        "The frog sat on a brick.|A crab got in the trap.|Fred can drum.|Grab the red crab.|We went on a trip.|The drip fell in the cup.",
        "Say the first sound, then glide into the r: f-rrr-og.",
      ),
      L(
        "s-blends",
        "s-blends",
        "sk:/sk/:skip, sm:/sm/:smell, sn:/sn/:snap, sp:/sp/:spin, st:/st/:stop, sw:/sw/:swim",
        "stop snap spin swim skip step sniff spot smell sled swap stem",
        "Stop and swim to the spot.|Skip, step and spin.|The dog can sniff and smell.|Snap the stem.|Swap the sled for a cap.|Stan has a spot on his chin.",
        "Hold the s like a snake, then add the next sound.",
      ),
      L(
        "three-letter-blends",
        "Three-letter blends",
        "scr:/scr/:scrub, spl:/spl/:splash, spr:/spr/:spring, str:/str/:string",
        "scrub scrap splash split spring sprint string strap strip struck scrunch strong",
        "Splash in the pond.|Scrub the pot.|Strap it on.|The string is strong.|Sprint to the end.|Split the plum in half.",
        "Three consonants, three sounds. Say each one: s-t-r.",
      ),
    ],
  },
  {
    id: "ending-blends",
    number: 7,
    book: 1,
    title: "Ending blends",
    summary: "Blends at the end of a word, then blends at both ends",
    lessons: [
      L(
        "nd-nt",
        "nd and nt",
        "nd:/nd/:hand, nt:/nt/:tent",
        "hand sand band pond wind end tent ant hunt mint went bent",
        "Dig in the sand with a hand.|The ant went in the tent.|Hunt for the pond.|The wind bent the stem.|This is the end.|Mint is in the pot.",
        "Ending blends are easy to drop. Ask: how many sounds can you hear at the end?",
      ),
      L(
        "mp-st",
        "mp and st",
        "mp:/mp/:jump, st:/st/:nest",
        "jump lamp camp bump pump nest best fast list must rest dust",
        "Jump on the bump.|The best nest is on top.|Run fast to camp.|Rest by the lamp.|I must rest.|Dust the list.",
        "Tap a finger for each sound: j-u-m-p is four taps.",
      ),
      L(
        "lk-ft-sk-lt",
        "lk, ft, sk and lt",
        "lk:/lk/:milk, ft:/ft/:gift, sk:/sk/:desk, lt:/lt/:belt",
        "milk silk gift lift soft left desk mask task belt melt felt",
        "Lift the soft gift.|Milk is on the desk.|The belt is on the left.|The jam felt soft.|Ask for a mask.|Let it melt in the sun.",
        "Say the word slowly and stretch the end: mi-l-k.",
      ),
      L(
        "both-ends",
        "Blends at both ends",
        "",
        "stamp crust frost blend crisp trunk plant twist drink grand skunk print",
        "Plant it in the frost.|The crust is crisp.|Print a stamp.|Twist and drink.|A skunk sat on a trunk.|Grand, said Fred.",
        "Now there are blends at the start and the end. Read the word in two chunks: st-amp.",
      ),
    ],
  },
  {
    id: "word-endings",
    number: 8,
    book: 1,
    title: "Word endings",
    summary: "Adding -s, -es, -ing and -ed to words children can already read",
    lessons: [
      L(
        "ending-s",
        "Adding s",
        "s:/s/:cats, s:/z/:dogs",
        "cats dogs hats pigs bugs pens cups beds legs ships chicks nests",
        "Six cats sat on the beds.|The pigs dig.|Get the cups and pens.|The ships went fast.|The chicks sit in the nests.|Bugs have six legs.",
        "Add s to mean more than one. It can say /s/ (cats) or /z/ (dogs).",
      ),
      L(
        "ending-es",
        "Adding es",
        "es:/iz/:boxes",
        "boxes foxes dishes wishes lunches benches buses kisses glasses dresses brushes inches",
        "Two foxes sat in the boxes.|Wash the dishes.|Pack the lunches in the bags.|Sit on the benches.|The buses stop at the end.|Put the brushes in the glasses.",
        "Add es when a word ends in s, x, z, sh or ch. You can hear the extra beat: box-es.",
      ),
      L(
        "ending-ing",
        "Adding ing",
        "ing:/ing/:jumping",
        "jumping singing resting helping fishing camping kicking spilling melting dressing thinking yelling",
        "The frog is jumping.|We went fishing.|Mum is resting.|Stop kicking the bench.|I am thinking.|The jam is melting in the sun.",
        "ing is one chunk. Cover it, read the base word, then add ing.",
      ),
      L(
        "ending-ed",
        "Adding ed",
        "ed:/t/:jumped, ed:/d/:yelled, ed:/id/:landed",
        "jumped helped kicked yelled filled spilled landed rested melted dusted fished hunted",
        "The frog jumped and landed.|Dad helped me.|I spilled the milk.|We rested in the tent.|The cat hunted a bug.|Jill filled the cup.",
        "ed can sound like /t/, /d/ or /id/. Try each and pick the one that sounds like a real word.",
      ),
    ],
  },

  // ───────────── Book 2: long vowels to long words ─────────────
  {
    id: "magic-e",
    number: 9,
    book: 2,
    title: "Magic e",
    summary: "A silent e at the end makes the vowel say its name",
    lessons: [
      L(
        "a-e",
        "a_e",
        "a_e:/ay/:cake",
        "cake game lake tape name gate made plate shake snake grape cave",
        "Make a cake by the lake.|The snake is in the cave.|Shut the gate.|We made a game.|Put the grapes on a plate.|What is the name of the snake?",
        "The e at the end is silent, but it makes the vowel say its name: cap becomes cape.",
      ),
      L(
        "i-e",
        "i_e",
        "i_e:/igh/:bike",
        "bike kite time pine ride smile slide hide five line white prize",
        "It is time to ride the bike.|Hide the kite in the pine.|Five kids slide.|Mike has a white kite.|She got a prize.|Smile at the line of kids.",
        "Try the switch: kit becomes kite, pin becomes pine.",
      ),
      L(
        "o-e",
        "o_e",
        "o_e:/oa/:home",
        "home rope bone nose hope stone joke rose hole note smoke stove",
        "The dog has a bone at home.|Hop on the rope.|I hope it is a joke.|Put the stone in the hole.|Smoke came from the stove.|Write a note.",
        "hop becomes hope, not becomes note. Read the word both ways.",
      ),
      L(
        "u-e-e-e",
        "u_e and e_e",
        "u_e:/yoo/:cube, e_e:/ee/:these",
        "cube tune mule June huge cute rule flute these theme Pete use",
        "Hum a tune in June.|The mule is huge.|These cubes are cute.|Pete has a flute.|Use the rule.|The theme is fun.",
        "u_e can say /yoo/ (cube) or /oo/ (flute). e_e is rare but useful: these, Pete.",
      ),
    ],
  },
  {
    id: "long-a-e",
    number: 10,
    book: 2,
    title: "Long a and long e",
    summary: "Vowel teams ai, ay, ee and ea, and y saying /ee/",
    lessons: [
      L(
        "ai",
        "ai",
        "ai:/ay/:rain",
        "rain tail wait snail paint train mail chain nail sail rail brain",
        "Wait for the rain to stop.|The snail has a long tail.|Paint the train red.|The mail came.|Sail the ship.|Hang the chain on the nail.",
        "ai usually sits in the middle of a word: rain, wait.",
      ),
      L(
        "ay",
        "ay",
        "ay:/ay/:play",
        "play day tray stay say may way spray clay gray hay pay",
        "Can we play all day?|Stay on the way home.|Put the clay on the tray.|The hay is gray.|Spray the plants.|Say it and play it.",
        "ay usually sits at the end of a word: play, day.",
      ),
      L(
        "ee",
        "ee",
        "ee:/ee/:tree",
        "tree feet green sleep bee seed sheep week need free three street",
        "A green bee sat on the tree.|The sheep sleep.|Plant the seeds this week.|I need three seeds.|Wipe your feet.|Free the bee.",
        "Two e's together say their name: /ee/.",
      ),
      L(
        "ea",
        "ea",
        "ea:/ee/:leaf",
        "leaf seat beach read meat team clean dream sea tea eat bean",
        "A green leaf fell from the tree.|Sit on the seat at the beach.|Read and eat.|The team had tea.|I had a dream of the sea.|Clean the beans.",
        "ea and ee both say /ee/. Reading lots of words helps you remember which one.",
      ),
      L(
        "y-says-ee",
        "y saying /ee/",
        "y:/ee/:happy",
        "happy funny sunny puppy jelly party baby lady candy windy silly bunny",
        "The puppy is happy.|It is a sunny day.|The baby had jelly.|A funny bunny hops.|It is windy at the party.|That is a silly hat.",
        "At the end of a longer word, y usually says /ee/: happy, sunny.",
      ),
    ],
  },
  {
    id: "long-i-o",
    number: 11,
    book: 2,
    title: "Long i and long o",
    summary: "igh, ie and y for long i; oa, ow and oe for long o",
    lessons: [
      L(
        "igh",
        "igh",
        "igh:/igh/:light",
        "light night high right bright fight sigh might tight flight sight thigh",
        "The light is bright.|The kite is high.|The flight is at night.|Hold on tight.|It might rain.|That is the right way.",
        "igh is three letters that make one sound.",
      ),
      L(
        "ie-y",
        "ie and y",
        "ie:/igh/:pie, y:/igh/:fly",
        "pie tie lie cried tried fly sky cry dry my by spy",
        "The pie is hot.|A fly is in the sky.|Tie the bag.|Do not cry.|Dry the dish.|I tried to spy.",
        "At the end of a short word, y says /igh/: my, fly, sky.",
      ),
      L(
        "oa",
        "oa",
        "oa:/oa/:boat",
        "boat coat road goat soap toast float coach load moan foam cloak",
        "The goat got in the boat.|Put on a coat.|Toast and jam.|Soap makes foam.|The boat can float.|Go slow on the road.",
        "oa usually sits in the middle: boat, coat.",
      ),
      L(
        "ow-snow",
        "ow as in snow",
        "ow:/oa/:snow",
        "snow grow slow bow low show blow throw yellow window pillow elbow",
        "The snow is slow.|Grow a yellow plant.|Blow on the window.|Show me the bow.|Throw the pillow.|Bend the elbow low.",
        "ow at the end often says /oa/: snow, grow.",
      ),
      L(
        "oe",
        "oe",
        "oe:/oa/:toe",
        "toe toes hoe foe woe Joe goes tiptoe",
        "Joe hit his toe.|Joe goes to the shed with a hoe.|Tiptoe on your toes.",
        "oe is rare. You will see it in toe, goes and Joe.",
      ),
    ],
  },
  {
    id: "oo-ew-ue",
    number: 12,
    book: 2,
    title: "oo, ew and ue",
    summary: "The long and short oo sounds and the other ways to write /oo/",
    lessons: [
      L(
        "oo-moon",
        "oo as in moon",
        "oo:/oo/:moon",
        "moon spoon food zoo room cool pool boot tooth roof soon broom",
        "The moon is up soon.|Eat food with a spoon.|We went to the zoo.|Sweep the room with a broom.|The pool is cool.|A boot is on the roof.",
        "Long oo is the sound in moon. Make a small round mouth.",
      ),
      L(
        "oo-book",
        "oo as in book",
        "oo:/oo/ (short):book",
        "book look cook good foot wood hook took wool stood brook shook",
        "Look at the book.|Cook a good lunch.|The wood is by the brook.|Hang the coat on the hook.|She took a look.|The dog shook.",
        "Short oo is the sound in book and look. If a word sounds odd, try the other oo.",
      ),
      L(
        "ew",
        "ew",
        "ew:/oo/:grew",
        "new grew few flew chew blew drew crew stew screw threw jewel",
        "A new plant grew.|Chew the stew.|The crew drew a map.|The wind blew.|I threw a few sticks.|The bird flew.",
        "ew says /oo/ or /yoo/: grew, few.",
      ),
      L(
        "ue",
        "ue",
        "ue:/oo/:glue",
        "glue blue true clue due Sue rescue value statue argue",
        "Sue has blue glue.|Is it true?|Find the clue.|The rescue team came.|The statue is blue.",
        "ue at the end says /oo/: blue, glue, clue.",
      ),
    ],
  },
  {
    id: "bossy-r",
    number: 13,
    book: 2,
    title: "Bossy r",
    summary: "When r follows a vowel it changes the sound: ar, or, er, ir, ur",
    lessons: [
      L(
        "ar",
        "ar",
        "ar:/ar/:car",
        "car star park farm arm dark card shark yard barn jar hard",
        "The car is in the park.|A star is in the dark sky.|The farm has a barn.|Put jam in the jar.|It is hard to park.|Send a card.",
        "When r comes after a vowel, it is bossy and changes the vowel sound.",
      ),
      L(
        "or",
        "or",
        "or:/or/:fork",
        "fork horn corn storm sport born short fort north torch for morning",
        "Eat corn with a fork.|The storm is short.|The torch is on.|We play sport in the morning.|Toot the horn.|The fort is north.",
        "or says /or/ as in fork and corn.",
      ),
      L(
        "er",
        "er",
        "er:/er/:her",
        "her fern herd term perch germ verb clerk ladder better sister winter",
        "Her sister has a fern.|It is winter.|This is better.|The bird sat on the perch.|Get the ladder.|A herd ran past.",
        "er, ir and ur all make the same sound. er is the most common, especially at the end: sister, winter.",
      ),
      L(
        "ir",
        "ir",
        "ir:/er/:bird",
        "bird girl shirt first third skirt dirt stir twirl birth thirst chirp",
        "The girl has a red shirt.|A bird can chirp.|Stir the jam.|I was first.|The skirt has dirt on it.|Twirl in the skirt.",
        "ir says /er/ as in bird and girl.",
      ),
      L(
        "ur",
        "ur",
        "ur:/er/:turn",
        "turn hurt burn church nurse purse curl burst surf fur purple turtle",
        "Turn left at the church.|The nurse has a purse.|The cat has soft fur.|Do not burn the toast.|A purple turtle swims.|The bag burst.",
        "ur says /er/ as in turn and nurse.",
      ),
    ],
  },
  {
    id: "gliding-vowels",
    number: 14,
    book: 2,
    title: "Gliding vowels",
    summary: "Vowel sounds that slide: oi, oy, ou, ow, au and aw",
    lessons: [
      L(
        "oi-oy",
        "oi and oy",
        "oi:/oi/:coin, oy:/oi/:boy",
        "coin oil soil point join boil toy boy joy enjoy royal soy",
        "The boy has a toy.|Boil the oil.|Point to the coin.|Join in and enjoy.|Plant it in the soil.",
        "oi sits in the middle (coin), oy at the end (boy).",
      ),
      L(
        "ou",
        "ou",
        "ou:/ow/:cloud",
        "out cloud shout mouth house round found sound loud count proud mouse",
        "The mouse ran out of the house.|Count the clouds.|Shout out loud.|I found a round stone.|What is that sound?",
        "ou often says /ow/, as if you hurt your finger: out, cloud.",
      ),
      L(
        "ow-cow",
        "ow as in cow",
        "ow:/ow/:cow",
        "cow now how down town brown owl crown clown frown growl towel",
        "The brown cow sat down.|The clown has a crown.|Go to town now.|The dog can growl.|The owl is up at night.|Dry off with a towel.",
        "ow can say /ow/ (cow) or /oa/ (snow). Try both and pick the real word.",
      ),
      L(
        "au",
        "au",
        "au:/aw/:sauce",
        "sauce haul launch fault cause August author pause autumn Paul",
        "Paul has hot sauce.|Pause and haul in the net.|It is not my fault.|The author came in August.|Launch the boat.",
        "au says /aw/ and usually sits at the start or middle of a word.",
      ),
      L(
        "aw",
        "aw",
        "aw:/aw/:saw",
        "saw paw draw straw claw yawn lawn crawl dawn jaw hawk raw",
        "I saw a hawk at dawn.|The baby can crawl on the lawn.|Draw a claw.|Do not yawn.|The cat has a soft paw.|Sip it with a straw.",
        "aw usually comes at the end or before n or l: saw, lawn, crawl.",
      ),
    ],
  },
  {
    id: "soft-c-g",
    number: 15,
    book: 2,
    title: "Soft c and soft g",
    summary: "c saying /s/ and g saying /j/ before e, i and y",
    lessons: [
      L(
        "soft-c",
        "Soft c",
        "c:/s/:city",
        "city cell cent face ice nice rice race mice place pencil circle",
        "The mice ran a race.|Rice is nice.|The city is a big place.|Draw a circle with a pencil.|Wash your face.|Ice is cold.",
        "c says /s/ when e, i or y comes next: city, ice, face.",
      ),
      L(
        "soft-g",
        "Soft g",
        "g:/j/:giant",
        "giant gem gym age page cage huge large stage magic giraffe orange",
        "The giant is huge.|The giraffe is in a large cage.|Turn the page.|Do magic on the stage.|The gem is orange.|We run in the gym.",
        "g often says /j/ when e, i or y comes next: gem, giant, gym. Get and give are exceptions.",
      ),
    ],
  },
  {
    id: "tricky-spellings",
    number: 16,
    book: 2,
    title: "Tricky spellings",
    summary: "tch, dge, silent letters and the -le ending",
    lessons: [
      L(
        "tch",
        "tch",
        "tch:/ch/:catch",
        "catch match patch watch kitchen fetch itch stitch switch witch hutch sketch",
        "Watch the dog fetch.|Patch the hole.|Flip the switch.|The rabbit is in the hutch.|Catch the ball.|Sketch the kitchen.",
        "Use tch straight after a short vowel: catch, fetch, itch.",
      ),
      L(
        "dge",
        "dge",
        "dge:/j/:bridge",
        "bridge badge edge hedge fudge judge ledge lodge ridge dodge nudge wedge",
        "The badge is on the bag.|Stop at the edge of the bridge.|Fudge is in the fridge.|Dodge the ball.|The judge sat by the hedge.",
        "Use dge straight after a short vowel: badge, hedge, fudge.",
      ),
      L(
        "kn-wr",
        "kn and wr",
        "kn:/n/:knee, wr:/r/:write",
        "knee knot knock knife knit know write wrap wrong wrist wren wreck",
        "Tie a knot.|I know how to knit.|Wrap the gift.|Knock, knock.|Write it on the card.|That is the wrong way.",
        "Some letters are silent. In kn the k is silent; in wr the w is silent.",
      ),
      L(
        "le",
        "-le",
        "le:/ul/:table",
        "table apple little bottle puzzle candle jungle purple simple turtle middle giggle",
        "The apple is on the table.|Do the puzzle.|A little turtle is in the jungle.|It is a simple game.|Giggle in the middle.",
        "le at the end of a word says /ul/: ta-ble, ap-ple.",
      ),
    ],
  },
  {
    id: "long-words",
    number: 17,
    book: 2,
    title: "Long words",
    summary:
      "Compound words, syllable splitting and -tion, all the way to caterpillar",
    lessons: [
      L(
        "compound-words",
        "Compound words",
        "",
        "sunset bathtub catfish sandbox lipstick backpack hilltop pancake rainbow sunshine football bedroom",
        "Sit on the hilltop at sunset.|Pack the backpack.|Look at the rainbow.|Kick the football in the sunshine.|The catfish swims.|Eat a pancake in the bedroom.",
        "A compound word is two small words joined: sun + set. Find the two words first.",
      ),
      L(
        "two-syllables",
        "Two short syllables",
        "",
        "rabbit picnic napkin muffin kitten basket helmet goblin dentist button trumpet insect",
        "The rabbit sat in the basket.|We had muffins at the picnic.|Put on a helmet.|The kitten has a button.|An insect is on the napkin.|Play the trumpet.",
        "Split between the two middle consonants: rab-bit, pic-nic. Read each part, then join them.",
      ),
      L(
        "tion",
        "-tion",
        "tion:/shun/:station",
        "station nation action lotion motion potion fraction section option caption portion mention",
        "The train is at the station.|Rub on lotion.|Do the action.|Read this section.|Mix the potion.",
        "tion at the end says /shun/: sta-tion, ac-tion.",
      ),
      L(
        "three-syllables",
        "Three or more syllables",
        "",
        "caterpillar butterfly elephant banana tomato dinosaur hospital computer umbrella fantastic understand remember",
        "The caterpillar is on a leaf.|A butterfly sat on the banana.|The elephant has an umbrella.|I remember the dinosaur.|It was fantastic.",
        "Clap the syllables first: cat-er-pil-lar. Then read one clap at a time.",
      ),
    ],
  },
];

/** Words that do not follow the patterns taught so far; learned by sight. */
export const TRICKY_WORDS = [
  "the",
  "to",
  "into",
  "no",
  "go",
  "so",
  "he",
  "she",
  "we",
  "me",
  "be",
  "was",
  "my",
  "by",
  "you",
  "your",
  "of",
  "said",
  "are",
  "all",
  "they",
  "do",
  "have",
  "like",
  "some",
  "come",
  "were",
  "there",
  "here",
  "one",
  "two",
  "what",
  "put",
  "want",
  "who",
  "where",
  "could",
  "would",
  "should",
  "does",
  "once",
  "walk",
  "talk",
  "water",
  "friend",
  "school",
  "people",
];

export const allLessons = units.flatMap((u) =>
  u.lessons.map((l) => ({ ...l, unit: u })),
);

export function getLesson(id: string) {
  return allLessons.find((l) => l.id === id);
}

export function lessonNeighbours(id: string) {
  const i = allLessons.findIndex((l) => l.id === id);
  return { prev: allLessons[i - 1], next: allLessons[i + 1] };
}

// Multi-letter spellings, longest first, used to split words into sound units.
const UNITS = [
  "tion",
  "igh",
  "tch",
  "dge",
  "scr",
  "spl",
  "spr",
  "str",
  "sh",
  "ch",
  "th",
  "ck",
  "ng",
  "nk",
  "wh",
  "ph",
  "qu",
  "kn",
  "wr",
  "ai",
  "ay",
  "ee",
  "ea",
  "oa",
  "ow",
  "oo",
  "ou",
  "oi",
  "oy",
  "au",
  "aw",
  "ew",
  "ue",
  "ie",
  "oe",
  "ar",
  "or",
  "er",
  "ir",
  "ur",
  "ff",
  "ll",
  "ss",
  "zz",
];
// Blends are taught as two sounds, so they are only grouped inside blend lessons.
const BLENDS = new Set(["scr", "spl", "spr", "str"]);

/**
 * Split a word into sound units, e.g. "fish" → ["f", "i", "sh"].
 * Magic-e words keep the silent e as its own unit; a final consonant + le stays together.
 */
export function segment(word: string): string[] {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  const out: string[] = [];
  let i = 0;
  while (i < w.length) {
    if (
      i === w.length - 2 &&
      w.endsWith("le") &&
      w.length > 3 &&
      !/[aeiou]/.test(w[i - 1] ?? "")
    ) {
      out.push("le");
      break;
    }
    const unit = UNITS.find((u) => !BLENDS.has(u) && w.startsWith(u, i));
    if (unit) {
      out.push(unit);
      i += unit.length;
    } else {
      out.push(w[i]);
      i += 1;
    }
  }
  return out;
}

/** True when the word ends in a silent magic e (vowel, consonant, e). */
export function isMagicE(word: string) {
  const w = word.toLowerCase();
  return w.length >= 4 && /[aeiou][^aeiou]e$/.test(w) && !w.endsWith("le");
}

export const wordCount = new Set(
  allLessons.flatMap((l) => l.words.map((w) => w.toLowerCase())),
).size;
export const sentenceCount = allLessons.reduce(
  (n, l) => n + l.sentences.length,
  0,
);
