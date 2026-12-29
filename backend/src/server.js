import 'dotenv/config'; // loads .env first, before any other file needs it
import { app } from './app.js';
import { connectDatabase } from './config/db.js';

for (const name of ['MONGODB_URI', 'FRONTEND_URL', 'JWT_SECRET']) {
  if (!process.env[name]) {
    console.error(`${name} is missing. Add it to backend/.env (see .env.example).`);
    process.exit(1);
  }
}

const port = process.env.PORT || 5001;

await connectDatabase();
app.listen(port, () => console.log(`Backend running on port ${port}`));
