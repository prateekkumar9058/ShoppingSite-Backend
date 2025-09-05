const mongoose = require("mongoose");
require("dotenv").config();

const mongoURI = process.env.MONGODB;

const initializeDatabase = async () => {
  await mongoose
    .connect(mongoURI)
    .then(() => {
      console.log("Database is connected successfully");
    })
    .catch((error) => console.log("Error in connecting to database."));
};

module.exports = { initializeDatabase };
