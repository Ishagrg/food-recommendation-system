// Google's rules for reviews: name the author with photo and link, link to the
// review itself, and say how the reviews are sorted.
export default function Reviews({ reviews }) {
  return (
    <section className="mt-16">
      <h2 className="text-4xl font-bold">Reviews</h2>
      {reviews.length === 0 ? (
        <p className="mt-4 text-muted">There are no reviews on Google yet.</p>
      ) : (
        <>
          <p className="mt-4 text-muted">
            Up to five reviews from Google Maps, sorted by relevance. Google does not verify reviews.
          </p>
          <ul className="mt-6 grid items-start gap-6 lg:grid-cols-2">
            {reviews.map((review) => (
              <li key={review.googleMapsUrl + review.author.uri} className="rounded-3xl bg-card p-6">
                <Review review={review} />
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
  );
}

function Review({ review }) {
  return (
    <article>
      <div className="flex items-center gap-3">
        <img
          src={review.author.photoUri}
          alt=""
          referrerPolicy="no-referrer"
          className="size-12 rounded-full bg-line object-cover"
        />
        <div>
          <a href={review.author.uri} className="font-semibold underline">
            {review.author.displayName}
          </a>
          <p className="text-muted">
            <span aria-hidden="true">★ </span>
            {review.rating} of 5, {review.when}
          </p>
        </div>
      </div>
      {review.text && <p className="mt-4 whitespace-pre-line">{review.text}</p>}
      <p className="mt-4 flex gap-5 text-sm">
        <a href={review.googleMapsUrl} className="underline">See on Google Maps</a>
        <a href={review.reportUrl} className="underline">Report</a>
      </p>
    </article>
  );
}
