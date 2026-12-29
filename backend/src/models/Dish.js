import mongoose from 'mongoose';

const taste = { type: Number, min: 0, max: 5, required: true };

const dishSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  cuisine: { type: String, required: true },
  image: String,
  // Many free photo licences ask us to name the author, so we keep it with the photo.
  imageCredit: { author: String, licence: String, licenceUrl: String, sourceUrl: String },
  tastes: {
    type: new mongoose.Schema({ spicy: taste, sweet: taste, salty: taste, sour: taste }, { _id: false }),
    required: true,
  },
  ingredients: { type: [String], required: true }, // typical ingredients, not a restaurant's recipe
  vegetarian: { type: Boolean, required: true },
  searchPhrase: { type: String, required: true }, // what we search for on Google
});

export const Dish = mongoose.model('Dish', dishSchema);
