import express from "express";
const app = express();
const port = 3000;

const { initializeDatabase } = require("./db/db.connect");
const Category = require("./models/category.model");

initializeDatabase();

const categoryData = {
  categories: [
    {
      id: 1,
      category: "Computers & Accessories",
      imageUrl:
        "https://plus.unsplash.com/premium_photo-1679079456083-9f288e224e96?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      category: "Mobiles & Tablets",
      imageUrl:
        "https://plus.unsplash.com/premium_photo-1661662856334-a46ce1878c98?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 3,
      category: "Home & Kitchen Appliances",
      imageUrl:
        "https://plus.unsplash.com/premium_photo-1680127401733-1e24100f51f6?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 4,
      category: "Audio & Video",
      imageUrl:
        "https://images.unsplash.com/photo-1661493817349-f3e37cc05d5d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 5,
      category: "Wearables",
      imageUrl:
        "https://images.unsplash.com/photo-1628260630453-da5cf1ff5209?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 6,
      category: "Gaming & Personal Care",
      imageUrl:
        "https://images.unsplash.com/photo-1750797308931-b0d261abb3d5?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ],
};

const addCategories = async () => {
  try {
    const newData = new Category(categoryData);
    const savedData = await newData.save();
    console.log("Data saved successfully", savedData);
  } catch (error) {
    console.log("Error in saving the data");
  }
};

addCategories();

app.get("/", (req, res) => {
  res.send("Hello CodeSandbox!");
});

app.listen(port, () => {
  console.log(`Sandbox listening on port ${port}`);
});
