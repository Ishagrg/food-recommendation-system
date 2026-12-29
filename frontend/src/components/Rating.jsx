export default function Rating({ rating, count }) {
  if (rating === null) return <span>No ratings yet</span>;

  return (
    <span>
      <span aria-hidden="true">★ </span>
      <span className="sr-only">Rating </span>
      <span className="font-semibold">{rating.toFixed(1)}</span>{' '}
      <span className="text-muted">({count.toLocaleString('en')} ratings)</span>
    </span>
  );
}
