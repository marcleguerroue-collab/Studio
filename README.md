
# RaceResult Finder - Guide d'Export et Publication

Ce projet est une application web pour speaker de course, optimisée pour Next.js et prête pour un déploiement gratuit.

## 💾 Étape 1 : Télécharger sur votre PC
1. Cliquez sur l'icône **"Download"** (flèche vers le bas) en haut à droite de Firebase Studio.
2. Enregistrez le fichier ZIP et extrayez-le dans un dossier.

## 🐙 Étape 2 : Envoyer sur GitHub
Une fois le dossier extrait sur votre PC :
1. Ouvrez un terminal dans votre dossier de projet.
2. Tapez ces commandes pour envoyer tous les fichiers (y compris les workflows) :
   ```bash
   git init
   git add .
   git commit -m "Initial commit with GitHub Actions"
   git branch -M main
   git remote add origin https://github.com/VOTRE_NOM_UTILISATEUR/VOTRE_NOM_DEPOT.git
   git push -u origin main
   ```

## 🚀 Étape 3 : Publication Automatique
Grâce au fichier dans `.github/workflows/`, GitHub vérifiera votre projet à chaque envoi.

### Option A : Netlify (Le plus simple)
1. Allez sur [Netlify](https://app.netlify.com).
2. Choisissez **"Import from GitHub"**.
3. Sélectionnez votre dépôt. Netlify détectera automatiquement Next.js et déploiera votre site à chaque `git push`.

### Option B : Firebase Hosting (Plan Spark Gratuit)
1. Installez les outils : `npm install -g firebase-tools`.
2. Tapez : `firebase login` puis `firebase init hosting`.
   - Répertoire public : **`out`**.
   - Configurer comme SPA : **Yes**.
3. Déployez : `npm run build && firebase deploy`.

---
**Note :** Le mot de passe admin par défaut est `Sulniac56!`.
