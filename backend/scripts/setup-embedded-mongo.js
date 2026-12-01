const fs = require('fs');
const path = require('path');
const { MongoMemoryServer } = require('mongodb-memory-server');

async function main() {
  const downloadDir = path.resolve(__dirname, '../.mongodb-binaries');
  const dbPath = path.resolve(__dirname, '../data/mongodb');
  fs.mkdirSync(downloadDir, { recursive: true });
  fs.mkdirSync(dbPath, { recursive: true });

  console.log('Ensuring local MongoDB binary is cached at:', downloadDir);
  const server = await MongoMemoryServer.create({
    binary: { downloadDir },
    instance: { dbPath, storageEngine: 'wiredTiger' },
  });
  console.log('MongoDB binary ready at:', server.getUri('cynbit_discovery'));
  await server.stop();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
