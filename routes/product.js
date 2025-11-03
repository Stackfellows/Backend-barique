const express = require("express");
const {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct
} = require("../controllers/product");

const upload = require('../middelware/upload')

const router = express.Router();

router.get("/products", getProducts);
router.post("/products", upload.array('images', 10), createProduct);
router.delete("/product/:id", deleteProduct);
router.patch("/product/:id", updateProduct);
router.get("/product/:id", getSingleProduct);

module.exports = router;
