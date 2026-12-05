/**
 * ============================================================
 *  EDITABLE STORY CONFIG  (safe to ship to the browser)
 * ============================================================
 * Everything Alvina reads, plus suspect names/looks and optional gift amounts, lives here.
 *
 * Do NOT put secrets in this file. The identity of the real Santa, the reveal
 * wording and the birthday month answer live in `config/reveal.server.ts`
 * (server-only). Gift links live in environment variables.
 */

export const recipient = "Alvina";

/** Character artwork. Drop your file at public/images/alvina.png. */
export const character = {
  src: "/images/alvina.png",
  /** Natural pixel size of your PNG. Only the ratio matters; it is never stretched. */
  width: 1024,
  height: 1536,
  alt: "Cartoon Alvina with black glasses, long brown hair, a cream cardigan with black trim, light blue jeans and a black shoulder bag",
};

/**
 * The six friends. `id` is what the server checks. The look settings draw each
 * little cartoon: hair colour, hair style ("short" | "long" | "bob" | "bun" | "curly"),
 * skin tone and shirt colour. Tweak freely to look more like everyone.
 */
export const suspects = [
  { id: "nishant", name: "Nishant", hair: "#2a1d1a", style: "short", skin: "#e8b48f", shirt: "#F7B7CF" },
  { id: "sakina", name: "Sakina", hair: "#3b2418", style: "long", skin: "#e9b995", shirt: "#E7D4F2" },
  { id: "harsh", name: "Harsh", hair: "#1f1816", style: "curly", skin: "#dca883", shirt: "#CFE3F7" },
  { id: "om", name: "Om", hair: "#2a1d1a", style: "short", skin: "#e2ad88", shirt: "#DDEFE8" },
  { id: "sia", name: "Sia", hair: "#241713", style: "bun", skin: "#eec3a0", shirt: "#F6DFA6" },
  { id: "vidhi", name: "Vidhi", hair: "#4a2e1d", style: "bob", skin: "#e7b794", shirt: "#F9CDBE" },
] as const;

export const MAX_GUESSES = 3;

/**
 * Optional gift amounts, shown on the cards. Leave "" to omit the label.
 * Example: amazon: "$25"
 */
export const giftAmounts = { amazon: "", sephora: "" };

/**
 * Photos of each friend (optional). Save a transparent PNG per friend at
 * public/images/friends/<id>.png, e.g. nishant.png, sakina.png, harsh.png, om.png, sia.png, vidhi.png.
 * Best: same style as Alvina's (full body, roughly 2:3). Any missing file falls back to the drawn cartoon.
 */
export const friendImage = (id: string) => `/images/friends/${id}.png`;

/** Name on the café sign and in the story. */
export const cafeName = "Desi Adda Café";

