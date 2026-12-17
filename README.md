# Commade Front User

Application de réservation front-facing pour la plateforme Commade. Cette application permet aux utilisateurs de réserver des créneaux horaires dans un salon de coiffure.

## Description

Commade Front User est une application web React + TypeScript + Vite permettant aux utilisateurs de :
- Parcourir les disponibilités de rendez-vous
- Réserver des créneaux horaires

L'application communique avec une API backend (Commade Back) via des appels REST.

## Framework

- **React 19** - Bibliothèque JavaScript pour l'interface utilisateur
- **TypeScript** - Superset typé de JavaScript pour une meilleure maintenabilité
- **Vite** - Outil de développement rapide et de build optimisé
- **React Router** - Gestion du routage client

### Dépendances principales

- `react` et `react-dom` - Core React
- `react-router-dom` - Routage
- `chart.js` et `react-chartjs-2` - Graphiques
- `react-icons` - Icônes
- `react-toastify` - Notifications

## Installation

### Prérequis

- Node.js (version 18+ recommandée)
- npm ou yarn

### Étapes

1. **Cloner le dépôt**
   ```bash
   git clone https://github.com/adewalesamuel/commade-front-user.git
   cd commade-front-user
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   # ou
   yarn install
   ```

3. **Configurer les variables d'environnement**
   ```bash
   cp .env.exemple .env
   ```
   Le fichier `.env` contient :
   - `VITE_APP_HOST_URL` - URL de l'API backend (par défaut: `http://127.0.0.1:8000`)
   - `VITE_APP_NAME` - Nom de l'application

4. **Lancer le serveur de développement**
   ```bash
   npm run dev
   ```
   L'application sera accessible sur `http://localhost:5173` par défaut.

5. **Build pour la production**
   ```bash
   npm run build
   ```

6. **Preview du build**
   ```bash
   npm run preview
   ```

## Structure du projet et Architecture

```
/src
  ├─ assets/           # Images et ressources statiques
  ├─ components/       # Composants UI réutilisables
  │    └─ index.ts     # Exportations des composants
  ├─ constants/        # Constantes d'application (routes, boutons)
  ├─ hooks/            # Hooks React personnalisés
  │    └─ index.ts     # Exportations des hooks
  ├─ interfaces/       # Types d'interfaces TypeScript
  ├─ libs/             # Utilitaires et helpers
  │    └─ index.ts     # Exportations des libs
  ├─ modules/          # Modules fonctionnels du domaine
  │    ├─ booking/     # Module de réservation
  │    │    ├─ BookingCreateView.tsx   # Formulaire de création de réservation
  │    │    ├─ BookingEntity.ts        # Entité de réservation
  │    │    ├─ BookingForm.tsx         # Formulaire de réservation
  │    │    ├─ BookingService.ts       # Services API pour les bookings
  │    │    └─ useBooking.ts           # Hook de gestion de la réservation
  │    ├─ home/        # Module d'accueil
  │    │    └─ HomeShowView.tsx        # Vue d'accueil avec formulaire de réservation
  │    ├─ slot/        # Module de créneaux horaires
  │    │    ├─ SlotEntity.ts           # Entité de créneau
  │    │    └─ SlotService.ts          # Service de gestion des créneaux
  │    ├─ not-found/   # Page 404
  │    └─ exception/ # Gestion des erreurs
  ├─ layouts/          # Mise en page principale
  │    └─ MainLayout.tsx   # Layout avec sidebar et outlet
  ├─ services/         # Services HTTP et API
  │    ├─ Http.ts      # Configuration des appels fetch
  │    └─ index.ts     # Exportations des services
  ├─ router.ts         # Configuration du routeur React Router
  ├─ App.tsx           # Composant racine avec RouterProvider
  └─ main.tsx          # Point d'entrée de l'application
```

### Architecture détaillée

1. **Module Booking (Réservation)**
   - `BookingService` - Appels API vers `/bookings`
   - `useBooking` - Hook React gérant l'état du formulaire
   - `BookingEntity` - Modèle de données pour une réservation
   - `BookingCreateView` & `BookingForm` - Interface utilisateur

2. **Module Home (Accueil)**
   - `HomeView` - Page d'accueil présentant le salon et le formulaire de réservation

3. **Routing**
   - `router.ts` - Configuration avec `createBrowserRouter`
   - `MainLayout` - Layout wrapping avec `Outlet` et `ToastContainer`
   - Routes publiques et protégées selon besoins

4. **Services**
   - `Http.ts` - Wrapper autour de `fetch` avec gestion d'en-têtes, erreurs et base URL configurable via env vars

5. **Style**
   - Composants réutilisables (Container, Spinner, Loader, etc.)