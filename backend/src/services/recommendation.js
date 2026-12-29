// All ranking maths lives in this file.
//
// Part 1 ranks dishes by how well they match the user's tastes.
// Part 2 ranks restaurants by Google's order, rating and distance.
//
// Nothing here talks to the database or to Google, so every function
// can be tested with plain numbers.

const TASTES = ['spicy', 'sweet', 'salty', 'sour'];

// ---------------------------------------------------------------
// Part 1: dishes
// ---------------------------------------------------------------

// Cosine similarity compares the direction of two lists of numbers.
//
//                 a1*b1 + a2*b2 + a3*b3 + a4*b4
//   similarity = -------------------------------
//                     length(a) * length(b)
//
// 1 means the same balance of tastes, 0 means nothing in common.
// It looks at the balance and not at the strength: spicy 1 and spicy 5
// (with everything else 0) give a similarity of 1.
export function cosineSimilarity(tastesA, tastesB) {
  let dotProduct = 0;
  let sumOfSquaresA = 0;
  let sumOfSquaresB = 0;

  for (const taste of TASTES) {
    dotProduct += tastesA[taste] * tastesB[taste];
    sumOfSquaresA += tastesA[taste] ** 2;
    sumOfSquaresB += tastesB[taste] ** 2;
  }

  // With only zeros there is no direction to compare, so we call it no match.
  if (sumOfSquaresA === 0 || sumOfSquaresB === 0) return 0;

  return dotProduct / (Math.sqrt(sumOfSquaresA) * Math.sqrt(sumOfSquaresB));
}

// The total difference in strength. Used only when two dishes have the same similarity.
// Example: spicy 1 against spicy 5 is a difference of 4.
export function strengthDifference(tastesA, tastesB) {
  return TASTES.reduce((sum, taste) => sum + Math.abs(tastesA[taste] - tastesB[taste]), 0);
}

// Returns the dishes with the best match first.
export function rankDishes(userTastes, dishes) {
  return dishes
    .map((dish) => ({
      dish,
      // Rounded, so tiny calculation errors do not hide a tie.
      similarity: Number(cosineSimilarity(userTastes, dish.tastes).toFixed(6)),
      difference: strengthDifference(userTastes, dish.tastes),
    }))
    .sort((a, b) => b.similarity - a.similarity || a.difference - b.difference)
    .map(({ dish }) => dish);
}
