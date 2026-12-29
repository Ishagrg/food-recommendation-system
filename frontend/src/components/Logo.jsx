import { Link } from 'react-router-dom';
import TasteShape from './TasteShape.jsx';

const LOGO_TASTES = { spicy: 5, sweet: 2, salty: 3, sour: 4 };

export default function Logo() {
  return (
    <Link to="/" className="flex min-h-12 items-center gap-2 font-heading text-xl font-bold tracking-tight">
      <TasteShape tastes={LOGO_TASTES} label="" className="size-9" />
      Tasteshape
    </Link>
  );
}
