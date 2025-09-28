require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const itemsRoutes = require('./routes/items');
const scansRoutes = require('./routes/scans');
const profileRoutes = require('./routes/profile');

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

const PORT = process.env.PORT || 4000;
const MONGO = process.env.MONGO_URI || 'mongodb://localhost:27017/veridian_db';
connectDB(MONGO);

app.get('/', (req, res) => res.send('Veridian backend is running'));

app.use('/api/auth', authRoutes);
app.use('/api/items', itemsRoutes);
app.use('/api/scans', scansRoutes);
app.use('/api/profile', profileRoutes);

// webhook endpoint for Snap AR
app.post('/webhook/snapar', async (req, res) => {
  if (process.env.SNAPAR_WEBHOOK_SECRET) {
    const secretHeader = req.headers['x-snapar-secret'];
    if (!secretHeader || secretHeader !== process.env.SNAPAR_WEBHOOK_SECRET) {
      return res.status(401).json({ message: 'Invalid webhook secret' });
    }
  }
  // Expected payload: { userEmail, itemData, price, carbon }
  // TODO: map to user and create Scan record
  console.log('SnapAR webhook received:', req.body && Object.keys(req.body).length ? 'payload' : 'empty');
  return res.json({ ok: true });
});

app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
