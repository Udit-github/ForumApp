const mongoose = require('mongoose');

async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (err) {
    console.error(`MongoDB connection error: ${err.message}`);
    console.error(
      'Is MongoDB running? Start a local instance or set MONGO_URI to your Atlas connection string in server/.env'
    );
    process.exit(1);
  }
}

module.exports = connectDB;
