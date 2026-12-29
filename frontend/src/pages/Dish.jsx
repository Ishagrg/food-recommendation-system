import { Link, useParams } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { useLoad } from '../useLoad.js';
import DishPhoto from '../components/DishPhoto.jsx';
import Loading from '../components/Loading.jsx';
import Message from '../components/Message.jsx';
import TasteShape from '../components/TasteShape.jsx';
import { describeTastes } from '../tastes.js';

export default function Dish() {
  const { id } = useParams();
  const { user } = useAuth();
  const { data: dish, error, loading } = useLoad(`/dishes/${id}`);

  if (loading) return <Loading text="Opening the dish" />;
  if (error) {
    return (
      <Message title="Dish not found" text={error}>
        <Link to="/dishes" className="button">Back to dishes</Link>
      </Message>
    );
  }

  return (
    <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
      <div>
        <div className="overflow-hidden rounded-3xl">
          <DishPhoto dish={dish} />
        </div>
        {dish.imageCredit && <PhotoCredit credit={dish.imageCredit} />}
      </div>

      <div>
        <h1 className="text-5xl font-bold sm:text-6xl">{dish.name}</h1>
        <p className="mt-3 text-lg text-muted">{dish.cuisine}</p>

        <Link to={`/dishes/${id}/restaurants`} className="button mt-8 w-full">
          Find restaurants
        </Link>

        <TasteShape
          tastes={dish.tastes}
          compareWith={user.tastes ?? undefined}
          showNames
          label={
            `${dish.name}: ${describeTastes(dish.tastes)}.` +
            (user.tastes ? ` Your taste: ${describeTastes(user.tastes)}.` : '')
          }
          className="mx-auto mt-8 w-full max-w-80"
        />
        {user.tastes && (
          <p className="text-center text-muted">Colour is the dish. The dotted line is you.</p>
        )}

        <h2 className="mt-10 text-2xl font-semibold">Typical ingredients</h2>
        <p className="mt-3 text-lg">{dish.ingredients.join(', ')}</p>
        <p className="mt-2 text-muted">Restaurants may use others. Ask if you have an allergy.</p>
      </div>
    </div>
  );
}

function PhotoCredit({ credit }) {
  return (
    <p className="mt-3 text-sm text-muted">
      <a href={credit.sourceUrl} className="underline">Photo</a> by {credit.author},{' '}
      {credit.licenceUrl ? (
        <a href={credit.licenceUrl} className="underline">{credit.licence}</a>
      ) : (
        credit.licence
      )}
      , cropped
    </p>
  );
}
