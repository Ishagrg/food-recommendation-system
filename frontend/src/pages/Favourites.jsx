import { useState } from 'react';
import { Link } from 'react-router-dom';
import { api, errorMessage } from '../api.js';
import { useLoad } from '../useLoad.js';
import GoogleMapsLabel from '../components/GoogleMapsLabel.jsx';
import Loading from '../components/Loading.jsx';
import Message from '../components/Message.jsx';
import RestaurantCard from '../components/RestaurantCard.jsx';

export default function Favourites() {
  const { data, error, loading } = useLoad('/favourites');
  const [removed, setRemoved] = useState([]); // place IDs removed since the page opened
  const [removeError, setRemoveError] = useState('');

  if (loading) return <Loading text="Opening your favourites" />;
  if (error) return <Message title="We can’t load your favourites" text={error} />;

  const restaurants = data.filter(({ placeId }) => !removed.includes(placeId));

  if (restaurants.length === 0) {
    return (
      <Message title="No favourites yet" text="Open a restaurant and save it. It will show up here.">
        <Link to="/dishes" className="button">Find a dish</Link>
      </Message>
    );
  }

  async function remove(placeId) {
    setRemoveError('');
    try {
      await api.delete(`/favourites/${placeId}`);
      setRemoved((current) => [...current, placeId]);
    } catch (failure) {
      setRemoveError(errorMessage(failure));
    }
  }

  return (
    <>
      <h1 className="mb-6 text-5xl font-bold sm:text-6xl lg:text-7xl">Favourites</h1>
      {removeError && <p role="alert" className="mb-4 border-l-4 border-ink pl-3 font-medium">{removeError}</p>}
      <GoogleMapsLabel />
      <ul className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {restaurants.map((restaurant) => (
          <li key={restaurant.placeId}>
            <RestaurantCard restaurant={restaurant} />
            <button
              type="button"
              onClick={() => remove(restaurant.placeId)}
              aria-label={`Remove ${restaurant.name}`}
              className="text-link mt-1 min-h-12 cursor-pointer px-5"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </>
  );
}
