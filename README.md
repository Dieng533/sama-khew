# SAMA KHÉWE

**Plateforme événementielle par GO'UP**

> *Mon événement, mes invités, mes souvenirs.*

---

## 📋 Description

SAMA KHÉWE est une plateforme SaaS événementielle professionnelle qui permet de créer des espaces événementiels numériques, de gérer les invitations, de collecter les confirmations de présence, et de partager les souvenirs photos via des albums numériques.

### Fonctionnalités principales

- **Espace événementiel** : Création de pages personnalisées pour tout type d'événement
- **Invitations numériques** : Envoi d'invitations par e-mail et WhatsApp
- **Gestion des RSVP** : Suivi des confirmations de présence en temps réel
- **QR code** : Génération de QR codes pour un accès rapide
- **Espace photographe** : Accès dédié pour les photographes
- **Galerie de photos** : Visualisation et gestion des médias
- **Albums numériques** : Création d'albums souvenir de 30 photos
- **Tableaux de bord** : Interface complète pour organisateurs, photographes et administrateurs

---

## 🎨 Identité visuelle

### Palette de couleurs

- **Bleu nuit** : `#102A43`
- **Bleu principal** : `#174A75`
- **Vert élégant** : `#15966A`
- **Doré** : `#D6A84B`
- **Blanc** : `#FFFFFF`
- **Gris clair** : `#F5F7FA`
- **Texte principal** : `#172B4D`
- **Texte secondaire** : `#64748B`

### Typographie

- **Poppins** : Pour les titres
- **Inter** : Pour les textes et interfaces

---

## 🏗️ Architecture du projet

```
sama-khew/
│
├── index.html                      # Page d'accueil publique
├── connexion.html                   # Page de connexion
├── inscription.html                 # Page d'inscription
├── mot-de-passe-oublie.html        # Mot de passe oublié
│
├── evenements.html                  # Dashboard organisateur
├── creer-evenement.html             # Création d'événement
├── details-evenement.html           # Détails d'un événement
├── modifier-evenement.html          # Modification d'événement
│
├── invitations.html                  # Gestion des invitations
├── reservations.html                 # Gestion des réservations
├── photographes.html                # Gestion des photographes
├── galerie.html                     # Galerie de photos
├── albums.html                      # Albums numériques
├── commandes.html                   # Historique des commandes
├── paiements.html                   # Historique des paiements
│
├── administrateur/                  # Back-office administrateur
│   ├── dashboard.html               # Dashboard admin
│   ├── utilisateurs.html            # Gestion des utilisateurs
│   ├── evenements.html             # Gestion des événements
│   ├── transactions.html           # Gestion des transactions
│   └── statistiques.html            # Statistiques détaillées
│
├── photographe/                     # Espace photographe
│   ├── dashboard.html               # Dashboard photographe
│   └── depot-medias.html           # Dépôt de médias
│
├── invitation/                      # Pages publiques invités
│   ├── evenement.html               # Page publique d'événement
│   └── album.html                   # Album public
│
├── assets/
│   ├── css/
│   │   ├── style.css                # Styles globaux
│   │   ├── dashboard.css           # Styles dashboard
│   │   └── responsive.css           # Styles responsive
│   │
│   ├── js/
│   │   ├── dataService.js          # Service de données (localStorage)
│   │   ├── app.js                  # Fonctions globales
│   │   ├── auth.js                 # Authentification
│   │   ├── dashboard.js            # Dashboard organisateur
│   │   ├── evenement.js            # Gestion événements
│   │   ├── invitations.js          # Gestion invitations
│   │   ├── galerie.js              # Galerie et albums
│   │   ├── photographe.js          # Espace photographe
│   │   └── admin.js                # Administration
│   │
│   ├── images/                      # Images statiques
│   └── icons/                       # Icônes personnalisées
│
└── README.md                        # Ce fichier
```

---

## 🚀 Installation et lancement

### Prérequis

- Un serveur web local (XAMPP, WAMP, MAMP) ou l'extension Live Server de VS Code
- Un navigateur web moderne (Chrome, Firefox, Edge, Safari)

### Étapes

1. **Cloner ou télécharger le projet**
   ```bash
   cd c:\Users\Aly Dieng\Documents\sama-khew
   ```

2. **Lancer avec un serveur local**
   
   **Option A : Avec Live Server (VS Code)**
   - Installer l'extension "Live Server"
   - Faire clic droit sur `index.html`
   - Sélectionner "Open with Live Server"
   
   **Option B : Avec XAMPP**
   - Copier le dossier `sama-khew` dans `C:\xampp\htdocs\`
   - Démarrer Apache
   - Ouvrir `http://localhost/sama-khew/` dans le navigateur

3. **Accéder à l'application**
   - Page d'accueil : `http://localhost/sama-khew/`
   - Connexion : `http://localhost/sama-khew/connexion.html`

---

## 👤 Comptes de démonstration

### Organisateur
- **E-mail** : `amadou.diop@example.com`
- **Mot de passe** : `password123`

### Administrateur GO'UP
- **E-mail** : `admin@goup.sn`
- **Mot de passe** : `admin123`

### Photographe
- **E-mail** : `photographe@example.com`
- **Mot de passe** : `photo123`

---

## 💰 Tarifs

