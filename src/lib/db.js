/* global globalThis */
import mongoose from "mongoose";

const globalForMongoose = globalThis;

export async function connectToDatabase() {
  const { MONGODB_URI, MONGODB_DB = "portfolio" } = process.env;

  if (!MONGODB_URI) return null;

  if (!globalForMongoose.__portfolioMongo) {
    globalForMongoose.__portfolioMongo = mongoose.connect(MONGODB_URI, {
      dbName: MONGODB_DB,
    });

    const conn = await globalForMongoose.__portfolioMongo;

    console.log(`MongoDB connected → ${conn.connection.name} (${conn.connection.host})`);
  }

  return globalForMongoose.__portfolioMongo;
}
