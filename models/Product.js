const mongoose = require("mongoose");
const ProductSchema = mongoose.Schema({
  images: [String],
  // image: String,
  title: String,
  price: String,
  season: String,
  sku: String,
  color: String,
  type: String,
  size: String,
  details: String,
  delivery: String,
  returnsExchange: String,
  careInstructions: String,
});
const ProductModel = mongoose.model("product", ProductSchema);
module.exports = ProductModel;
