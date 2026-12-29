import TasteShape from './TasteShape.jsx';

const QUIET = { spicy: 0, sweet: 0, salty: 0, sour: 0 };

// A Google photo in the same 4:3 ratio as our dish photos, with its author.
export default function RestaurantPhoto({ photo, name }) {
  if (!photo) {
    return (
      <div className="flex aspect-4/3 items-center justify-center bg-line">
        <TasteShape tastes={QUIET} label="No photo" className="h-3/5" />
      </div>
    );
  }

  return (
    <figure>
      <img src={photo.url} alt={name} loading="lazy" referrerPolicy="no-referrer" className="aspect-4/3 w-full object-cover" />
      <figcaption className="relative z-10 px-5 pt-3 text-sm text-muted">
        <a href={photo.googleMapsUrl} className="underline">Photo</a>
        {photo.authors.map((author) => (
          <span key={author.uri}>
            {' '}by <a href={author.uri} className="underline">{author.displayName}</a>
          </span>
        ))}
      </figcaption>
    </figure>
  );
}
