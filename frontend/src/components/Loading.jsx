import { useEffect, useState } from 'react';
import TasteShape from './TasteShape.jsx';

const STEPS = [
  { spicy: 5, sweet: 1, salty: 2, sour: 1 },
  { spicy: 1, sweet: 5, salty: 1, sour: 2 },
  { spicy: 2, sweet: 1, salty: 5, sour: 1 },
  { spicy: 1, sweet: 2, salty: 1, sour: 5 },
];

// The taste shape stretches towards each taste in turn while we wait.
export default function Loading({ text = 'Loading' }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = setInterval(() => setStep((current) => (current + 1) % STEPS.length), 450);
    return () => clearInterval(timer);
  }, []);

  return (
    <div role="status" className="flex flex-col items-center gap-4 py-24">
      <TasteShape tastes={STEPS[step]} label="" className="size-28" />
      <p className="text-muted">{text}…</p>
    </div>
  );
}
