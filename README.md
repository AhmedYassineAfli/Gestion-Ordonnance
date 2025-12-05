# OrdonnancesApp

Application mobile cross-plateforme de gestion d'ordonnances médicales, développée avec React Native et Expo. Cette application facilite l'interaction entre les patients et les pharmaciens pour la gestion des commandes de médicaments.

## 🚀 Fonctionnalités

- **Authentification** : Connexion sécurisée pour les patients et les pharmaciens.
- **Espace Patient** :
  - Consultation de la liste des ordonnances.
  - Détail des ordonnances.
  - Création et suivi de commandes.
- **Espace Pharmacien** :
  - Gestion des commandes reçues.
- **Gestion d'état** : Utilisant `zustand` pour une gestion fluide des données.
- **Navigation** : Basée sur `@react-navigation` version 7.

## 🛠 Prérequis

- Node.js installé.
- Expo Go sur votre appareil mobile ou un émulateur Android/iOS configuré.

## 📦 Installation

1. Clonez ce dépôt (ou téléchargez les sources).
2. Installez les dépendances :

```bash
npm install
```

## 📱 Démarrage

Lancez le serveur de développement :

```bash
npx expo start
```

- Appuyez sur `a` pour ouvrir sur Android.
- Appuyez sur `i` pour ouvrir sur iOS.
- Appuyez sur `w` pour ouvrir sur le web.

## 📂 Structure du Projet

- `src/api` : Services pour les appels API.
- `src/components` : Composants réutilisables (Inputs, Boutons, etc.).
- `src/data` : Données statiques (JSON) pour le développement.
- `src/screens` : Écrans de l'application (Auth, Patient, Pharmacien).
- `src/styles` : Thème et styles globaux.

## 🤝 Contribution

Les contributions sont les bienvenues. Pour des changements majeurs, veuillez ouvrir une issue au préalable pour discuter de ce que vous aimeriez changer.
