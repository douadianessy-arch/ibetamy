# Ikawari — Transferts d'argent et de crédit vers le Mali

Plateforme fintech moderne pour l'envoi d'argent et de crédit mobile vers le Mali,
avec intégration **Orange Money**, paiements **Visa / Mastercard** via **Stripe**,
et des frais fixes compétitifs de **1 € par transaction**.

---

## Stack technique

- **Frontend** : Next.js 14 (App Router) · TypeScript · Tailwind CSS · Framer Motion
- **Backend** : Node.js · Express.js · Prisma ORM · PostgreSQL
- **Intégrations** : Stripe (Visa/Mastercard) · Orange Money API
- **Auth** : NextAuth.js (MFA-ready)
- **Déploiement** : Vercel (frontend) · AWS EC2/Lambda (backend)

## Arborescence

```
ikawari/
├── frontend/          # Next.js 14 (App Router)
│   ├── src/
│   │   ├── app/       # Pages et routes
│   │   ├── components/
│   │   ├── lib/
│   │   └── styles/
│   └── public/
├── backend/           # Express.js + Prisma
│   ├── src/
│   │   ├── routes/
│   │   ├── middleware/
│   │   └── services/  # Stripe, Orange Money
│   └── prisma/
└── .env.example
```

## Démarrage

### Prérequis
- Node.js 18+
- PostgreSQL 14+ (pour la production ; SQLite utilisable en dev)

### Installation

```bash
# À la racine
cp .env.example .env

# Backend
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev        # http://localhost:4000

# Frontend (nouveau terminal)
cd frontend
npm install
npm run dev        # http://localhost:3000
```

## Fonctionnalités clés

### Landing
- Hero premium avec CTA "Commencer un transfert"
- Section "Comment ça marche" (3 étapes)
- Services : envoi d'argent, crédit mobile, paiements sécurisés
- Section confiance (SSL, PCI DSS)
- Témoignages clients
- FAQ interactive
- Formulaire de contact

### Dashboard utilisateur
- Historique des transactions avec statut en temps réel
- Nouveau transfert guidé (argent / crédit)
- Gestion des bénéficiaires
- Moyens de paiement (cartes sauvegardées)
- Paramètres de sécurité (MFA, notifications)

### Sécurité
- Chiffrement TLS de bout en bout
- Architecture PCI DSS ready (aucune donnée carte stockée — tokenisation Stripe)
- MFA via NextAuth
- Détection de fraude (règles + seuils)
- Logs de sécurité persistés en base

## API endpoints (backend)

| Méthode | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Inscription |
| POST | `/api/auth/login` | Connexion |
| POST | `/api/auth/mfa/verify` | Vérification MFA |
| GET  | `/api/transactions` | Historique utilisateur |
| POST | `/api/transactions` | Créer un transfert |
| GET  | `/api/beneficiaries` | Liste des bénéficiaires |
| POST | `/api/beneficiaries` | Ajouter un bénéficiaire |
| POST | `/api/payments/intent` | Stripe PaymentIntent |
| POST | `/api/orange-money/transfer` | Virement Orange Money |
| POST | `/api/orange-money/topup` | Recharge crédit mobile |

## Palette & design

- **Bleu profond** `#0B2545` — primaire
- **Bleu accent** `#2A5470 → #4C7D9B` — dégradé hero
- **Orange vif** `#F46A25` — accent Orange Money
- **Gris doux** `#F4F6F8`
- Glassmorphism, glow subtil, bruit 1–2 %
- Typographie : **Geist Sans** (titres) · **Inter** (texte)

## Accessibilité

- WCAG 2.1 AA
- Contrastes validés
- Navigation clavier complète
- ARIA labels, focus rings visibles
- Compatibilité lecteurs d'écran

## Licence

MIT © Ikawari
