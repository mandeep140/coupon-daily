import { MongoClient } from "mongodb";

const uri = process.env.MONGO_DB_URI;

if (!uri) {
  throw new Error(
    "MONGO_DB_URI is not set. Add it to your .env file to connect to MongoDB."
  );
}

const options = {};

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
  // In development, use a global variable so the MongoClient is not
  // re-created on every module reload caused by Next.js HMR.
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  // In production, avoid using a global variable — create a fresh client.
  client = new MongoClient(uri, options);
  clientPromise = client.connect();
}

/**
 * Returns the shared MongoClient promise. Await this to get a connected client.
 */
export default clientPromise;

/**
 * Convenience helper to get the app's database handle.
 * Database name is embedded in MONGO_DB_URI (pwCouponCode), so no name is passed here.
 */
export async function getDb() {
  const client = await clientPromise;
  return client.db();
}
