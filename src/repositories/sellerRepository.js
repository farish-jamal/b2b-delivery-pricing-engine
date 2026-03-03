const Seller = require('../models/Seller');

const findBySellerId = (sellerId) =>
  Seller.findOne({ sellerId, isActive: true }).lean();

module.exports = { findBySellerId };
