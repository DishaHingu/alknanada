import { MongoClient } from "mongodb";

let databasePromise;

export function getDatabase() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    return Promise.reject(new Error("MONGODB_URI environment variable is not configured."));
  }

  if (!databasePromise) {
    const client = new MongoClient(uri, { serverSelectionTimeoutMS: 8000 });
    databasePromise = client.connect()
      .then(async (connectedClient) => {
        const database = connectedClient.db(process.env.MONGODB_DB || undefined);
        await database.collection("newsletterSubscribers").createIndex({ email: 1 }, { unique: true });
        await database.collection("products").createIndex({ slug: 1 }, { unique: true });
        return database;
      })
      .catch(async (error) => {
        databasePromise = undefined;
        await client.close();
        throw error;
      });
  }

  return databasePromise;
}
