const Product = require('../models/Product');

const findByProductId = (productId) =>
  Product.findOne({ productId, isAvailable: true }).lean();

const findByProductAndSeller = (productId, sellerId) =>
  Product.findOne({ productId, sellerId, isAvailable: true }).lean();

module.exports = { findByProductId, findByProductAndSeller };
