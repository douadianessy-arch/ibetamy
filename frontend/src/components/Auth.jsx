import { useState } from 'react';
import axios from 'axios';

function Auth({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [role, setRole] = useState('client');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    phone: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const endpoint = isSignup ? '/api/auth/signup' : '/api/auth/login';
      const data = isSignup
        ? { ...formData, role }
        : { email: formData.email, password: formData.password };

      const response = await axios.post(endpoint, data);
      onLogin(response.data.user, response.data.token);
    } catch (err) {
      setError(err.response?.data?.error || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div className="auth-container">
        <div className="auth-form">
          <h2>{isSignup ? '📝 Inscription' : '🔐 Connexion'}</h2>

          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <>
                <div className="form-group">
                  <label>Qui êtes-vous ?</label>
                  <select
                    className="input-field"
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                  >
                    <option value="client">Client - Je veux réserver</option>
                    <option value="driver">Chauffeur - Je veux travailler</option>
                  </select>
                </div>
              </>
            )}

            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                name="email"
                className="input-field"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            {isSignup && (
              <div className="form-group">
                <label>Nom complet</label>
                <input
                  type="text"
                  name="name"
                  className="input-field"
                  placeholder="Votre nom"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            {isSignup && (
              <div className="form-group">
                <label>Téléphone</label>
                <input
                  type="tel"
                  name="phone"
                  className="input-field"
                  placeholder="+223 XXXXXXXX"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                />
              </div>
            )}

            <div className="form-group">
              <label>Mot de passe</label>
              <input
                type="password"
                name="password"
                className="input-field"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%' }}
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="loading"></span> Chargement...
                </>
              ) : isSignup ? (
                'Créer un compte'
              ) : (
                'Se connecter'
              )}
            </button>
          </form>

          <div className="toggle-auth">
            {isSignup ? (
              <>
                Vous avez déjà un compte ?{' '}
                <button onClick={() => setIsSignup(false)}>Se connecter</button>
              </>
            ) : (
              <>
                Pas encore inscrit ?{' '}
                <button onClick={() => setIsSignup(true)}>S'inscrire</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;
