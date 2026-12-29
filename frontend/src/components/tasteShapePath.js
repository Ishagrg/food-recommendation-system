import { TASTES, MAX_TASTE } from '../tastes.js';

// The shape is drawn around the centre point 0,0.
const BODY = 24; // size of the round middle
const SHORTEST = 34; // centre to tip for a score of 0
const LONGEST = 94; // centre to tip for a score of 5
const NARROWNESS = 4; // higher = thinner points

const toRadians = (degrees) => (degrees * Math.PI) / 180;

export function tipDistance(score) {
  return SHORTEST + (score / MAX_TASTE) * (LONGEST - SHORTEST);
}

// How far the edge is from the centre at one angle.
// Angles go clockwise from the top: spicy 0, sweet 90, salty 180, sour 270.
// Each taste pushes the edge out most at its own angle, and less further away.
function edgeDistance(tastes, angle) {
  return TASTES.reduce((distance, { key }, i) => {
    const closeness = Math.max(0, Math.cos(toRadians(angle - i * 90)));
    return distance + (tipDistance(tastes[key]) - BODY) * closeness ** NARROWNESS;
  }, BODY);
}

function edgePoints(tastes, fromAngle, toAngle) {
  const points = [];
  for (let angle = fromAngle; angle <= toAngle; angle += 3) {
    const distance = edgeDistance(tastes, angle);
    const x = Math.sin(toRadians(angle)) * distance;
    const y = -Math.cos(toRadians(angle)) * distance;
    points.push(`${x.toFixed(2)} ${y.toFixed(2)}`);
  }
  return points.join(' L ');
}

// One coloured part per taste. Each part covers a quarter of the circle.
export function tastePart(tastes, i) {
  return `M 0 0 L ${edgePoints(tastes, i * 90 - 45, i * 90 + 45)} Z`;
}

// The edge of the whole shape.
export function tasteOutline(tastes) {
  return `M ${edgePoints(tastes, 0, 357)} Z`;
}
