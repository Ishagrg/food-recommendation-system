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

// ---------------------------------------------------------------
// Part 2: restaurants
// ---------------------------------------------------------------

// How much each part counts. Together they make 1 (100%).
const WEIGHTS = { googleOrder: 0.5, rating: 0.3, distance: 0.2 };

const EARTH_RADIUS_KM = 6371;
const toRadians = (degrees) => (degrees * Math.PI) / 180;

// Straight-line distance between two points on Earth (the haversine formula).
// The real way by road is longer.
export function distanceInKm(from, to) {
  const latDifference = toRadians(to.lat - from.lat);
  const lngDifference = toRadians(to.lng - from.lng);

  const a =
    Math.sin(latDifference / 2) ** 2 +
    Math.cos(toRadians(from.lat)) * Math.cos(toRadians(to.lat)) * Math.sin(lngDifference / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(a));
}

// Turns the three parts into one score from 0 (worst) to 1 (best).
//   position:   0 for Google's first result, 1 for the second, and so on
//   total:      how many results Google returned
//   maxDistance: at this distance or further, the distance part is 0
export function restaurantScore({ position, total, rating, distanceKm, maxDistanceKm }) {
  // First result = 1, then down in equal steps.
  const orderPart = (total - position) / total;
  // Google ratings go up to 5. A place without a rating gets 0 here.
  const ratingPart = (rating ?? 0) / 5;
  // Right here = 1, at the maximum distance = 0.
  const distancePart = Math.max(0, 1 - distanceKm / maxDistanceKm);

  return (
    WEIGHTS.googleOrder * orderPart +
    WEIGHTS.rating * ratingPart +
    WEIGHTS.distance * distancePart
  );
}

// Takes restaurants in Google's order and returns them with the best score first.
export function rankRestaurants(restaurants, maxDistanceKm) {
  return restaurants
    .map((restaurant, position) => ({
      restaurant,
      score: restaurantScore({
        position,
        total: restaurants.length,
        rating: restaurant.rating,
        distanceKm: restaurant.distanceKm,
        maxDistanceKm,
      }),
    }))
    .sort((a, b) => b.score - a.score)
    .map(({ restaurant }) => restaurant);
}
