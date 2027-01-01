import app from './app.js';
import { connectDatabase } from './config/db.js';
import { env } from './config/env.js';

try {
  await connectDatabase();
} catch (error) {
  console.error('MongoDB connection failed. Check MONGODB_URI in server/.env.');
  console.error(error.message);
  process.exit(1);
}

app.listen(env.port, () => {
  console.log(`Hammad API running at http://localhost:${env.port}/api/health`);
});
