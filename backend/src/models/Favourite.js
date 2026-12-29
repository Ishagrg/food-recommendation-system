import mongoose from 'mongoose';

// We store only Google's place ID. Google does not allow us to keep names, ratings or photos.
const favouriteSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  placeId: { type: String, required: true },
});

// The same user cannot save the same place twice.
favouriteSchema.index({ user: 1, placeId: 1 }, { unique: true });

export const Favourite = mongoose.model('Favourite', favouriteSchema);
