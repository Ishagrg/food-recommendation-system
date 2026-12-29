# Food Recommendation System

A web app that suggests dishes that match your taste, then shows nearby restaurants that may serve them.

1. Register and set your taste: spicy, sweet, salty and sour from 0 to 5.
2. See the dishes that match you best.
3. Pick a dish and share your location, or type an area.
4. Compare restaurants in a list and on a map, open one, and save your favourites.

## Built with

| Part | Tools |
| --- | --- |
| Frontend | React, Vite, Tailwind CSS, React Router, Axios |
| Backend | Node.js, Express |
| Database | MongoDB Atlas, Mongoose |
| Login | bcrypt, JSON Web Tokens |
| Google | Places API (New), Maps JavaScript API |

## Folders

```
backend/src/services/recommendation.js   all ranking maths
backend/src/services/googlePlaces.js     the only file that calls the Places API
backend/src/routes/                      the API addresses
backend/src/models/                      what is stored in the database
backend/src/seed/                        the 40 dishes and their photo credits
backend/tests/                           tests for the ranking maths
frontend/src/pages/                      one file per page
frontend/src/components/                 parts used by several pages
```

## Run it on your computer

You need Node.js 20.19 or newer.

### 1. Database (MongoDB Atlas)

1. Create a free cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Add a database user with a long random password.
3. Under Network Access, allow your own IP address.
4. Choose Connect > Drivers and copy the connection text.

### 2. Google keys

1. Create a project in the [Google Cloud Console](https://console.cloud.google.com) and turn on billing.
2. Enable **Places API (New)** and **Maps JavaScript API**.
3. Create two keys:
   - **Backend key:** limit it to Places API (New). Keep it secret.
   - **Map key:** limit it to Maps JavaScript API and to your websites, for example `http://localhost:5173/*`.
4. Set a budget alert, and a daily quota for the Places API, so costs cannot surprise you.

You can start without the keys. Everything works except restaurant search and the map.

### 3. Backend

```bash
cd backend
npm install
cp .env.example .env
```

Fill in `backend/.env`, then:

```bash
npm run seed
npm run dev
```

Open http://localhost:5001/api/health. It should show `{"status":"ok"}`.

### 4. Frontend

In a second terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Fill in the map key and your city in `frontend/.env`, then open http://localhost:5173.

### Tests

```bash
cd backend
npm test
```

## How the recommendation works

The code and comments are in `backend/src/services/recommendation.js`.

**Dishes** are ranked by cosine similarity. The user and each dish have four scores. The formula compares the direction of the two lists:

```
similarity = (a1*b1 + a2*b2 + a3*b3 + a4*b4) / (length(a) * length(b))
```

1 means the same balance of tastes. If two dishes have the same similarity, the one with the closer strength comes first.

**Restaurants** come from Google Text Search, within about 5 km. Each one gets a score:

```
score = 0.5 * Google order + 0.3 * rating + 0.2 * distance
```

| Part | 1 (best) | 0 (worst) |
| --- | --- | --- |
| Google order | first result | just after the last result |
| Rating | 5 stars | no rating |
| Distance | at your location | 5 km or more |

### Limits

- The taste scores of the dishes are our own estimates, not measured values.
- Cosine similarity compares the balance of tastes, not how strong they are.
- The rating part does not look at the number of ratings. One 5-star rating counts as much as a thousand.
- Distance is a straight line, not the way by road.
- Google does not provide menus. A restaurant in the list *may* serve the dish, but we cannot be sure.

## Google data

- Only place IDs are saved. Names, ratings, photos and reviews are loaded fresh each time.
- A user's location is used for the search and is not saved.
- The app shows "Google Maps", the photo authors and the review authors, as Google requires.

Google charges by request. One restaurant search uses one Text Search, up to 10 photos, and one more Text Search if an area was typed. Opening a restaurant uses one Place Details request and one photo. The favourites page uses one Place Details request and one photo for each favourite. In December 2026 the first 1,000 photos per month were free, which is about 100 searches. Check the [current prices](https://developers.google.com/maps/billing-and-pricing/pricing).

## Put it online

### Backend on Render

1. Create a **Web Service** from this repository.
2. Root directory `backend`, build command `npm install`, start command `npm start`, health check path `/api/health`.
3. Add the variables from `backend/.env.example`, except `PORT`. Use a new `JWT_SECRET`.
4. In MongoDB Atlas, allow the outbound IP addresses that Render shows for your service.

### Frontend on Vercel

1. Import this repository and choose `frontend` as the root directory.
2. Add the variables from `frontend/.env.example`. Set `VITE_API_URL` to your Render address plus `/api`.
3. Deploy, then copy the address of your website.

### Connect them

1. On Render, set `FRONTEND_URL` to your Vercel address, without a slash at the end.
2. In Google Cloud, add your Vercel address to the map key.

On Render's free plan the backend sleeps when nobody uses it, so the first visit can take about a minute.

## Photos

The dish photos come from Wikimedia Commons under free licences and are cropped. The author and licence are shown on each dish page and listed in `backend/src/seed/photoCredits.js`.
