import mongoose from "mongoose";
import logger from "../utils/logger.js";

const connectDB = async () => {
  try {
    const connection = await mongoose.connect(process.env.MONGO_URI);

    logger.info(`MongoDB Connected : ${connection.connection.host}`);
  } catch (error) {
  console.error("========== FULL ERROR ==========");
  console.error(error);
  console.error("===============================");
  process.exit(1);
}
};

export default connectDB;
