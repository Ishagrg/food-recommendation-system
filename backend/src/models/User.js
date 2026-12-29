import mongoose from 'mongoose';

const taste = { type: Number, min: 0, max: 5, required: true };

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }, // the bcrypt hash, never the real password
  // Empty until the user has filled in the taste page.
  tastes: {
    type: new mongoose.Schema({ spicy: taste, sweet: taste, salty: taste, sour: taste }, { _id: false }),
  },
  vegetarian: { type: Boolean, default: false },
});

export const User = mongoose.model('User', userSchema);
