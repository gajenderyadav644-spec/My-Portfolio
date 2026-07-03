require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const contactRoutes = require('./routes/contact');

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gajender-portfolio';
const CLIENT_ORIGIN = (process.env.CLIENT_ORIGIN || '*')
  .split(',')
  .map((o) => o.trim());

// ---- Middleware ----
app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ---- Routes ----
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Gajender Kumar portfolio API is running.' });
});

app.use('/api/contact', contactRoutes);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Route not found.' });
});

// ---- Start server after DB connects ----
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('MongoDB connected');
    app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('MongoDB connection failed:', err.message);
    console.error('Tip: make sure MongoDB is running locally, or set MONGO_URI in .env to an Atlas connection string.');
    process.exit(1);
  });
