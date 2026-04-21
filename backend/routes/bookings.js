import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import { dbRun, dbGet, dbAll } from '../config/database.js';

const router = express.Router();

const calculatePrice = (vehicleType) => {
  const basePrices = { taxi: 5000, 'moto-taxi': 2500 };
  return basePrices[vehicleType] || 5000;
};

router.post('/', verifyToken, async (req, res) => {
  try {
    const { departure_location, arrival_location, vehicle_type } = req.body;

    if (!departure_location || !arrival_location || !vehicle_type) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const base_price = calculatePrice(vehicle_type);

    const result = await dbRun(
      `INSERT INTO bookings
       (client_id, departure_location, arrival_location, vehicle_type, base_price, final_price, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [req.user.id, departure_location, arrival_location, vehicle_type, base_price, base_price, 'pending']
    );

    const booking = await dbGet('SELECT * FROM bookings WHERE id = ?', [result.lastID]);
    res.json(booking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/', verifyToken, async (req, res) => {
  try {
    const bookings = await dbAll(
      `SELECT b.*, u.name as driver_name FROM bookings b
       LEFT JOIN users u ON b.driver_id = u.id
       WHERE b.client_id = ?
       ORDER BY b.created_at DESC`,
      [req.user.id]
    );
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/available', verifyToken, async (req, res) => {
  try {
    const bookings = await dbAll(
      `SELECT b.*, u.name as client_name, u.phone as client_phone
       FROM bookings b
       JOIN users u ON b.client_id = u.id
       WHERE b.status = 'pending' AND b.driver_id IS NULL
       ORDER BY b.created_at ASC`
    );
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.patch('/:id/price', verifyToken, async (req, res) => {
  try {
    const { priceAdjustment } = req.body;

    const booking = await dbGet('SELECT * FROM bookings WHERE id = ?', [req.params.id]);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const maxAdjustment = booking.base_price * 0.2;
    const adjustment = Math.max(-maxAdjustment, Math.min(maxAdjustment, priceAdjustment));
    const finalPrice = booking.base_price + adjustment;

    await dbRun(
      'UPDATE bookings SET final_price = ?, client_price_adjustment = ? WHERE id = ?',
      [finalPrice, adjustment, req.params.id]
    );

    const updated = await dbGet('SELECT * FROM bookings WHERE id = ?', [req.params.id]);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
