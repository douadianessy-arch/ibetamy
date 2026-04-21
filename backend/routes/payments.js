import express from 'express';
import { verifyToken } from '../middleware/auth.js';
import { dbRun, dbGet } from '../config/database.js';

const router = express.Router();

// Mock payment validation
const validatePayment = (method, paymentData) => {
  switch (method) {
    case 'card':
      // Simple card validation
      return /^\d{4}-\d{4}-\d{4}-\d{4}$/.test(paymentData.cardNumber) &&
             paymentData.cvv && paymentData.cvv.length === 3;
    case 'orange_money':
      // Orange Money: validate phone + PIN
      return paymentData.phone && paymentData.phone.match(/^(6|7)\d{7}$/) &&
             paymentData.pin && paymentData.pin.length === 4;
    case 'cash':
      // Cash payment always valid
      return true;
    default:
      return false;
  }
};

router.post('/process', verifyToken, async (req, res) => {
  try {
    const { bookingId, method, paymentData, amount } = req.body;

    const booking = await dbGet('SELECT * FROM bookings WHERE id = ?', [bookingId]);
    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    // Validate payment
    if (!validatePayment(method, paymentData)) {
      return res.status(400).json({ error: 'Invalid payment data' });
    }

    // Create payment record
    const paymentResult = await dbRun(
      `INSERT INTO payments (booking_id, amount, method, status)
       VALUES (?, ?, ?, ?)`,
      [bookingId, amount || booking.final_price, method, 'completed']
    );

    // Update booking status
    await dbRun(
      'UPDATE bookings SET status = ?, payment_method = ? WHERE id = ?',
      ['confirmed', method, bookingId]
    );

    const payment = await dbGet('SELECT * FROM payments WHERE id = ?', [paymentResult.lastID]);
    res.json({
      payment,
      message: `Payment of ${amount || booking.final_price} XOF received via ${method}`,
      transactionId: `TXN-${Date.now()}`
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/methods', (req, res) => {
  res.json({
    methods: [
      {
        id: 'card',
        name: 'Carte Bancaire',
        icon: '💳',
        fields: ['cardNumber', 'expiry', 'cvv']
      },
      {
        id: 'orange_money',
        name: 'Orange Money',
        icon: '📱',
        fields: ['phone', 'pin']
      },
      {
        id: 'cash',
        name: 'Espèces',
        icon: '💵',
        fields: []
      }
    ]
  });
});

export default router;
