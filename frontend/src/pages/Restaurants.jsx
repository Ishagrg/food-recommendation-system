import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, errorMessage } from '../api.js';
import { useLoad } from '../useLoad.js';
import { useIsDesktop } from '../useIsDesktop.js';
import GoogleMapsLabel from '../components/GoogleMapsLabel.jsx';
import Loading from '../components/Loading.jsx';
import LocationForm from '../components/LocationForm.jsx';
import Message from '../components/Message.jsx';
import RestaurantCard from '../components/RestaurantCard.jsx';
import RestaurantMap from '../components/RestaurantMap.jsx';

// "search" is the last search. App.jsx keeps it, so going back from a
// restaurant shows the same list without asking (and paying) Google again.
export default function Restaurants({ search, setSearch }) {
  const { id } = useParams();
  const { data: dish, error: dishError, loading: dishLoading } = useLoad(`/dishes/${id}`);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState('');

  // place is { location } or { area }. areaName is what the user typed.
  async function findRestaurants(place, areaName) {
    setError('');
    setSearching(true);
    try {
      const { data } = await api.post('/restaurants/search', { dishId: id, ...place });
      setSearch({ dishId: id, areaName, ...data });
    } catch (failure) {
      setError(errorMessage(failure));
    }
    setSearching(false);
  }

  if (dishLoading) return <Loading />;
  if (dishError) return <Message title="Dish not found" text={dishError} />;
  if (searching) return <Loading text="Looking for restaurants" />;

  if (search?.dishId !== id) {
    return <LocationForm dish={dish} onChoose={findRestaurants} error={error} setError={setError} />;
  }

  const changeLocation = () => setSearch(null);

  if (search.restaurants.length === 0) {
    return (
      <Message title="Nothing nearby" text={`We found no restaurants for ${dish.name} within 5 km.`}>
        <button type="button" className="button" onClick={changeLocation}>Try another area</button>
      </Message>
    );
  }

  return <Results dish={dish} search={search} onChangeLocation={changeLocation} />;
}

function Results({ dish, search, onChangeLocation }) {
  const isDesktop = useIsDesktop();
  const [view, setView] = useState('list'); // only used on small screens

  const showList = isDesktop || view === 'list';
  const showMap = isDesktop || view === 'map';

  return (
    <>
      <Link to={`/dishes/${dish._id}`} className="text-link inline-flex min-h-12 items-center">
        Back to {dish.name}
      </Link>
      <h1 className="text-5xl font-bold sm:text-6xl">
        {dish.name} near {search.areaName || 'you'}
      </h1>
      <div className="mt-4 mb-6 flex flex-wrap items-center justify-between gap-x-8 gap-y-2">
        <button type="button" onClick={onChangeLocation} className="text-link min-h-12 cursor-pointer">
          Change location
        </button>
        {!isDesktop && (
          <div className="flex rounded-full bg-line p-1">
            {['list', 'map'].map((name) => (
              <button
                key={name}
                type="button"
                aria-pressed={view === name}
                onClick={() => setView(name)}
                className={`min-h-11 cursor-pointer rounded-full px-6 font-semibold capitalize ${view === name ? 'bg-ink text-white' : ''}`}
              >
                {name}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1.4fr_1fr]">
        {showList && (
          <section aria-label="Restaurants">
            <GoogleMapsLabel />
            <ul className="mt-3 grid gap-6 sm:grid-cols-2">
              {search.restaurants.map((restaurant) => (
                <li key={restaurant.placeId}>
                  <RestaurantCard restaurant={restaurant} mayServe />
                </li>
              ))}
            </ul>
          </section>
        )}
        {showMap && (
          <section aria-label="Map" className="h-[70vh] overflow-hidden rounded-3xl bg-card lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
            <RestaurantMap restaurants={search.restaurants} center={search.center} />
          </section>
        )}
      </div>
    </>
  );
}
