/**
 * Counts the typos between what someone typed and a word. A typo is a letter that is extra, missing
 * or wrong, or two neighbouring letters swapped. Only the start of the word has to fit, so a
 * half-typed word can match too.
 */
export function countTypos(typed: string, word: string) {
  // cost[i][j] is the fewest typos between the first i letters typed and the first j of the word.
  const cost: number[][] = [];

  for (let i = 0; i <= typed.length; i++) {
    cost[i] = [];
    for (let j = 0; j <= word.length; j++) {
      // Compared with nothing at all, every letter is a typo.
      if (i === 0 || j === 0) {
        cost[i][j] = i + j;
        continue;
      }

      const same = typed[i - 1] === word[j - 1];
      cost[i][j] = Math.min(
        cost[i - 1][j] + 1, // an extra letter was typed
        cost[i][j - 1] + 1, // a letter is missing
        cost[i - 1][j - 1] + (same ? 0 : 1), // the letters match, or one is wrong
      );

      const swapped = i > 1 && j > 1 && typed[i - 1] === word[j - 2] && typed[i - 2] === word[j - 1];
      if (swapped) cost[i][j] = Math.min(cost[i][j], cost[i - 2][j - 2] + 1);
    }
  }

  // The last row has used everything typed. Its smallest number is the best place to stop in the word.
  return Math.min(...cost[typed.length]);
}

/** Longer words have room for more typos. In very short ones, nearly everything would match. */
export function allowedTypos(length: number) {
  if (length < 4) return 0;
  return length < 8 ? 1 : 2;
}