### Offre 1 : Espace événementiel
**10 000 FCFA**
- Création de la page
- Informations pratiques
- Invitation numérique
- Lien unique
- QR code
- Compte à rebours
- Confirmation de présence

### Offre 2 : Photos de shooting
**100 FCFA / photo**
- Ajout facultatif de photos
- Sélection à l'unité
- Paiement selon le nombre

### Offre 3 : Album numérique
**5 000 FCFA**
- Forfait de 30 photos
- Galerie numérique
- Partage des souvenirs
- Téléchargement selon autorisation

---

## 🛠️ Technologies utilisées

- **HTML5** : Structure sémantique
- **CSS3** : Personnalisations et animations
- **Bootstrap 5** : Framework CSS et composants
- **Tailwind CSS** : Utilitaires de style (via CDN)
- **JavaScript ES6+** : Interactions et logique applicative
- **Bootstrap Icons** : Icônes
- **Google Fonts** : Poppins et Inter
- **Chart.js** : Graphiques des tableaux de bord

---

## 📱 Responsive Design

L'application est entièrement responsive et optimisée pour :
- Smartphones Android et iOS
- Tablettes
- Ordinateurs portables
- Écrans de bureau

---

## 🔒 Sécurité

**IMPORTANT** : Ce projet est une démonstration frontend. 
- Aucune authentification réelle n'est implémentée
- Les données sont stockées en localStorage (navigateur)
- Aucun paiement réel n'est effectué
- Ne pas utiliser en production sans backend sécurisé

Pour une mise en production :
- Connecter à une API REST sécurisée (PHP/MySQL, Node.js, etc.)
- Implémenter une authentification JWT ou session-based
- Intégrer une passerelle de paiement réelle (Wave, Orange Money, etc.)
- Ajouter une validation côté serveur
- Implémenter HTTPS

---

## 📊 Gestion des données

Le projet utilise `localStorage` pour simuler une base de données. Le service `DataService` (`assets/js/dataService.js`) fournit :

- CRUD complet sur toutes les entités
- Données de démonstration pré-remplies
- Fonctions de recherche et filtrage
- Statistiques et rapports

**Réinitialiser les données de démonstration** :
```javascript
DataService.resetDemoData();
```

---

## 🎯 Parcours utilisateurs

### Organisateur
1. Créer un compte ou se connecter
2. Accéder au dashboard
3. Créer un événement (formulaire en 5 étapes)
4. Payer l'espace événementiel (simulation)
5. Inviter des photographes
6. Gérer les invitations
7. Consulter les galeries
8. Commander un album numérique

### Photographe
1. Se connecter avec son compte
2. Voir les événements assignés
3. Déposer les photos et vidéos
4. Suivre le statut de validation

### Administrateur
1. Accéder au back-office
2. Gérer les utilisateurs
3. Surveiller les transactions
4. Consulter les statistiques

### Invité
1. Accéder à la page publique de l'événement
2. Voir les informations (date, lieu, programme)
3. Confirmer sa présence (RSVP)
4. Accéder à l'album après l'événement

---

## 🧪 Tests

### Tests manuels recommandés

1. **Authentification**
   - Inscription d'un nouvel utilisateur
   - Connexion avec identifiants corrects
   - Mot de passe oublié
   - Déconnexion

2. **Création d'événement**
   - Navigation dans les 5 étapes
   - Validation des champs
   - Upload d'image de couverture
   - Paiement simulé

3. **Gestion des invitations**
   - Ajout d'invités
   - Modification
   - Suppression
   - Export CSV

4. **Galerie**
   - Filtrage par catégorie
   - Validation/refus de photos
   - Aperçu en lightbox

5. **Responsive**
   - Test sur mobile (320px - 768px)
   - Test sur tablette (768px - 1024px)
   - Test sur desktop (1024px+)

---

## 📝 Notes de développement

### Conventions de code

- **Bootstrap** : Grille et composants
- **Tailwind** : Utilitaires d'espacement et marges
- **JavaScript** : Modular, avec séparation des responsabilités
- **Nommage** : camelCase pour JS, kebab-case pour CSS

### Structure JavaScript

- `dataService.js` : Couche d'accès aux données (remplaçable par API)
- `app.js` : Fonctions utilitaires globales
- `auth.js` : Logique d'authentification
- `dashboard.js` : Dashboard organisateur
- `evenement.js` : Gestion événements
- `invitations.js` : Gestion invitations
- `galerie.js` : Galerie et albums
- `photographe.js` : Espace photographe
- `admin.js` : Administration

---

## 🚧 Améliorations futures

- [ ] Intégration d'une API REST réelle
- [ ] Passerelle de paiement Wave et Orange Money
- [ ] Notifications par e-mail et SMS
- [ ] Chat en temps réel entre organisateur et invités
- [ ] Modèles personnalisables pour les pages événements
- [ ] Export PDF des invitations
- [ ] Intégration avec Google Maps
- [ ] Système de reviews/avis
- [ ] Multi-langue (Français, Anglais, Wolof)

---

## 📄 Licence

Ce projet est développé pour GO'UP. Tous droits réservés.

---

## 👥 Contact

**GO'UP**
- E-mail : contact@goup.sn
- Téléphone : +221 77 000 00 00
- Adresse : Dakar, Sénégal

---

## 🙏 Remerciements

Développé avec ❤️ pour GO'UP

---

**Version** : 1.0.0  
**Date** : Décembre 2025
