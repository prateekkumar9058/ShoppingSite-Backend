const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  products: [
    {
      imageURL: {
        type: String,
        required: true,
      },
      category: {
        type: String,
        required: true,
      },
      name: {
        type: String,
        required: true,
      },
      rating: {
        type: Number,
        required: true,
      },
      price: {
        type: Number,
        required: true,
      },
      discount: String,
      description: {
        type: String,
      },
    },
  ],
});

const Product = mongoose.model("Product", ProductSchema);

module.exports = Product;
