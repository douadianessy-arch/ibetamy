import { useState } from 'react';

function PaymentModal({ isOpen, booking, onClose, onPayment }) {
  const [method, setMethod] = useState('card');
  const [loading, setLoading] = useState(false);
  const [paymentData, setPaymentData] = useState({
    cardNumber: '',
    expiry: '',
    cvv: '',
    phone: '',
    pin: ''
  });

  const handlePaymentChange = (e) => {
    setPaymentData({ ...paymentData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await onPayment(booking.id, method, paymentData);
      setPaymentData({
        cardNumber: '',
        expiry: '',
        cvv: '',
        phone: '',
        pin: ''
      });
    } catch (err) {
      console.error('Payment error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`modal ${isOpen ? 'active' : ''}`}>
      <div className="modal-content">
        <span className="modal-close" onClick={onClose}>&times;</span>

        <div className="modal-header">💳 Paiement - {booking?.final_price} XOF</div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Choisissez votre mode de paiement</label>
            <div className="payment-methods">
              <div
                className={`payment-option ${method === 'card' ? 'selected' : ''}`}
                onClick={() => setMethod('card')}
              >
                <div className="payment-option-icon">💳</div>
                <div className="payment-option-name">Carte Bancaire</div>
              </div>

              <div
                className={`payment-option ${method === 'orange_money' ? 'selected' : ''}`}
                onClick={() => setMethod('orange_money')}
              >
                <div className="payment-option-icon">📱</div>
                <div className="payment-option-name">Orange Money</div>
              </div>

              <div
                className={`payment-option ${method === 'cash' ? 'selected' : ''}`}
                onClick={() => setMethod('cash')}
              >
                <div className="payment-option-icon">💵</div>
                <div className="payment-option-name">Espèces</div>
              </div>
            </div>
          </div>

          {method === 'card' && (
            <>
              <div className="form-group">
                <label>Numéro de carte (Format: XXXX-XXXX-XXXX-XXXX)</label>
                <input
                  type="text"
                  name="cardNumber"
                  className="input-field"
                  placeholder="1234-5678-9012-3456"
                  value={paymentData.cardNumber}
                  onChange={handlePaymentChange}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group">
                  <label>Date d'expiration</label>
                  <input
                    type="text"
                    name="expiry"
                    className="input-field"
                    placeholder="MM/YY"
                    value={paymentData.expiry}
                    onChange={handlePaymentChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label>CVV</label>
                  <input
                    type="text"
                    name="cvv"
                    className="input-field"
                    placeholder="123"
                    value={paymentData.cvv}
                    onChange={handlePaymentChange}
                    required
                  />
                </div>
              </div>
            </>
          )}

          {method === 'orange_money' && (
            <>
              <div className="form-group">
                <label>Numéro de téléphone Orange Money</label>
                <input
                  type="tel"
                  name="phone"
                  className="input-field"
                  placeholder="6XXXXXXXX ou 7XXXXXXXX"
                  value={paymentData.phone}
                  onChange={handlePaymentChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Code PIN (4 chiffres)</label>
                <input
                  type="password"
                  name="pin"
                  className="input-field"
                  placeholder="••••"
                  maxLength="4"
                  value={paymentData.pin}
                  onChange={handlePaymentChange}
                  required
                />
              </div>
            </>
          )}

          {method === 'cash' && (
            <div className="alert alert-info">
              💵 Vous paierez en espèces directement au chauffeur à la fin de la course.
            </div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Annuler
            </button>

            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? '⏳ Traitement...' : '✅ Confirmer le paiement'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PaymentModal;
