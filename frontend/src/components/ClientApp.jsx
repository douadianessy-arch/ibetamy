import { useState, useEffect } from 'react';
import axios from 'axios';
import BookingForm from './BookingForm';
import BookingsList from './BookingsList';
import PaymentModal from './PaymentModal';

function ClientApp({ user, onLogout }) {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentModal, setPaymentModal] = useState(false);
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    fetchBookings();
    const interval = setInterval(fetchBookings, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('/api/bookings/', { headers });
      setBookings(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching bookings:', err);
      setLoading(false);
    }
  };

  const handleBookingCreated = (newBooking) => {
    setBookings([newBooking, ...bookings]);
    setMessage('✅ Réservation créée ! Ajustez le prix si vous le souhaitez.');
    setTimeout(() => setMessage(''), 3000);
  };

  const handlePriceAdjustment = async (bookingId, adjustment) => {
    try {
      const response = await axios.patch(
        `/api/bookings/${bookingId}/price`,
        { priceAdjustment: adjustment },
        { headers }
      );
      setBookings(bookings.map(b => b.id === bookingId ? response.data : b));
      setMessage('✅ Prix ajusté');
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage('❌ Erreur: ' + err.response?.data?.error);
    }
  };

  const handlePayment = async (bookingId, method, paymentData) => {
    try {
      const booking = bookings.find(b => b.id === bookingId);
      await axios.post(
        '/api/payments/process',
        {
          bookingId,
          method,
          paymentData,
          amount: booking.final_price
        },
        { headers }
      );
      setMessage('✅ Paiement accepté ! Un chauffeur arrivera bientôt.');
      setPaymentModal(false);
      setTimeout(() => fetchBookings(), 1000);
    } catch (err) {
      setMessage('❌ Paiement échoué: ' + err.response?.data?.error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🚕 Mali Taxi - Client</h1>
        <div>
          <span style={{ marginRight: '20px', fontWeight: '600' }}>
            👤 {user.name}
          </span>
          <button className="logout-btn" onClick={onLogout}>
            Déconnexion
          </button>
        </div>
      </div>

      {message && (
        <div
          className={message.includes('❌') ? 'error' : 'success'}
          style={{ marginBottom: '20px' }}
        >
          {message}
        </div>
      )}

      <div className="card">
        <h2>📍 Nouvelle Réservation</h2>
        <BookingForm onBookingCreated={handleBookingCreated} />
      </div>

      <div className="card">
        <h2>📋 Mes Réservations ({bookings.length})</h2>
        {loading ? (
          <p>Chargement...</p>
        ) : bookings.length === 0 ? (
          <p style={{ color: '#999' }}>Aucune réservation pour le moment</p>
        ) : (
          <BookingsList
            bookings={bookings}
            onSelectBooking={setSelectedBooking}
            onPriceAdjustment={handlePriceAdjustment}
            onPayment={() => setPaymentModal(true)}
            selectedBookingId={selectedBooking?.id}
          />
        )}
      </div>

      {selectedBooking && (
        <PaymentModal
          isOpen={paymentModal}
          booking={selectedBooking}
          onClose={() => setPaymentModal(false)}
          onPayment={handlePayment}
        />
      )}
    </div>
  );
}

export default ClientApp;
