import 'dotenv/config';
import { createApp } from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  await connectDB();

  const app = createApp();
  app.listen(PORT, () => {
    console.log(`[Vlog IT Backend] Server pornit pe http://localhost:${PORT}`);
  });
}

startServer();
