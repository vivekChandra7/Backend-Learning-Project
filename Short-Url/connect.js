const mongoose = require("mongoose");

const connectToDatabase = async (url) => {
  try {
    await mongoose.connect(url);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("DB connection failed", err);
  }
};

module.exports = connectToDatabase;
