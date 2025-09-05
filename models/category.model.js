const mongoose = require("mongoose");

const CategorySchema = new mongoose.Schema({
  categories: [
    {
        id: Number,
        category: String,
        imageUrl: String,
    },
  ],
});

const Category = mongoose.model("Category", CategorySchema);

module.exports = Category;
