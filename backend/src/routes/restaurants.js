import { Router } from 'express';
import mongoose from 'mongoose';
import { Dish } from '../models/Dish.js';
import { Favourite } from '../models/Favourite.js';
import { checkPlaceId } from '../middleware/checkPlaceId.js';
import { requireLogin } from '../middleware/requireLogin.js';
import { findArea, getRestaurantPage, searchRestaurants } from '../services/googlePlaces.js';
import { distanceInKm, rankRestaurants } from '../services/recommendation.js';

export const restaurantRoutes = Router();

const SEARCH_RADIUS_KM = 5;

restaurantRoutes.use(requireLogin);

const isNumberBetween = (value, min, max) =>
  typeof value === 'number' && value >= min && value <= max;

// Body: { dishId, location: { lat, lng } } or { dishId, area }.
// This is a POST so the user's location does not end up in web addresses and server logs.
restaurantRoutes.post('/search', async (req, res) => {
  const { dishId, location, area } = req.body ?? {};

  const dish = mongoose.isValidObjectId(dishId) && (await Dish.findById(dishId));
  if (!dish) return res.status(404).json({ message: 'We can’t find this dish.' });

  let center;
  if (location) {
    if (!isNumberBetween(location.lat, -90, 90) || !isNumberBetween(location.lng, -180, 180)) {
      return res.status(400).json({ message: 'This location is not valid.' });
    }
    center = { lat: location.lat, lng: location.lng };
  } else {
    if (typeof area !== 'string' || area.trim().length < 2 || area.length > 100) {
      return res.status(400).json({ message: 'Type an area with 2 to 100 characters.' });
    }
    center = await findArea(area.trim());
    if (!center) {
      return res.status(404).json({ message: 'We can’t find this area. Check the spelling.' });
    }
  }

  const found = await searchRestaurants(dish.searchPhrase, center, SEARCH_RADIUS_KM);
  const withDistance = found.map((restaurant) => ({
    ...restaurant,
    distanceKm: distanceInKm(center, restaurant.location),
  }));

  res.json({ center, restaurants: rankRestaurants(withDistance, SEARCH_RADIUS_KM) });
});

restaurantRoutes.get('/:placeId', checkPlaceId, async (req, res) => {
  const { placeId } = req.params;
  const [restaurant, favourite] = await Promise.all([
    getRestaurantPage(placeId),
    Favourite.exists({ user: req.userId, placeId }),
  ]);
  res.json({ ...restaurant, isFavourite: Boolean(favourite) });
});
