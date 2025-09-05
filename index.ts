import express from "express";
const app = express();
const port = 3000;

const { initializeDatabase } = require("./db/db.connect");
const Category = require("./models/category.model");

initializeDatabase();


const addCategories = async () => {
  try {
    const newData = new Category();
    const savedData = await newData.save();
    console.log("Data saved successfully", savedData);
  } catch (error) {
    console.log("Error in saving the data");
  }
};


app.get("/", (req, res) => {
  res.send("Hello CodeSandbox!");
});

app.listen(port, () => {
  console.log(`Sandbox listening on port ${port}`);
});
