const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

const createApp = require('./app');
const { connectDB, disconnectDB } = require('./config/db');

const PORT = Number(process.env.PORT) || 5000;

async function startServer() {
  const dbResult = await connectDB();
  if (!dbResult.connected) {
    console.warn(
      '[Server] Starting API without active DB connection; /api/enquiries will return 503 until MongoDB is reachable.'
    );
  }

  const app = createApp();
  const server = app.listen(PORT, () => {
    console.log(`[Server] Cynbit Discovery API listening on http://localhost:${PORT}`);
  });

  const shutdown = async (signal) => {
    console.log(`\n[Server] ${signal} received. Closing server and database...`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

startServer();