export const copy = {
  /* 1. A suspicious delivery */
  scene1: {
    heading: "Alvina, a gift has arrived.",
    text: "Unfortunately, the sender has decided to be unnecessarily mysterious.",
    button: "Investigate my present",
    pipTap: "I know things. I have also signed paperwork.",
    pipHint: "Tap me. Or the envelope. I won’t tell.",
  },
  /* 2. The café: universe announcement + chai */
  scene2: {
    lines: [
      "Once upon a time, the universe decided the year needed one more reason to celebrate.",
      "So it sent Alvina.",
      "One cozy evening, seven friends went out for chai at Desi Adda Café.",
      "Everyone had a cup.",
      "But Alvina’s had a very loyal fan…",
    ],
    button: "That’s my chai!",
    hint: "Psst. Tap the star, and the golden cup.",
  },
  /* 3. Just one tiny sip (this is the CLUE) */
  scene3: {
    hint: "Tap your cup.",
    steps: ["Just one sip?", "Okay… that was a generous sip."],
    noteLines: ["Usually, I take a little chai.", "Today, I brought a little surprise."],
    signature: "Your Secret Santa",
    clue: "Clue found: someone has said “just one sip” before.",
    button: "This sounds suspiciously familiar",
  },
  /* 4. The committee reviews the evidence */
  scene4: {
    heading: "The Alvina Appreciation Committee has reviewed your case.",
    /** Replace these notes with real traits and inside jokes whenever you like. */
    charms: [
      { id: "heart", label: "Heart", note: "You deserve thoughtful little things." },
      { id: "star", label: "Star", note: "Your presence is worth celebrating." },
      { id: "crown", label: "Crown", note: "Officially gift-worthy. The paperwork was extensive." },
    ],
    pip: "I filed this under ‘obvious.’",
    prompt: "Tap the charms to read the findings.",
    button: "Continue the investigation",
  },
  /* 5. Who's your Secret Santa? */
  scene5: {
    heading: "Six suspects. One suspiciously thoughtful person.",
    prompt: "Who is your Secret Santa?",
    clue: "Clue: “You’ve probably heard ‘just one sip’ from them before.”",
    guessesLeft: (n: number) => `${n} ${n === 1 ? "guess" : "guesses"} left. Wrong answers cost nothing.`,
    innocent: "Innocent",
    wrong: [
      { message: "A sweet guess! Their lawyer is a penguin.", hint: "Your Santa took ‘make it personal’ a little too literally." },
      { message: "Still innocent. Your chai buddy is still hiding.", hint: "Some people wrap presents. This person added a loading screen." },
      { message: "Three sweet guesses! Your chai buddy has decided to come out.", hint: "" },
    ],
    button: "Okay, what’s my surprise?",
  },
  /* 6. A little something just for her */
  scene6: {
    hint: "Tap the envelope.",
    lines: [
      "For our chai outings at Desi Adda Café, shared laughs, and all the little memories in between.",
      "Wishing you a lovely birthday month and a Christmas with a little extra sparkle.",
      "Here’s a little something that’s entirely yours. I promise I won’t ask for a sip of this one.",
    ],
    pip: "The sentimental department insisted on including this.",
    button: "Open my little surprise",
  },
  /* 7. December deserves extra celebration */
  scene7: {
    heading: "Wait… which month gave us Alvina?",
    wrongMonth: "Lovely month. Try the one sharing a calendar page with Christmas.",
    found: ["December baby detected.", "A December birthday? Then one little surprise simply won’t do."],
    stamp: "DOUBLE CELEBRATION APPROVED",
    after: "Santa approved one. The birthday department overruled him.",
    presents: ["One for Christmas.", "One for your birthday month."],
    both: "Both, just for you.",
    button: "Unwrap my surprise",
  },
  /* 8. Gifts bloom out of the chai cups */
  scene8: {
    cupsHeading: "Two little cups. Two little surprises.",
    tapCups: "Tap a cup to open it.",
    unwrap: "Unwrap both",
    finalHeading: "A little shopping. A little sparkle. Both, because it’s you.",
    openAmazon: "Open my Amazon gift",
    openSephora: "Open my Sephora gift",
    blurbs: { amazon: "For your extremely necessary little purchases.", sephora: "A contribution to the glow." },
    previewBadge: "Preview card",
    previewNote: "Preview mode: real gift links aren’t configured yet, so the redemption buttons are switched off.",
    inviteNote: "Your real gift links unlock when you open this page from the QR code on your card. Scan it again to claim them.",
    retailerNote: "Redemption happens on the retailer’s own site.",
    closingFallback: "Happy birthday month and Merry Christmas, Alvina.",
    ps: "P.S. Can I still have one sip?",
    needMonth: "The birthday bonus needs your month first.",
    goPickMonth: "Go pick my birthday month",
    replay: "Replay my little story",
    errorRetry: "Something hiccuped. Please try again.",
  },
  locked: {
    heading: "This surprise has a private link.",
    text: "Scan the printed card again, or open the link you were given, to unwrap it.",
  },
};

export const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
