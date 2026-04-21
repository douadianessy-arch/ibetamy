# 🚕 Mali Taxi - Plateforme de Réservation

Une application web complète pour réserver des taxis et motos-taxis au Mali avec système de paiement flexible et gestion dynamique des prix.

## 🌟 Fonctionnalités

### Côté Client 👤
- **Créer une réservation** avec localisation départ/arrivée
- **Choisir le type** de véhicule (Taxi 5000 XOF / Moto-taxi 2500 XOF)
- **Ajuster les prix** dynamiquement (±20% du prix de base)
- **Choisir le paiement**:
  - 💳 Carte bancaire
  - 📱 Orange Money
  - 💵 Espèces
- **Voir les chauffeurs** en temps réel
- **Historique des réservations**

### Côté Chauffeur 🚗
- **Mode en ligne/hors ligne**
- **Voir les commandes disponibles** avec info client
- **Accepter ou refuser** les commandes
- **Ajuster les prix** avant acceptation
- **Gérer les revenus** par commande
- **Historique des commandes acceptées**

### Sécurité 🔐
- Authentification JWT
- Hachage des mots de passe (bcrypt)
- Validation des entrées
- CORS configuré
- Rate limiting sur les connexions

## 🚀 Installation

### Prérequis
- Node.js 16+
- npm

### Étapes

1. **Aller dans le dossier du projet**
```bash
cd ~/mall-taxi-app
```

2. **Installer les dépendances du backend**
```bash
cd backend
npm install
```

3. **Installer les dépendances du frontend**
```bash
cd ../frontend
npm install
```

## 🏃 Démarrage

### Option 1: Deux terminaux (Recommandé)

**Terminal 1 - Backend:**
```bash
cd ~/mall-taxi-app/backend
npm run dev
```
Le backend démarre sur `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
cd ~/mall-taxi-app/frontend
npm run dev
```
Le frontend démarre sur `http://localhost:3000`

### Option 2: Un seul terminal avec background
```bash
cd ~/mall-taxi-app/backend && npm run dev &
cd ../frontend && npm run dev
```

## 🧪 Tester l'Application

### 1. Créer un compte Client
- Aller sur `http://localhost:3000`
- Cliquer "S'inscrire"
- Choisir "Client - Je veux réserver"
- Remplir les infos: email, nom, téléphone, mot de passe

### 2. Créer une Réservation
- Entrer localisation départ/arrivée
- Choisir type de véhicule
- Cliquer "Réserver maintenant"

### 3. Ajuster le Prix
- Utiliser le curseur pour ajuster ±20%
- Voir le prix final à jour

### 4. Payer
- Cliquer "Payer maintenant"
- Choisir le mode de paiement:
  
  **Carte Bancaire (test):**
  - Format: `1234-5678-9012-3456`
  - Expiry: `12/25`
  - CVV: `123`
  
  **Orange Money (test):**
  - Téléphone: `6XXXXXXXX` ou `7XXXXXXXX`
  - PIN: `1234`
  
  **Espèces:**
  - Paiement directement au chauffeur

### 5. Créer un compte Chauffeur
- Se déconnecter
- Cliquer "S'inscrire"
- Choisir "Chauffeur - Je veux travailler"
- Remplir les infos

### 6. Accepter une Commande
- Cliquer "EN LIGNE" pour devenir actif
- Voir la commande en attente
- Ajuster votre prix si désiré
- Cliquer "Accepter"

## 📱 Endpoints API

### Auth
- `POST /api/auth/signup` - Créer un compte
- `POST /api/auth/login` - Se connecter

### Réservations
- `GET /api/bookings/` - Mes réservations
- `POST /api/bookings/` - Créer une réservation
- `PATCH /api/bookings/:id/price` - Ajuster le prix
- `GET /api/bookings/available` - Commandes disponibles

### Chauffeurs
- `GET /api/drivers/available-bookings` - Commandes dispo
- `GET /api/drivers/my-bookings` - Mes commandes
- `POST /api/drivers/:bookingId/accept` - Accepter
- `POST /api/drivers/:bookingId/decline` - Refuser
- `POST /api/drivers/online` - En ligne
- `POST /api/drivers/offline` - Hors ligne

### Paiements
- `POST /api/payments/process` - Traiter paiement
- `GET /api/payments/methods` - Méthodes dispo

## 🗄️ Base de Données

L'application utilise **SQLite** avec les tables:
- `users` - Comptes clients et chauffeurs
- `drivers` - Infos chauffeurs
- `bookings` - Réservations
- `payments` - Historique paiements

## 🔧 Configuration

Le fichier `.env` contient:
```
BACKEND_PORT=5000
FRONTEND_PORT=3000
JWT_SECRET=your-secret-key-malitaxi-2024
NODE_ENV=development
```

⚠️ **Important**: Changez le `JWT_SECRET` en production!

## 📝 Structure des Données

### Booking
```json
{
  "id": 1,
  "client_id": 1,
  "driver_id": 2,
  "departure_location": "Aéroport",
  "arrival_location": "Hôtel",
  "vehicle_type": "taxi",
  "base_price": 5000,
  "final_price": 5500,
  "client_price_adjustment": 500,
  "driver_price_adjustment": 0,
  "payment_method": "card",
  "status": "confirmed"
}
```

### Payment
```json
{
  "id": 1,
  "booking_id": 1,
  "amount": 5500,
  "method": "card",
  "status": "completed"
}
```

## 🐛 Troubleshooting

### "Cannot find module 'express'"
```bash
cd backend && npm install
```

### Port 5000 ou 3000 déjà utilisé
Modifier dans `vite.config.js` (frontend) ou `server.js` (backend)

### Database lock error
Supprimer `backend/data.db` et relancer

### Paiement ne fonctionne pas
Vérifier le format des données de paiement:
- Carte: `XXXX-XXXX-XXXX-XXXX`
- Orange Money: `6XXXXXXXX` ou `7XXXXXXXX`

## 📊 Flux Complet

```
Client: Signup → Booking → Adjust Price → Payment → Confirmed
                    ↓
Driver: Signup → Online → Accept → See Booking → Revenue
```

## 🎯 Prochaines Améliorations
- Intégration Orange Money réelle
- Géolocalisation avec Google Maps
- Système d'évaluation
- Historique et statistiques
- Notifications push
- Mode sombre
- Multilingue (français/bambara)

## 📄 Licence
MIT

## 👨‍💼 Support
Pour toute question ou bug, consultez la documentation de l'API.

**Bon développement! 🚀**
