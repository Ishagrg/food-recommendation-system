import { useState } from 'react';
import TasteShape from '../components/TasteShape.jsx';
import TasteSlider from '../components/TasteSlider.jsx';
import DishCard from '../components/DishCard.jsx';
import { TASTES } from '../tastes.js';

// Sample data for the design check. Replaced by real data in step 4.
const SAMPLE_DISH = {
  _id: 'sample',
  name: 'Tom yum',
  cuisine: 'Thai',
  tastes: { spicy: 4, sweet: 1, salty: 3, sour: 5 },
};

export default function Taste() {
  const [tastes, setTastes] = useState({ spicy: 3, sweet: 1, salty: 3, sour: 2 });
  const [vegetarian, setVegetarian] = useState(false);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      <h1 className="text-5xl font-bold sm:text-6xl lg:col-span-2 lg:text-7xl">
        What’s your taste?
      </h1>

      <TasteShape tastes={tastes} showNames className="mx-auto w-full max-w-80 lg:max-w-xl" />

      <form className="space-y-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-4 lg:grid-cols-1">
          {TASTES.map((taste) => (
            <TasteSlider
              key={taste.key}
              taste={taste}
              value={tastes[taste.key]}
              onChange={(value) => setTastes({ ...tastes, [taste.key]: value })}
            />
          ))}
        </div>
        <label className="flex min-h-12 cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={vegetarian}
            onChange={(event) => setVegetarian(event.target.checked)}
            className="size-6 accent-ink"
          />
          Only vegetarian dishes
        </label>
        <button type="submit" className="button w-full">
          See my dishes
        </button>
      </form>

      <div className="max-w-sm">
        <DishCard dish={SAMPLE_DISH} />
      </div>
    </div>
  );
}
