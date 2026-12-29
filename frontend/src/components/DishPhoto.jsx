import { useState } from 'react';
import TasteShape from './TasteShape.jsx';

// Every dish photo has the same 4:3 ratio. Without a photo, the taste shape fills the space.
export default function DishPhoto({ dish }) {
  const [failed, setFailed] = useState(false);

  if (!dish.image || failed) {
    return (
      <div className="flex aspect-4/3 items-center justify-center bg-card">
        <TasteShape tastes={dish.tastes} className="h-4/5" />
      </div>
    );
  }

  return (
    <img
      src={dish.image}
      alt={dish.name}
      loading="lazy"
      onError={() => setFailed(true)}
      className="aspect-4/3 w-full object-cover"
    />
  );
}
