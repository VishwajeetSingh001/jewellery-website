import mongoose from 'mongoose';

const globalCache = globalThis.__mongooseCache || (globalThis.__mongooseCache = { conn: null, promise: null });

/**
 * Connect to MongoDB with connection caching for both local dev and Vercel serverless.
 */
export async function connectDB() {
  if (globalCache.conn && mongoose.connection.readyState === 1) {
    return globalCache.conn;
  }

  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/aurelia_jewellery';
  if (process.env.VERCEL && !process.env.MONGO_URI) {
    throw new Error('MONGO_URI environment variable is required on Vercel (use MongoDB Atlas).');
  }

  if (!globalCache.promise) {
    mongoose.set('strictQuery', true);
    globalCache.promise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 8000,
        bufferCommands: false,
      })
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}/${m.connection.name}`);
        return m;
      })
      .catch((err) => {
        globalCache.promise = null;
        throw err;
      });
  }

  globalCache.conn = await globalCache.promise;
  return globalCache.conn;
}
