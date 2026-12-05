import "server-only";

/**
 * ============================================================
 *  SERVER-ONLY SECRETS OF THE STORY
 * ============================================================
 * Never imported by client code. The correct Santa and the reveal wording are only
 * sent to the browser once Alvina has guessed correctly (or used all her guesses).
 */
export const SANTA_ID = "nishant";

/** Birthday month, 1-12. December = 12. The calendar date does not matter. */
export const BIRTHDAY_MONTH = 12;

export const reveal = {
  name: "Nishant",
  headline: "Hi, Alvina.",
  lines: ["Yes, it’s me.", "Your occasional chai thief…", "…and your Secret Santa."],
  /** Smaller afterthoughts shown under the reveal. */
  aside: ["The website should have been your first clue.", "Some people wrap presents. Apparently, I build them."],
  closing: [
    "Happy birthday month and Merry Christmas, Alvina.",
    "Here’s to more chai, more laughs, and more little moments together.",
    "From Nishant, your no-longer-secret Santa.",
  ],
};

export type RevealPayload = typeof reveal;
