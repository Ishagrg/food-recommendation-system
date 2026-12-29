import { Link } from 'react-router-dom';
import DishPhoto from './DishPhoto.jsx';
import TasteShape from './TasteShape.jsx';

export default function DishCard({ dish }) {
  return (
    <Link to={`/dishes/${dish._id}`} className="group block overflow-hidden rounded-3xl bg-card">
      <DishPhoto dish={dish} />
      <div className="flex items-center justify-between gap-4 p-5">
        <div>
          <h3 className="text-2xl font-semibold group-hover:underline">{dish.name}</h3>
          <p className="mt-2 text-muted">{dish.cuisine}</p>
        </div>
        <TasteShape tastes={dish.tastes} className="size-18 shrink-0" />
      </div>
    </Link>
  );
}
