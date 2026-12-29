import { useState } from 'react';
import TextField from './TextField.jsx';

const CITY = import.meta.env.VITE_CITY;

const LOCATION_ERRORS = {
  1: 'Location is blocked in your browser. Type an area instead.',
  2: 'Your device can’t find its location. Type an area instead.',
  3: 'Finding your location took too long. Try again or type an area.',
};

export default function LocationForm({ dish, onChoose, error, setError }) {
  const [locating, setLocating] = useState(false);

  function shareLocation() {
    setError('');
    if (!navigator.geolocation) return setError(LOCATION_ERRORS[2]);
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => onChoose({ location: { lat: coords.latitude, lng: coords.longitude } }),
      (failure) => {
        setLocating(false);
        setError(LOCATION_ERRORS[failure.code]);
      },
      { timeout: 10_000 },
    );
  }

  function searchArea(event) {
    event.preventDefault();
    const area = new FormData(event.target).get('area').trim();
    onChoose({ area: `${area}, ${CITY}` }, area);
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-5xl font-bold sm:text-6xl">Where are you?</h1>
      <p className="mt-4 text-lg text-muted">We look for {dish.name} within 5 km.</p>

      <button type="button" onClick={shareLocation} disabled={locating} className="button mt-10 w-full">
        {locating ? 'Finding you…' : 'Use my location'}
      </button>

      {error && <p role="alert" className="mt-5 border-l-4 border-ink pl-3 font-medium">{error}</p>}

      <form onSubmit={searchArea} className="mt-10 space-y-4">
        <TextField label="Or type an area" hint={`in ${CITY}`} name="area" minLength="2" maxLength="60" />
        <button type="submit" className="button button-light w-full">Search this area</button>
      </form>
    </div>
  );
}
