# RaceResult Finder - Guide d'Export vers GitHub

Ce projet est une application web pour speaker de course, prête à être sauvegardée et publiée.

## 💾 Étape 1 : Télécharger sur votre PC
1. Dans la barre supérieure, tout en haut à droite de l'écran, cherchez l'icône **Download** (elle ressemble à un petit document avec une flèche vers le bas), située juste à gauche du bouton bleu **"Publish"**.
2. Cliquez dessus pour télécharger le fichier ZIP.
3. Si le téléchargement affiche du texte bizarre dans votre navigateur : faites un **clic droit** sur l'icône et choisissez **"Enregistrer le lien sous..."**.
4. Enregistrez le fichier ZIP sur votre bureau et faites un **clic droit > Extraire tout**.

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

## 🚀 Étape 3 : Publication (Hébergement)
Une fois le code sur GitHub, vous pouvez le mettre en ligne gratuitement :

### Option A : Netlify (Le plus simple)
1. Allez sur [Netlify](https://app.netlify.com).
2. Choisissez **"Import from GitHub"**.
3. Sélectionnez votre dépôt. Netlify publiera votre site automatiquement.

### Option B : Netlify (Glisser-Déposer Rapide)
Si vous ne voulez pas utiliser Git :
1. Sur votre PC, ouvrez le terminal dans le dossier et tapez : `npm run build`.
2. Allez sur [Netlify Drop](https://app.netlify.com/drop).
3. Faites glisser le dossier **`out`** directement sur la page.

---
**Note :** Le mot de passe admin est `Sulniac56!`.
