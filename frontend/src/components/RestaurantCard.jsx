import { Link } from 'react-router-dom';
import RestaurantPhoto from './RestaurantPhoto.jsx';
import Rating from './Rating.jsx';

function formatDistance(km) {
  return km < 1 ? `${Math.round(km * 100) * 10} m` : `${km.toFixed(1)} km`;
}

export default function RestaurantCard({ restaurant, mayServe }) {
  return (
    <article className="relative overflow-hidden rounded-3xl bg-card">
      <RestaurantPhoto photo={restaurant.photo} name={restaurant.name} />
      <div className="p-5">
        <h2 className="text-2xl font-semibold">
          {/* "after:inset-0" makes the whole card clickable */}
          <Link to={`/restaurants/${restaurant.placeId}`} className="after:absolute after:inset-0 hover:underline">
            {restaurant.name}
          </Link>
        </h2>
        <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          <Rating rating={restaurant.rating} count={restaurant.ratingCount} />
          {restaurant.distanceKm !== undefined && <span>{formatDistance(restaurant.distanceKm)}</span>}
        </p>
        {mayServe && <p className="mt-1 text-muted">May serve this dish</p>}
        <Providers attributions={restaurant.attributions} />
      </div>
    </article>
  );
}

// Some places come from another data provider that Google asks us to name.
export function Providers({ attributions }) {
  return attributions.map(({ provider, providerUri }) => (
    <p key={provider} className="relative z-10 mt-1 text-sm text-muted">
      Source: <a href={providerUri} className="underline">{provider}</a>
    </p>
  ));
}
