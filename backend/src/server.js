import 'dotenv/config'; // loads .env first, before any other file needs it
import { app } from './app.js';
import { connectDatabase } from './config/db.js';

const port = process.env.PORT || 5001;

await connectDatabase();
app.listen(port, () => console.log(`Backend running on port ${port}`));
