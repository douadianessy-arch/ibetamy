import { useState } from 'react';
import axios from 'axios';

function BookingForm({ onBookingCreated }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    departure_location: '',
    arrival_location: '',
    vehicle_type: 'taxi'
  });

  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await axios.post('/api/bookings/', formData, { headers });
      onBookingCreated(response.data);
      setFormData({
        departure_location: '',
        arrival_location: '',
        vehicle_type: 'taxi'
      });
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de la réservation');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <div className="error">{error}</div>}

      <div className="form-group">
        <label>📍 Localisation de départ</label>
        <input
          type="text"
          name="departure_location"
          className="input-field"
          placeholder="Ex: Aéroport de Bamako"
          value={formData.departure_location}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>🎯 Localisation d'arrivée</label>
        <input
          type="text"
          name="arrival_location"
          className="input-field"
          placeholder="Ex: Hôtel Majestic"
          value={formData.arrival_location}
          onChange={handleChange}
          required
        />
      </div>

      <div className="form-group">
        <label>🚗 Type de véhicule</label>
        <select
          name="vehicle_type"
          className="input-field"
          value={formData.vehicle_type}
          onChange={handleChange}
        >
          <option value="taxi">🚕 Taxi (5000 XOF)</option>
          <option value="moto-taxi">🏍️ Moto-Taxi (2500 XOF)</option>
        </select>
      </div>

      <button
        type="submit"
        className="btn btn-primary"
        style={{ width: '100%' }}
        disabled={loading}
      >
        {loading ? '⏳ Réservation en cours...' : '✅ Réserver maintenant'}
      </button>
    </form>
  );
}

export default BookingForm;
