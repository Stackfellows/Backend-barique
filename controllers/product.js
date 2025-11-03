const upload = require('../middelware/upload')
const ProductModel = require('../models/Product')

const createProduct = async (req, res) => {
  try {
    const {
      title,
      price,
      season,
      sku,
      color,
      type,
      size,
      details,
      delivery,
      returnsExchange,
      careInstructions,
    } = req.body;

    const imagePaths = req.files.map(file => `http://localhost:5000/uploads/${file.filename}`);

    const product = await ProductModel.create({
      title,
      images: imagePaths, 
      price,
      season,
      sku,
      color,
      type,
      size,
      details,
      delivery,
      returnsExchange,
      careInstructions,
    });

    res.send(product);
  } catch (error) {
    console.error("Create Product Error:", error);
    res.status(500).send("Error creating product.");
  }
};

const getProducts = async (req, res) => {
  try {
   const products = await ProductModel.find({});
    res.send(products);
  } catch (error) {
    console.error(" Product Error:", error);
    res.status(500).send("Error fetching products.");
  }
};

const getSingleProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await ProductModel.findById(id);
    if (!product) {
      return res.status(404).send("Product not found");
    }
    res.send(product);
  } catch (error) {
    console.error(" Product Error:", error);
    res.status(500).send("Error fetching product.");
  }
};

const updateProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    if (req.files && req.files.length > 0) {
      updateData.images = req.files.map(file => `http://localhost:5000/uploads/${file.filename}`);
    }

    const updatedProduct = await ProductModel.findByIdAndUpdate(id, updateData, {
      new: true, 
    });

    if (!updatedProduct) {
      return res.status(404).send("Product not found");
    }

    res.send(updatedProduct);
  } catch (error) {
    console.error("Update Product Error:", error);
    res.status(500).send("Error updating product.");
  }
};

const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await ProductModel.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).send("Product not found");
    }

    res.send({ message: "Product deleted successfully" });
  } catch (error) {
    console.error("Delete Product Error:", error);
    res.status(500).send("Error deleting product.");
  }
};

module.exports = {
  createProduct,
  getProducts,
  getSingleProduct,
  updateProduct,
  deleteProduct,
};
