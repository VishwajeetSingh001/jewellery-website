import app from './app.js';
import { connectDB } from './config/db.js';
import { seedDatabase } from './utils/seedData.js';

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await connectDB();
    await seedDatabase({ force: false });
    app.listen(PORT, () => {
      console.log(`Aurelia Jewellery API running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Failed to start server:', err.message);
    process.exit(1);
  }
}

start();
