const express = require("express");
const {
  getCartItems,
  createCartItem,
  deleteCartItem,
  updateCartItem,
} = require("../controllers/Cart");
const router = express.Router();

router.get("/cart", getCartItems);
router.post("/cart", createCartItem);
router.delete("/cart/:id", deleteCartItem);
router.patch("/cart/:id", updateCartItem);

module.exports = router;
