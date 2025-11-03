const mongoose = require("mongoose");
const cartSchema = mongoose.Schema({
  userId: String,
  categoryName: String,
  title: String,
  price: String,
  type: String,
  size: String,
});

const CartModel = mongoose.model("cart", cartSchema);
module.exports = CartModel;
