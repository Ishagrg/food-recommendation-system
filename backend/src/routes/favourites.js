import { Router } from 'express';
import { Favourite } from '../models/Favourite.js';
import { checkPlaceId } from '../middleware/checkPlaceId.js';
import { requireLogin } from '../middleware/requireLogin.js';
import { getRestaurantCard } from '../services/googlePlaces.js';

export const favouriteRoutes = Router();

favouriteRoutes.use(requireLogin);

// We saved only place IDs, so names, ratings and photos are loaded fresh from Google.
favouriteRoutes.get('/', async (req, res) => {
  const favourites = await Favourite.find({ user: req.userId }).sort({ _id: -1 });

  const restaurants = await Promise.all(
    favourites.map(({ placeId }) =>
      getRestaurantCard(placeId).catch((error) => {
        if (error.status === 404) return null; // the place closed or got a new ID
        throw error;
      }),
    ),
  );
  res.json(restaurants.filter(Boolean));
});

favouriteRoutes.put('/:placeId', checkPlaceId, async (req, res) => {
  const favourite = { user: req.userId, placeId: req.params.placeId };
  // "upsert" adds it only if it is not there yet.
  await Favourite.updateOne(favourite, favourite, { upsert: true });
  res.status(204).end();
});

favouriteRoutes.delete('/:placeId', checkPlaceId, async (req, res) => {
  await Favourite.deleteOne({ user: req.userId, placeId: req.params.placeId });
  res.status(204).end();
});
