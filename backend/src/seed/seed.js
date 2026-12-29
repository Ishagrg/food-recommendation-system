// Fills the database with our dishes. Run it with: npm run seed
// It is safe to run again: existing dishes are updated, not doubled.
import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from '../config/db.js';
import { Dish } from '../models/Dish.js';
import { dishes } from './dishes.js';

await connectDatabase();

for (const dish of dishes) {
  await Dish.findOneAndUpdate({ name: dish.name }, dish, { upsert: true, runValidators: true });
}

console.log(`Saved ${dishes.length} dishes`);
await mongoose.disconnect();
