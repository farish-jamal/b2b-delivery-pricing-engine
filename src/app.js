require('dotenv').config();
const express = require('express');
const connectDB = require('./config/database');
const warehouseRoutes = require('./routes/warehouseRoutes');
const shippingRoutes = require('./routes/shippingRoutes');
const errorHandler = require('./middleware/errorHandler');
const { notFound } = require('./middleware/notFound');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

connectDB();

app.use('/api/v1/warehouse', warehouseRoutes);
app.use('/api/v1/shipping-charge', shippingRoutes);

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok', timestamp: new Date() }));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
