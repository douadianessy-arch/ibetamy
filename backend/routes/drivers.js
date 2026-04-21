import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import { dbRun, dbGet, dbAll } from '../config/database.js';

const router = express.Router();

router.get('/available-bookings', verifyToken, async (req, res) => {
  try {
    const bookings = await dbAll(
      `SELECT b.*, u.name as client_name, u.phone as client_phone
       FROM bookings b
       JOIN users u ON b.client_id = u.id
       WHERE b.status = 'pending' AND b.driver_id IS NULL
       ORDER BY b.created_at ASC`,
      []
    );
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:bookingId/accept', verifyToken, async (req, res) => {
  try {
    const { priceAdjustment } = req.body || {};

    const booking = await dbGet('SELECT * FROM bookings WHERE id = ?', [req.params.bookingId]);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const driver = await dbGet('SELECT id FROM drivers WHERE user_id = ?', [req.user.id]);
    if (!driver) {
      return res.status(400).json({ error: 'User is not a driver' });
    }

    let finalPrice = booking.final_price;
    if (priceAdjustment !== undefined) {
      const maxAdjustment = booking.base_price * 0.2;
      const adjustment = Math.max(-maxAdjustment, Math.min(maxAdjustment, priceAdjustment));
      finalPrice = booking.final_price + adjustment;
    }

    await dbRun(
      `UPDATE bookings
       SET driver_id = ?, status = 'accepted', final_price = ?, driver_price_adjustment = ?
       WHERE id = ?`,
      [driver.id, finalPrice, priceAdjustment || 0, req.params.bookingId]
    );

    const updated = await dbGet('SELECT * FROM bookings WHERE id = ?', [req.params.bookingId]);
    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/:bookingId/decline', verifyToken, async (req, res) => {
  try {
    const booking = await dbGet('SELECT * FROM bookings WHERE id = ?', [req.params.bookingId]);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    await dbRun(
      'UPDATE bookings SET status = ? WHERE id = ?',
      ['declined', req.params.bookingId]
    );

    res.json({ message: 'Booking declined' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/my-bookings', verifyToken, async (req, res) => {
  try {
    const driver = await dbGet('SELECT id FROM drivers WHERE user_id = ?', [req.user.id]);
    if (!driver) {
      return res.status(400).json({ error: 'User is not a driver' });
    }

    const bookings = await dbAll(
      `SELECT b.*, u.name as client_name FROM bookings b
       JOIN users u ON b.client_id = u.id
       WHERE b.driver_id = ?
       ORDER BY b.created_at DESC`,
      [driver.id]
    );
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/online', verifyToken, async (req, res) => {
  try {
    const driver = await dbGet('SELECT id FROM drivers WHERE user_id = ?', [req.user.id]);
    if (!driver) {
      return res.status(400).json({ error: 'User is not a driver' });
    }

    await dbRun('UPDATE drivers SET is_online = 1 WHERE id = ?', [driver.id]);
    res.json({ message: 'Driver is now online' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/offline', verifyToken, async (req, res) => {
  try {
    const driver = await dbGet('SELECT id FROM drivers WHERE user_id = ?', [req.user.id]);
    if (!driver) {
      return res.status(400).json({ error: 'User is not a driver' });
    }

    await dbRun('UPDATE drivers SET is_online = 0 WHERE id = ?', [driver.id]);
    res.json({ message: 'Driver is now offline' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
