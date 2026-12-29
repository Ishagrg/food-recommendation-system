// The only file that talks to the Google Places API (New).
// The API key stays here on the server and is never sent to the browser.
//
// Google's rules we follow:
// - Every request has a "field mask": the list of fields we want. Google charges by field.
// - Nothing from Google is saved, except place IDs (for favourites).

const PLACES_URL = 'https://places.googleapis.com/v1';
const RESULTS = 10;
const KM_PER_DEGREE = 111; // one degree of latitude is about 111 km

// "expose" tells our error handler that the user may see this message.
const userError = (status, message) => Object.assign(new Error(message), { status, expose: true });

async function callGoogle(path, { fields, body } = {}) {
  if (!process.env.GOOGLE_PLACES_KEY) {
    throw userError(503, 'Restaurant search is not set up yet. Add GOOGLE_PLACES_KEY to backend/.env.');
  }

  const headers = { 'X-Goog-Api-Key': process.env.GOOGLE_PLACES_KEY };
  if (fields) headers['X-Goog-FieldMask'] = fields.join(',');
  if (body) headers['Content-Type'] = 'application/json';

  let response;
  try {
    response = await fetch(`${PLACES_URL}/${path}`, {
      method: body ? 'POST' : 'GET',
      headers,
      body: body && JSON.stringify(body),
      signal: AbortSignal.timeout(10_000),
    });
  } catch {
    throw userError(502, 'Google is not answering. Please try again in a moment.');
  }

  if (response.ok) return response.json();

  const details = await response.json().catch(() => null);
  console.error('Google Places error', response.status, details?.error?.message);

  if (response.status === 429) {
    throw userError(429, 'The Google search limit is reached. Please try again later.');
  }
  if (response.status === 404) {
    throw userError(404, 'Google can’t find this restaurant any more.');
  }
  throw userError(502, 'Google could not answer this search. Please try again later.');
}

// Photo links from Google work only for a short time, so we ask for a new one each time.
async function getPhoto(photo, maxWidthPx) {
  if (!photo) return null;
  try {
    const { photoUri } = await callGoogle(
      `${photo.name}/media?maxWidthPx=${maxWidthPx}&skipHttpRedirect=true`,
    );
    return { url: photoUri, googleMapsUrl: photo.googleMapsUri, authors: photo.authorAttributions ?? [] };
  } catch {
    return null; // a missing photo should not break the page
  }
}

// The fields every restaurant card needs.
const CARD_FIELDS = ['id', 'displayName', 'location', 'rating', 'userRatingCount', 'photos', 'attributions'];

async function toCard(place) {
  return {
    placeId: place.id,
    name: place.displayName?.text,
    location: { lat: place.location.latitude, lng: place.location.longitude },
    rating: place.rating ?? null,
    ratingCount: place.userRatingCount ?? 0,
    photo: await getPhoto(place.photos?.[0], 800),
    attributions: place.attributions ?? [],
  };
}

// Finds the position of an area the user typed, or null.
export async function findArea(area) {
  const { places = [] } = await callGoogle('places:searchText', {
    fields: ['places.location'],
    body: { textQuery: area, pageSize: 1 },
  });
  if (places.length === 0) return null;
  return { lat: places[0].location.latitude, lng: places[0].location.longitude };
}

// Finds restaurants for a search phrase, in Google's order.
// Text Search only accepts a rectangle as a hard limit, so we draw one around the user.
export async function searchRestaurants(searchPhrase, center, radiusKm) {
  const latStep = radiusKm / KM_PER_DEGREE;
  // Degrees of longitude get narrower away from the equator.
  const lngStep = latStep / Math.cos((center.lat * Math.PI) / 180);

  const { places = [] } = await callGoogle('places:searchText', {
    fields: CARD_FIELDS.map((field) => `places.${field}`),
    body: {
      textQuery: searchPhrase,
      pageSize: RESULTS,
      locationRestriction: {
        rectangle: {
          low: { latitude: center.lat - latStep, longitude: center.lng - lngStep },
          high: { latitude: center.lat + latStep, longitude: center.lng + lngStep },
        },
      },
    },
  });
  return Promise.all(places.map(toCard));
}
