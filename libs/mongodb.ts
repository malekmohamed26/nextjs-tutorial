import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGO;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGO environment variable inside .env.local"
  );
}

export default async function connectToDatabase() {
  if (mongoose.connection.readyState === 1) {
    return mongoose;
  }

  const options = {
    bufferCommands: false,
  };

  await mongoose.connect(MONGODB_URI!, options);
  return mongoose;
}
