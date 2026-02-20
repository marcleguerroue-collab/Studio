# RaceResult Finder - Guide d'Export vers GitHub

Ce projet est une application web pour speaker de course. Si vous ne voyez pas le bouton de téléchargement (icône flèche) en haut à droite, voici les solutions alternatives.

## 🚀 Option 1 : Connexion Directe (La plus simple)
1. Cliquez sur le bouton bleu **"Publish"** en haut à droite.
2. Regardez si une option **"Connect to GitHub"** ou **"Deploy with App Hosting"** est proposée. 
3. Suivez les instructions pour lier votre compte GitHub. Cela créera le dépôt automatiquement pour vous.

## 💾 Option 2 : Téléchargement Manuel
Si le bouton avec la flèche est absent :
1. Cliquez sur l'icône **Paramètres** (la petite roue crantée ⚙️ située à gauche, juste en dessous du texte "GEMINI").
2. Cherchez une option nommée **"Export Project"** ou **"Download Source"**.
3. Une fois le ZIP sur votre PC, extrayez-le.

## 🐙 Option 3 : Envoyer sur GitHub depuis votre PC
Une fois le dossier extrait sur votre ordinateur :
1. Créez un nouveau dépôt vide sur votre compte [GitHub](https://github.com/new).
2. Ouvrez un terminal dans le dossier de votre projet sur votre PC.
3. Copiez et collez ces commandes une par une :
   ```bash
   git init
   git add .
   git commit -m "Export depuis Firebase Studio"
   git branch -M main
   git remote add origin https://github.com/VOTRE_NOM_UTILISATEUR/VOTRE_NOM_DEPOT.git
   git push -u origin main
   ```

---
**Note de sécurité :** Le mot de passe de l'interface admin est `Sulniac56!`.
