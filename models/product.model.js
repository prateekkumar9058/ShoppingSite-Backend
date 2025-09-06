const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema(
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
    discount: Number,
    description: [
      {
        type: String,
      },
    ],
  },
  {
    timestamps: true,
  }
);

const ProductsSchema = new mongoose.Schema({
  products: {
    type: [ProductSchema],
    default: [],
  },
});

const Products = mongoose.model("Products", ProductsSchema);

module.exports = Products;
