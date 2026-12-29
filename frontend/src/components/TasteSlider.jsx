import { MAX_TASTE } from '../tastes.js';

export default function TasteSlider({ taste, value, onChange }) {
  const filled = `${(value / MAX_TASTE) * 100}%`;

  return (
    <label className="block">
      <span className="flex items-baseline justify-between">
        <span className="font-heading text-xl font-semibold">{taste.name}</span>
        <span className="tabular-nums text-muted">
          {value} of {MAX_TASTE}
        </span>
      </span>
      <input
        type="range"
        min="0"
        max={MAX_TASTE}
        step="1"
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="taste-slider"
        style={{ '--taste': taste.color, '--filled': filled }}
      />
    </label>
  );
}
