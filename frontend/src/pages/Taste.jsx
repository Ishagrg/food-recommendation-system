import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, errorMessage } from '../api.js';
import { useAuth } from '../AuthContext.jsx';
import TasteShape from '../components/TasteShape.jsx';
import TasteSlider from '../components/TasteSlider.jsx';
import { TASTES } from '../tastes.js';

const START_TASTES = { spicy: 0, sweet: 0, salty: 0, sour: 0 };

export default function Taste() {
  const { user, setUser } = useAuth();
  const navigate = useNavigate();
  const [tastes, setTastes] = useState(user.tastes ?? START_TASTES);
  const [vegetarian, setVegetarian] = useState(user.vegetarian);
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const nothingChosen = TASTES.every(({ key }) => tastes[key] === 0);

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const { data } = await api.put('/users/me/tastes', { tastes, vegetarian });
      setUser(data);
      navigate('/dishes');
    } catch (failure) {
      setError(errorMessage(failure));
      setSaving(false);
    }
  }

  return (
    <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
      <h1 className="text-5xl font-bold sm:text-6xl lg:col-span-2 lg:text-7xl">
        What’s your taste?
      </h1>

      <TasteShape tastes={tastes} showNames className="mx-auto w-full max-w-80 lg:max-w-xl" />

      <form onSubmit={handleSubmit} className="space-y-6">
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
        {error && <p role="alert" className="border-l-4 border-ink pl-3 font-medium">{error}</p>}
        <button type="submit" disabled={nothingChosen || saving} className="button w-full">
          {nothingChosen ? 'Turn up at least one taste' : 'See my dishes'}
        </button>
      </form>
    </div>
  );
}
