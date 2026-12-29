import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api, errorMessage } from '../api.js';
import { useLoad } from '../useLoad.js';
import GoogleMapsLabel from '../components/GoogleMapsLabel.jsx';
import Loading from '../components/Loading.jsx';
import Message from '../components/Message.jsx';
import Rating from '../components/Rating.jsx';
import RestaurantPhoto from '../components/RestaurantPhoto.jsx';
import Reviews from '../components/Reviews.jsx';
import { Providers } from '../components/RestaurantCard.jsx';

export default function Restaurant() {
  const { placeId } = useParams();
  const navigate = useNavigate();
  const { data: restaurant, error, loading } = useLoad(`/restaurants/${placeId}`);

  if (loading) return <Loading text="Opening the restaurant" />;
  if (error) {
    return (
      <Message title="We can’t open this restaurant" text={error}>
        <button type="button" className="button" onClick={() => navigate(-1)}>Go back</button>
      </Message>
    );
  }

  return (
    <>
      <button type="button" onClick={() => navigate(-1)} className="text-link min-h-12 cursor-pointer">
        Back
      </button>
      <div className="mt-2 grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        <div className="overflow-hidden rounded-3xl bg-card pb-3 lg:self-start">
          <RestaurantPhoto photo={restaurant.photo} name={restaurant.name} />
        </div>

        <div>
          <h1 className="text-5xl font-bold sm:text-6xl">{restaurant.name}</h1>
          <p className="mt-4 text-lg">
            <Rating rating={restaurant.rating} count={restaurant.ratingCount} />
          </p>
          <GoogleMapsLabel />
          <Providers attributions={restaurant.attributions} />

          <div className="mt-8 flex flex-col gap-3">
            <a href={restaurant.googleMapsUrl} target="_blank" rel="noreferrer" className="button">
              Open in Google Maps
            </a>
            <FavouriteButton placeId={placeId} startSaved={restaurant.isFavourite} />
          </div>

          <h2 className="mt-10 text-2xl font-semibold">Address</h2>
          <p className="mt-3">{restaurant.address ?? 'Not given on Google.'}</p>

          <h2 className="mt-8 text-2xl font-semibold">Opening hours</h2>
          {restaurant.openNow !== null && (
            <p className="mt-3 font-semibold">{restaurant.openNow ? 'Open now' : 'Closed now'}</p>
          )}
          {restaurant.openingHours.length > 0 ? (
            <ul className="mt-2 space-y-1">
              {restaurant.openingHours.map((day) => <li key={day}>{day}</li>)}
            </ul>
          ) : (
            <p className="mt-3">Not given on Google.</p>
          )}
        </div>
      </div>

      <Reviews reviews={restaurant.reviews} />
    </>
  );
}

function FavouriteButton({ placeId, startSaved }) {
  const [saved, setSaved] = useState(startSaved);
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');

  async function toggle() {
    setError('');
    setSending(true);
    try {
      if (saved) await api.delete(`/favourites/${placeId}`);
      else await api.put(`/favourites/${placeId}`);
      setSaved(!saved);
    } catch (failure) {
      setError(errorMessage(failure));
    }
    setSending(false);
  }

  return (
    <>
      <button type="button" onClick={toggle} disabled={sending} className="button button-light">
        {saved ? 'Remove from favourites' : 'Save to favourites'}
      </button>
      {error && <p role="alert" className="border-l-4 border-ink pl-3 font-medium">{error}</p>}
    </>
  );
}
