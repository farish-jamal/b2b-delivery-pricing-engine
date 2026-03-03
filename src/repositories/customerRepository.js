const Customer = require('../models/Customer');

const findByCustomerId = (customerId) =>
  Customer.findOne({ customerId, isActive: true }).lean();

module.exports = { findByCustomerId };
