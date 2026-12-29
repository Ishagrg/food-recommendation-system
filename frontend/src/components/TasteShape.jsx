import { TASTES, describeTastes } from '../tastes.js';
import { tasteOutline, tastePart, tipDistance } from './tasteShapePath.js';
import { useAnimatedTastes } from './useAnimatedTastes.js';

// Draws taste scores as a soft four-point shape.
// - compareWith: a second set of scores, drawn on top as a dotted outline
// - showNames: writes each taste name next to its point
export default function TasteShape({ tastes, compareWith, showNames, label, className = '' }) {
  const shown = useAnimatedTastes(tastes);
  const shownOutline = useAnimatedTastes(compareWith ?? tastes);

  return (
    <svg
      viewBox={showNames ? '-130 -114 260 228' : '-100 -100 200 200'}
      className={className}
      role="img"
      aria-label={label ?? `Taste: ${describeTastes(tastes)}`}
    >
      {TASTES.map(({ key, color }, i) => (
        <path key={key} d={tastePart(shown, i)} fill={color} />
      ))}
      {compareWith && (
        <path
          d={tasteOutline(shownOutline)}
          fill="none"
          stroke="var(--color-ink)"
          strokeWidth="3"
          strokeDasharray="0.1 7"
          strokeLinecap="round"
        />
      )}
      {showNames && <TasteNames tastes={shown} />}
    </svg>
  );
}

function TasteNames({ tastes }) {
  const top = tipDistance(tastes.spicy) + 8;
  const right = tipDistance(tastes.sweet) + 7;
  const bottom = tipDistance(tastes.salty) + 15;
  const left = tipDistance(tastes.sour) + 7;

  return (
    <g fontSize="11" fontWeight="600" fill="var(--color-ink)">
      <text y={-top} textAnchor="middle">Spicy</text>
      <text x={right} y="4">Sweet</text>
      <text y={bottom} textAnchor="middle">Salty</text>
      <text x={-left} y="4" textAnchor="end">Sour</text>
    </g>
  );
}
