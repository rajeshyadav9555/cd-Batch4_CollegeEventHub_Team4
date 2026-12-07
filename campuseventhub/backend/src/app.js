const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { connectDB } = require('./config/database');
const getJwtSecret = require('./config/jwt');
const authRoutes = require('./routes/auth');
const eventRoutes = require('./routes/events');
const registrationRoutes = require('./routes/registrations');
const feedbackRoutes = require('./routes/feedback');

const app = express();
const isProduction = process.env.NODE_ENV === 'production';
const corsOrigin = process.env.CORS_ORIGIN || (isProduction ? undefined : 'http://localhost:5173');

if (isProduction) {
  getJwtSecret();
  if (!corsOrigin) {
    throw new Error('Set CORS_ORIGIN to the deployed frontend origin');
  }
}

app.use(cors({
  origin: corsOrigin,
  credentials: true
}));
app.use(express.json());
app.use('/api', async (req, res, next) => {
  try {
    await connectDB();
  } catch (err) {
    console.error('MongoDB request connection failed:', err.message);
    return res.status(503).json({ message: 'Database unavailable' });
  }
  next();
});

app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/registrations', registrationRoutes);
app.use('/api/feedback', feedbackRoutes);

app.get('/', (req, res) => res.json({ message: 'CampusEventHub API' }));

module.exports = app;
