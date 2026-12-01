const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');

let embeddedServer = null;

function isDbConnected() {
  return mongoose.connection.readyState === 1;
}

async function connectWithUri(uri, timeoutMs = 5000) {
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: timeoutMs,
  });
}

async function startEmbeddedMongo() {
  const { MongoMemoryServer } = require('mongodb-memory-server');
  const dbPath = path.resolve(__dirname, '../../data/mongodb');
  const downloadDir = path.resolve(__dirname, '../../.mongodb-binaries');
  fs.mkdirSync(dbPath, { recursive: true });
  fs.mkdirSync(downloadDir, { recursive: true });

  embeddedServer = await MongoMemoryServer.create({
    binary: {
      downloadDir,
    },
    instance: {
      dbPath,
      storageEngine: 'wiredTiger',
    },
  });

  const embeddedUri = embeddedServer.getUri('cynbit_discovery');
  await connectWithUri(embeddedUri, 10000);
  console.log(`[DB] Connected to persistent embedded MongoDB at ${dbPath}`);
}

async function connectDB() {
  const uri = process.env.MONGODB_URI;
  const useEmbedded = process.env.USE_EMBEDDED_MONGO === 'true';

  if (!uri && !useEmbedded) {
    throw new Error('MONGODB_URI environment variable is not configured.');
  }

  if (uri) {
    try {
      await connectWithUri(uri, useEmbedded ? 2000 : 5000);
      console.log(`[DB] Connected to MongoDB (${mongoose.connection.name})`);
      return { connected: true, mode: 'external' };
    } catch (err) {
      if (!useEmbedded) {
        console.error('[DB] MongoDB connection failed:', err.message);
        return { connected: false, mode: 'external', error: err.message };
      }
      console.warn(
        `[DB] External MongoDB unavailable (${err.message}). Starting local persistent embedded MongoDB...`
      );
    }
  }

  if (useEmbedded) {
    try {
      await startEmbeddedMongo();
      return { connected: true, mode: 'embedded' };
    } catch (err) {
      console.error('[DB] Embedded MongoDB startup failed:', err.message);
      return { connected: false, mode: 'embedded', error: err.message };
    }
  }

  return { connected: false, mode: 'none', error: 'No database configured' };
}

async function disconnectDB() {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }
  if (embeddedServer) {
    await embeddedServer.stop();
    embeddedServer = null;
  }
}

module.exports = {
  connectDB,
  disconnectDB,
  isDbConnected,
};
