// config/db.js
const mongoose = require("mongoose");

const mongoUri =
  process.env.MONGODB_URI ||   // <---- THIS MATCHES YOUR .env
  process.env.MONGO_URI ||
  process.env.DB_URI;

if (!mongoUri) {
  console.error("❌ ERROR: No MongoDB URI found in environment variables.");
  console.error("Make sure .env contains: MONGODB_URI=<your_connection_string>");
  process.exit(1);
}

const connectDB = async () => {
  try {
    await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB connected");
  } catch (error) {
    console.error("❌ MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;