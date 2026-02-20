# RaceResult Finder - Guide d'Export vers GitHub

Ce projet est une application web pour speaker de course, prête à être sauvegardée et publiée.

## 💾 Étape 1 : Télécharger sur votre PC
1. Cliquez sur l'icône **"Download"** (flèche vers le bas) en haut à droite de l'écran Firebase Studio.
2. Si le fichier s'ouvre comme du texte bizarre, faites un **clic droit** sur le bouton et choisissez **"Enregistrer le lien sous..."**.
3. Enregistrez le fichier ZIP et extrayez-le dans un dossier sur votre bureau.

## 🐙 Étape 2 : Envoyer sur GitHub
Une fois le dossier extrait sur votre ordinateur :
1. Créez un nouveau dépôt vide sur votre compte [GitHub](https://github.com/new).
2. Ouvrez un terminal (PowerShell ou Bash) dans le dossier de votre projet sur votre PC.
3. Copiez et collez ces commandes une par une :
   ```bash
   git init
   git add .
   git commit -m "Export initial depuis Firebase Studio"
   git branch -M main
   git remote add origin https://github.com/VOTRE_NOM_UTILISATEUR/VOTRE_NOM_DEPOT.git
   git push -u origin main
   ```
   *(Remplacez l'URL par celle fournie par GitHub lors de la création du dépôt)*.

## 🚀 Étape 3 : Publication (Hébergement)
Une fois le code sur GitHub, vous pouvez le lier à un service d'hébergement pour qu'il soit en ligne :

### Option A : Netlify (Le plus simple)
1. Allez sur [Netlify](https://app.netlify.com).
2. Choisissez **"Import from GitHub"**.
3. Sélectionnez votre dépôt. Netlify détectera automatiquement Next.js et publiera votre site.

### Option B : Firebase Hosting (Plan Spark Gratuit)
1. Installez les outils sur votre PC : `npm install -g firebase-tools`.
2. Tapez : `firebase login` puis `firebase init hosting`.
   - Répertoire public : **`out`**.
   - Configurer comme SPA : **Yes**.
3. Déployez : `npm run build && firebase deploy`.

---
**Note :** Le mot de passe admin par défaut configuré dans le code est `Sulniac56!`.