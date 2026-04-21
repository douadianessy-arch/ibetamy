import express from 'express';
import cors from 'cors';
import sqlite3 from 'sqlite3';
import authRoutes from './routes/auth.js';
import bookingRoutes from './routes/bookings.js';
import driverRoutes from './routes/drivers.js';
import paymentRoutes from './routes/payments.js';
import { initDB } from './config/database.js';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

initDB();

app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/drivers', driverRoutes);
app.use('/api/payments', paymentRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', time: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`🚕 Backend running on http://localhost:${PORT}`);
});
