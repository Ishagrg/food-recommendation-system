import { Router } from 'express';
import mongoose from 'mongoose';
import { Dish } from '../models/Dish.js';
import { User } from '../models/User.js';
import { requireLogin } from '../middleware/requireLogin.js';
import { rankDishes } from '../services/recommendation.js';

export const dishRoutes = Router();

const DISHES_SHOWN = 12;

dishRoutes.use(requireLogin);

// The dishes that match the logged-in user best.
dishRoutes.get('/recommended', async (req, res) => {
  const user = await User.findById(req.userId);
  if (!user?.tastes) {
    return res.status(400).json({ message: 'Choose your tastes first.' });
  }

  const dishes = await Dish.find(user.vegetarian ? { vegetarian: true } : {});
  res.json(rankDishes(user.tastes, dishes).slice(0, DISHES_SHOWN));
});

dishRoutes.get('/:id', async (req, res) => {
  const dish = mongoose.isValidObjectId(req.params.id) && (await Dish.findById(req.params.id));
  if (!dish) return res.status(404).json({ message: 'We can’t find this dish.' });
  res.json(dish);
});
