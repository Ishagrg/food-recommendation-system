// Place IDs from Google contain only letters, numbers, "-" and "_".
// Checking this keeps anything else out of the address we send to Google.
export function checkPlaceId(req, res, next) {
  if (!/^[A-Za-z0-9_-]{5,300}$/.test(req.params.placeId)) {
    return res.status(400).json({ message: 'This restaurant address is not valid.' });
  }
  next();
}
