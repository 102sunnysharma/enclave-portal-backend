import mongoose from "mongoose";
import dotenv from "dotenv";
import logger from "../utils/logger.js";

dotenv.config();

export const resolveMongoUri = () => {
  const mongoUri =
    process.env.MONGO_URI ||
    process.env.MONGODB_URI ||
    process.env.MONGO_URL;

  if (!mongoUri) {
    throw new Error(
      "MongoDB connection URI is not defined. Set MONGO_URI, MONGODB_URI, or MONGO_URL."
    );
  }

  return mongoUri;
};

const connectDB = async () => {
  try {
    const mongoUri = resolveMongoUri();
    const connection = await mongoose.connect(mongoUri);

    logger.info(`MongoDB Connected : ${connection.connection.host}`);
  } catch (error) {
    logger.error("========== FULL ERROR ==========");
    logger.error(error);
    logger.error("===============================");
    process.exit(1);
  }
};

export default connectDB;
