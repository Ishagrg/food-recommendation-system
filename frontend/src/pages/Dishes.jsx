import { Link } from 'react-router-dom';
import { useAuth } from '../AuthContext.jsx';
import { useLoad } from '../useLoad.js';
import DishCard from '../components/DishCard.jsx';
import Loading from '../components/Loading.jsx';
import Message from '../components/Message.jsx';
import TasteShape from '../components/TasteShape.jsx';

export default function Dishes() {
  const { user } = useAuth();
  const { data: dishes, error, loading } = useLoad('/dishes/recommended');

  if (loading) return <Loading text="Finding your dishes" />;
  if (error) return <Message title="We can’t load your dishes" text={error} />;
  if (dishes.length === 0) {
    return <Message title="No dishes yet" text="The dish list is empty. Run the seed script first." />;
  }

  return (
    <>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-6">
        <h1 className="text-5xl font-bold sm:text-6xl lg:text-7xl">Your best matches</h1>
        <div className="flex items-center gap-2">
          <TasteShape tastes={user.tastes} showNames nameSize={16} className="w-60" />
          <Link to="/taste" className="text-link flex min-h-12 items-center">Change taste</Link>
        </div>
      </div>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {dishes.map((dish) => (
          <li key={dish._id}>
            <DishCard dish={dish} />
          </li>
        ))}
      </ul>
    </>
  );
}
