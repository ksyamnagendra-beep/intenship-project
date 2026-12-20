const path = require('node:path');
const express = require('express');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const mongoose = require('mongoose');

const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');
const productRoutes = require('./routes/productRoutes');
const { CARD_OFFERS } = require('./config/cardOffers');

const app = express();

app.use(helmet({
  contentSecurityPolicy: {
    useDefaults: false,
    directives: {
      'default-src': ["'self'"],
      'base-uri': ["'self'"],
      'connect-src': ["'self'"],
      'font-src': ["'self'", 'https://fonts.gstatic.com'],
      'form-action': ["'self'"],
      'frame-ancestors': ["'none'"],
      'img-src': ["'self'", 'https://images.unsplash.com', 'data:'],
      'object-src': ["'none'"],
      'script-src': ["'self'"],
      'style-src': ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
    },
  },
}));
app.use(express.json({ limit: '20kb' }));
app.use(express.urlencoded({ extended: false, limit: '20kb' }));
app.use(cookieParser());

app.get('/api/health', (_request, response) => {
  const ready = mongoose.connection.readyState === 1;
  response.status(ready ? 200 : 503).json({
    status: ready ? 'ok' : 'unavailable',
    database: ready ? 'connected' : 'disconnected',
  });
});

app.get('/api/offers', (_request, response) => response.json({ offers: CARD_OFFERS }));
app.get('/api/support', (_request, response) => response.json({ email: process.env.SUPPORT_EMAIL?.trim() || null }));
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use(express.static(path.join(__dirname, 'public')));

app.get('/product/:slug', (_request, response) => response.sendFile(path.join(__dirname, 'public', 'product.html')));
app.get(['/login', '/register'], (_request, response) => response.sendFile(path.join(__dirname, 'public', 'account.html')));
app.get('/orders', (_request, response) => response.sendFile(path.join(__dirname, 'public', 'orders.html')));
app.get('/cart', (_request, response) => response.sendFile(path.join(__dirname, 'public', 'cart.html')));
app.get('/offers', (_request, response) => response.sendFile(path.join(__dirname, 'public', 'offers.html')));

app.use('/api', (_request, response) => response.status(404).json({ error: 'API route not found.' }));
app.use((error, _request, response, _next) => {
  if (response.headersSent) return;
  const status = error.status || 500;
  if (status >= 500) console.error(error);
  response.status(status).json({ error: status >= 500 ? 'Something went wrong. Please try again.' : error.message });
});

module.exports = app;