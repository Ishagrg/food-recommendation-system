import { TASTES, describeTastes } from '../tastes.js';
import { tasteOutline, tastePart, tipDistance } from './tasteShapePath.js';
import { useAnimatedTastes } from './useAnimatedTastes.js';

// Draws taste scores as a soft four-point shape.
// - compareWith: a second set of scores, drawn on top as a dotted outline
// - showNames: writes each taste name next to its point
// - label: the text for screen readers. Use "" when the shape is only decoration
// - nameSize: use a bigger number when the shape itself is small, so the names stay readable
export default function TasteShape({
  tastes,
  compareWith,
  showNames,
  nameSize = 11,
  label,
  className = '',
}) {
  const shown = useAnimatedTastes(tastes);
  const shownOutline = useAnimatedTastes(compareWith ?? tastes);

  // The names need extra room around the shape.
  const halfWidth = showNames ? 100 + nameSize * 3 : 100;
  const halfHeight = showNames ? 102 + nameSize : 100;

  return (
    <svg
      viewBox={`${-halfWidth} ${-halfHeight} ${halfWidth * 2} ${halfHeight * 2}`}
      className={className}
      role="img"
      aria-hidden={label === ''}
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
      {showNames && <TasteNames tastes={shown} size={nameSize} />}
    </svg>
  );
}

function TasteNames({ tastes, size }) {
  const top = tipDistance(tastes.spicy) + 8;
  const right = tipDistance(tastes.sweet) + 7;
  const bottom = tipDistance(tastes.salty) + 4 + size;
  const left = tipDistance(tastes.sour) + 7;

  return (
    <g fontSize={size} fontWeight="600" fill="var(--color-ink)">
      <text y={-top} textAnchor="middle">Spicy</text>
      <text x={right} y={size / 3}>Sweet</text>
      <text y={bottom} textAnchor="middle">Salty</text>
      <text x={-left} y={size / 3} textAnchor="end">Sour</text>
    </g>
  );
}
