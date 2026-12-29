// Run with: npm test
// The expected numbers are worked out by hand in the comments.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  cosineSimilarity,
  distanceInKm,
  rankDishes,
  rankRestaurants,
  restaurantScore,
  strengthDifference,
} from '../src/services/recommendation.js';

const tastes = (spicy, sweet, salty, sour) => ({ spicy, sweet, salty, sour });
const dish = (name, ...scores) => ({ name, tastes: tastes(...scores) });
const names = (list) => list.map(({ name }) => name);

// Decimal numbers can differ in the last digits, so we compare them with a small margin.
function assertClose(actual, expected, margin = 1e-9) {
  assert.ok(Math.abs(actual - expected) <= margin, `expected ${expected}, got ${actual}`);
}

// --- Dishes ---

test('cosine similarity is 1 for the same tastes', () => {
  assertClose(cosineSimilarity(tastes(4, 1, 3, 2), tastes(4, 1, 3, 2)), 1);
});

test('cosine similarity is 0 when no taste is shared', () => {
  assertClose(cosineSimilarity(tastes(5, 0, 0, 0), tastes(0, 5, 0, 0)), 0);
});

test('cosine similarity matches a result worked out by hand', () => {
  // (3*4 + 4*3) / (5 * 5) = 24 / 25 = 0.96
  assertClose(cosineSimilarity(tastes(3, 0, 4, 0), tastes(4, 0, 3, 0)), 0.96);
});

test('cosine similarity compares the balance, not the strength', () => {
  assertClose(cosineSimilarity(tastes(1, 0, 1, 0), tastes(5, 0, 5, 0)), 1);
});

test('cosine similarity is 0, not an error, when all tastes are 0', () => {
  assert.equal(cosineSimilarity(tastes(0, 0, 0, 0), tastes(3, 1, 2, 0)), 0);
});

test('strength difference adds up the gaps', () => {
  // 2 + 1 + 0 + 3 = 6
  assert.equal(strengthDifference(tastes(5, 0, 2, 3), tastes(3, 1, 2, 0)), 6);
});

test('dishes are sorted with the best match first', () => {
  const dishes = [dish('Cake', 0, 5, 0, 0), dish('Curry', 5, 0, 3, 0), dish('Fries', 0, 0, 5, 0)];
  assert.deepEqual(names(rankDishes(tastes(4, 0, 3, 0), dishes)), ['Curry', 'Fries', 'Cake']);
});

test('with the same balance, the dish with the closer strength wins', () => {
  const dishes = [dish('Very hot', 5, 0, 5, 0), dish('Mild', 1, 0, 1, 0), dish('Medium', 3, 0, 3, 0)];
  assert.deepEqual(names(rankDishes(tastes(1, 0, 1, 0), dishes)), ['Mild', 'Medium', 'Very hot']);
});

// --- Restaurants ---

test('distance is 0 for the same point', () => {
  const point = { lat: 27.7172, lng: 85.324 };
  assert.equal(distanceInKm(point, point), 0);
});

test('one degree of latitude is about 111.2 km', () => {
  // 2 * pi * 6371 / 360 = 111.19
  assertClose(distanceInKm({ lat: 0, lng: 0 }, { lat: 1, lng: 0 }), 111.19, 0.01);
});

test('one degree of longitude is half as long at 60 degrees north', () => {
  // cos(60 degrees) = 0.5, so 111.19 / 2 = 55.6
  assertClose(distanceInKm({ lat: 60, lng: 0 }, { lat: 60, lng: 1 }), 55.6, 0.01);
});

test('a perfect restaurant scores 1', () => {
  assertClose(
    restaurantScore({ position: 0, total: 10, rating: 5, distanceKm: 0, maxDistanceKm: 5 }),
    1,
  );
});

test('the score uses 50% order, 30% rating and 20% distance', () => {
  // order (10-5)/10 = 0.5, rating 4/5 = 0.8, distance 1 - 2.5/5 = 0.5
  // 0.5*0.5 + 0.3*0.8 + 0.2*0.5 = 0.25 + 0.24 + 0.10 = 0.59
  assertClose(
    restaurantScore({ position: 5, total: 10, rating: 4, distanceKm: 2.5, maxDistanceKm: 5 }),
    0.59,
  );
});

test('a missing rating counts as 0', () => {
  // 0.5*1 + 0.3*0 + 0.2*1 = 0.7
  assertClose(
    restaurantScore({ position: 0, total: 1, rating: null, distanceKm: 0, maxDistanceKm: 5 }),
    0.7,
  );
});

test('a restaurant beyond the maximum distance gets no distance points, but no minus either', () => {
  // 0.5*1 + 0.3*1 + 0.2*0 = 0.8
  assertClose(
    restaurantScore({ position: 0, total: 1, rating: 5, distanceKm: 9, maxDistanceKm: 5 }),
    0.8,
  );
});

test('a better rated and closer restaurant can overtake Google’s first result', () => {
  // Far:   0.5*1   + 0.3*0.6 + 0.2*0   = 0.68
  // Close: 0.5*0.5 + 0.3*1   + 0.2*1   = 0.75
  const restaurants = [
    { name: 'Far', rating: 3, distanceKm: 5 },
    { name: 'Close', rating: 5, distanceKm: 0 },
  ];
  assert.deepEqual(names(rankRestaurants(restaurants, 5)), ['Close', 'Far']);
});

test('Google’s order stays when rating and distance are equal', () => {
  const restaurants = ['A', 'B', 'C'].map((name) => ({ name, rating: 4, distanceKm: 1 }));
  assert.deepEqual(names(rankRestaurants(restaurants, 5)), ['A', 'B', 'C']);
});

test('no restaurants gives an empty list', () => {
  assert.deepEqual(rankRestaurants([], 5), []);
});
