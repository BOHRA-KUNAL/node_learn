const { Product } = require("../models");

async function createProduct(req, res) {
  try {
    // const productData = req.body;
    // console.log("Received feature_imga:", req.file);
    const { name, price, size, description, color } = req.body;
    // const newProduct = await Product.create(productData);
    const newProduct = new Product({
          name,
          price,
          size,
          color,
          description,
          feature_image: req?.file?.path,
        });
        await newProduct.save();
    return res.status(201).json(newProduct);
  } catch (error) {
    console.error("Error creating product:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

async function getProductById(req, res) {
  try {
    const product = await Product.findById(req.params.id); // Use findById
    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    return res.status(200).json(product);
  } catch (error) {
    console.error("Error fetching product:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

async function getAllProducts(req, res) {
  try {
    const products = await Product.find();
    return res.status(200).json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

module.exports = {
  createProduct,
  getAllProducts,
  getProductById,
};
