import { useState, useEffect } from 'react';
import axios from 'axios';

function DriverApp({ user, onLogout }) {
  const [availableBookings, setAvailableBookings] = useState([]);
  const [myBookings, setMyBookings] = useState([]);
  const [isOnline, setIsOnline] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [activeTab, setActiveTab] = useState('available');
  const [priceAdjustments, setPriceAdjustments] = useState({});

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  const fetchData = async () => {
    try {
      const [available, my] = await Promise.all([
        axios.get('/api/drivers/available-bookings', { headers }),
        axios.get('/api/drivers/my-bookings', { headers })
      ]);
      setAvailableBookings(available.data);
      setMyBookings(my.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setLoading(false);
    }
  };

  const toggleOnline = async () => {
    try {
      const endpoint = isOnline ? '/api/drivers/offline' : '/api/drivers/online';
      await axios.post(endpoint, {}, { headers });
      setIsOnline(!isOnline);
      setMessage(`✅ Vous êtes maintenant ${!isOnline ? 'HORS LIGNE' : 'EN LIGNE'}`);
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage('❌ Erreur: ' + err.response?.data?.error);
    }
  };

  const handleAcceptBooking = async (bookingId) => {
    try {
      const adjustment = priceAdjustments[bookingId] || 0;
      await axios.post(
        `/api/drivers/${bookingId}/accept`,
        { priceAdjustment: adjustment },
        { headers }
      );
      setMessage('✅ Commande acceptée !');
      setPriceAdjustments(prev => {
        const newAdj = { ...prev };
        delete newAdj[bookingId];
        return newAdj;
      });
      fetchData();
      setTimeout(() => setMessage(''), 2000);
    } catch (err) {
      setMessage('❌ Erreur: ' + err.response?.data?.error);
    }
  };

  const handleDeclineBooking = async (bookingId) => {
    try {
      await axios.post(
        `/api/drivers/${bookingId}/decline`,
        {},
        { headers }
      );
      setMessage('✅ Commande refusée');
      fetchData();
    } catch (err) {
      setMessage('❌ Erreur: ' + err.response?.data?.error);
    }
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🚗 Mali Taxi - Chauffeur</h1>
        <div>
          <button
            className={`btn ${isOnline ? 'btn-success' : 'btn-secondary'}`}
            onClick={toggleOnline}
            style={{ marginRight: '20px' }}
          >
            {isOnline ? '🟢 EN LIGNE' : '⭕ HORS LIGNE'}
          </button>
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

      {!isOnline && (
        <div className="alert alert-info" style={{ marginBottom: '20px' }}>
          ⭕ Vous êtes hors ligne. Cliquez sur "EN LIGNE" pour recevoir des commandes.
        </div>
      )}

      <div className="tabs">
        <button
          className={`tab-btn ${activeTab === 'available' ? 'active' : ''}`}
          onClick={() => setActiveTab('available')}
        >
          📬 Commandes disponibles ({availableBookings.length})
        </button>
        <button
          className={`tab-btn ${activeTab === 'my-bookings' ? 'active' : ''}`}
          onClick={() => setActiveTab('my-bookings')}
        >
          ✅ Mes commandes ({myBookings.length})
        </button>
      </div>

      {activeTab === 'available' && (
        <div className="card">
          {loading ? (
            <p>Chargement des commandes...</p>
          ) : availableBookings.length === 0 ? (
            <p style={{ color: '#999' }}>Aucune commande disponible pour le moment</p>
          ) : (
            <div className="booking-grid">
              {availableBookings.map((booking) => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-header">
                    <span>Commande #{booking.id}</span>
                    <span className="status-badge status-pending">⏳ Disponible</span>
                  </div>

                  <div className="booking-info">
                    <div>
                      <strong>👤 Client:</strong> {booking.client_name}
                    </div>
                    <div style={{ marginTop: '8px' }}>
                      <strong>📞 Téléphone:</strong> {booking.client_phone}
                    </div>
                    <div style={{ marginTop: '8px' }}>
                      <strong>🚗 Type:</strong> {booking.vehicle_type === 'moto-taxi' ? '🏍️' : '🚕'} {booking.vehicle_type}
                    </div>
                    <div style={{ marginTop: '8px' }}>
                      <strong>📍 De:</strong> {booking.departure_location}
                    </div>
                    <div style={{ marginTop: '8px' }}>
                      <strong>🎯 À:</strong> {booking.arrival_location}
                    </div>
                  </div>

                  <div className="price-section">
                    <div className="price-row">
                      <span>Prix client:</span>
                      <span>{booking.final_price} XOF</span>
                    </div>
                  </div>

                  <div className="slider-container">
                    <label>
                      💰 Votre prix ({priceAdjustments[booking.id] || 0 > 0 ? '+' : ''}{priceAdjustments[booking.id] || 0} XOF)
                    </label>
                    <input
                      type="range"
                      min={-booking.base_price * 0.2}
                      max={booking.base_price * 0.2}
                      step={100}
                      defaultValue={0}
                      onChange={(e) => setPriceAdjustments({
                        ...priceAdjustments,
                        [booking.id]: parseFloat(e.target.value)
                      })}
                    />
                    <div className="adjustment-info">
                      Final: {booking.final_price + (priceAdjustments[booking.id] || 0)} XOF
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '15px' }}>
                    <button
                      className="btn btn-danger"
                      onClick={() => handleDeclineBooking(booking.id)}
                    >
                      ❌ Refuser
                    </button>
                    <button
                      className="btn btn-success"
                      onClick={() => handleAcceptBooking(booking.id)}
                    >
                      ✅ Accepter
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {activeTab === 'my-bookings' && (
        <div className="card">
          {loading ? (
            <p>Chargement...</p>
          ) : myBookings.length === 0 ? (
            <p style={{ color: '#999' }}>Vous n'avez pas encore accepté de commande</p>
          ) : (
            <div className="booking-grid">
              {myBookings.map((booking) => (
                <div key={booking.id} className="booking-card">
                  <div className="booking-header">
                    <span>Commande #{booking.id}</span>
                    <span className="status-badge status-accepted">✅ Acceptée</span>
                  </div>

                  <div className="booking-info">
                    <div>
                      <strong>👤 Client:</strong> {booking.client_name}
                    </div>
                    <div style={{ marginTop: '8px' }}>
                      <strong>📍 De:</strong> {booking.departure_location}
                    </div>
                    <div style={{ marginTop: '8px' }}>
                      <strong>🎯 À:</strong> {booking.arrival_location}
                    </div>
                  </div>

                  <div className="price-section">
                    <div className="price-row final-price">
                      <span>Vos revenus:</span>
                      <span>{booking.final_price + (booking.driver_price_adjustment || 0)} XOF</span>
                    </div>
                  </div>

                  <div className="alert alert-info">
                    👍 Client confirmé le paiement
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default DriverApp;
