import { useState } from 'react';

function BookingsList({
  bookings,
  onSelectBooking,
  onPriceAdjustment,
  onPayment,
  selectedBookingId
}) {
  const getStatusColor = (status) => {
    const colors = {
      pending: 'status-pending',
      accepted: 'status-accepted',
      confirmed: 'status-confirmed',
      declined: 'status-declined'
    };
    return colors[status] || 'status-pending';
  };

  const getStatusLabel = (status) => {
    const labels = {
      pending: '⏳ En attente',
      accepted: '✅ Acceptée',
      confirmed: '🎉 Confirmée',
      declined: '❌ Refusée'
    };
    return labels[status] || status;
  };

  return (
    <div className="booking-grid">
      {bookings.map((booking) => (
        <div key={booking.id} className="booking-card">
          <div className="booking-header">
            <span>Réservation #{booking.id}</span>
            <span className={`status-badge ${getStatusColor(booking.status)}`}>
              {getStatusLabel(booking.status)}
            </span>
          </div>

          <div className="booking-info">
            <div>
              <strong>🚗 Type:</strong> {booking.vehicle_type === 'moto-taxi' ? '🏍️' : '🚕'} {booking.vehicle_type}
            </div>
            <div style={{ marginTop: '8px' }}>
              <strong>📍 De:</strong> {booking.departure_location}
            </div>
            <div style={{ marginTop: '8px' }}>
              <strong>🎯 À:</strong> {booking.arrival_location}
            </div>
            {booking.driver_name && (
              <div style={{ marginTop: '8px' }}>
                <strong>👨‍✈️ Chauffeur:</strong> {booking.driver_name}
              </div>
            )}
          </div>

          <div className="price-section">
            <div className="price-row">
              <span>Prix de base:</span>
              <span>{booking.base_price} XOF</span>
            </div>
            <div className="price-row">
              <span>Ajustement:</span>
              <span style={{ color: booking.client_price_adjustment > 0 ? '#dc3545' : '#28a745' }}>
                {booking.client_price_adjustment > 0 ? '+' : ''}{booking.client_price_adjustment} XOF
              </span>
            </div>
            <div className="price-row final-price">
              <span>Total:</span>
              <span>{booking.final_price} XOF</span>
            </div>
          </div>

          {booking.status === 'pending' && !booking.driver_id && (
            <>
              <div className="slider-container">
                <label>💰 Ajuster le prix ({booking.final_price} XOF)</label>
                <input
                  type="range"
                  min={-booking.base_price * 0.2}
                  max={booking.base_price * 0.2}
                  step={100}
                  defaultValue={booking.client_price_adjustment || 0}
                  onChange={(e) =>
                    onPriceAdjustment(booking.id, parseFloat(e.target.value))
                  }
                />
                <div className="adjustment-info">
                  Vous pouvez ajuster ±20% du prix
                </div>
              </div>

              <button
                className="btn btn-primary"
                style={{ width: '100%', marginTop: '15px' }}
                onClick={() => {
                  onSelectBooking(booking);
                  onPayment();
                }}
              >
                💳 Payer maintenant
              </button>
            </>
          )}

          {booking.status === 'confirmed' && (
            <div className="alert alert-info">
              ✅ Paiement confirmé ! Votre chauffeur arrive.
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default BookingsList;
