
# RaceResult Finder - Guide d'Export et Publication

Ce projet est une application web pour speaker de course, optimisée pour Next.js et prête pour un déploiement gratuit.

## 💾 Étape 1 : Télécharger sur votre PC
1. Cliquez sur l'icône **"Download"** (flèche vers le bas) en haut à droite de Firebase Studio.
   - *Note : Si le fichier s'ouvre avec du texte bizarre, faites un clic droit sur le bouton et choisissez "Enregistrer le lien sous...".*
2. Enregistrez le fichier ZIP et extrayez-le dans un dossier sur votre bureau.

## 🐙 Étape 2 : Envoyer sur GitHub
Une fois le dossier extrait sur votre PC :
1. Créez un nouveau dépôt vide sur [GitHub](https://github.com/new).
2. Ouvrez un terminal dans votre dossier de projet sur votre PC et tapez ces commandes :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE_NOM_UTILISATEUR/VOTRE_NOM_DEPOT.git
   git push -u origin main
   ```

## 🚀 Étape 3 : Publier Gratuitement

### Option A : Netlify (Le plus simple - Sans code)
1. Dans votre terminal local, tapez : `npm run build`.
2. Un dossier nommé **`out`** va apparaître.
3. Allez sur [Netlify Drop](https://app.netlify.com/drop) et glissez-y le dossier **`out`**.

### Option B : Firebase Hosting (Plan Spark Gratuit)
1. Installez les outils : `npm install -g firebase-tools`.
2. Tapez : `firebase login` puis `firebase init hosting`.
   - Répertoire public : **`out`**.
   - Configurer comme SPA : **Yes**.
3. Déployez : 
   ```bash
   npm run build
   firebase deploy
   ```

---
**Note :** Le mot de passe admin par défaut est `Sulniac56!`.
