const express = require("express");
const {
  getOrders,
  createOrder,
  deleteOrder,
  updateOrder,
} = require("../controllers/Order");
const router = express.Router();

router.get("/orders", getOrders);
router.post("/order", createOrder);
router.delete("/order/:id", deleteOrder);
router.patch("/order/:id", updateOrder);

module.exports = router;
