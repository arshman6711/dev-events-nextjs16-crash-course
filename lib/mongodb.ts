import mongoose, { Mongoose } from "mongoose";

/**
 * Type definition for the cached Mongoose connection object stored on the NodeJS global object.
 */
interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

/**
 * Augment the NodeJS global scope to include the cached Mongoose connection.
 * This prevents TypeScript errors when accessing `global.mongoose`.
 */
declare global {
  var mongoose: MongooseCache | undefined;
}

const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local"
  );
}

/**
 * Global cache object across hot module reloads in development.
 * In production, this module is evaluated once per server instance.
 */
const cached: MongooseCache = global.mongoose ?? {
  conn: null,
  promise: null,
};

if (!global.mongoose) {
  global.mongoose = cached;
}

/**
 * Connects to MongoDB using Mongoose and caches the connection.
 * Subsequent calls reuse the established connection or in-flight promise.
 *
 * @returns {Promise<Mongoose>} The active Mongoose instance.
 */
async function connectToDatabase(): Promise<Mongoose> {
  // Return the existing connection if already established
  if (cached.conn) {
    return cached.conn;
  }

  // Create a new connection promise if one is not already pending
  if (!cached.promise) {
    const opts: mongoose.ConnectOptions = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGODB_URI as string, opts).then((mongooseInstance) => {
      return mongooseInstance;
    });
  }

  try {
    // Await the connection promise and cache the resolved connection
    cached.conn = await cached.promise;
  } catch (error) {
    // Reset the cached promise on failure to allow subsequent retry attempts
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default connectToDatabase;
