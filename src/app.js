require('dotenv').config();
const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const jwt = require('jsonwebtoken');
const path = require('path');
const { sequelize } = require('./models');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const authRoutes = require('./modules/auth/auth.router');
// const categoryRoutes = require('./routes/categoryRoutes');
const productRoutes = require('./modules/product/product.router');
const cartRoutes = require('./modules/cart/cart.router');

app.use('/api/auth', authRoutes);
// app.use('/api/categories', categoryRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);

app.use(express.static(path.join(__dirname, "public")));

app.get('/api/', (req, res) => {
  res.json({
    message: 'Welcome to home page'
  });
});

app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: 'Not found'
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    message: 'Server error',
    error: process.env.NODE_ENV === 'development' ? err.message : undefined
  });
});

module.exports = app;