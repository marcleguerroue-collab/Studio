# RaceResult Finder - Guide de Publication

Ce projet est prêt à être mis en ligne. Voici comment l'exporter, le tester et le publier.

## 📥 Étape 1 : Récupérer le code
Si vous ne voyez pas l'icône de téléchargement (la feuille avec une flèche) en haut à droite :
1. Cliquez sur le gros bouton bleu **"Publish"**.
2. Souvent, une option **"Connect to GitHub"** apparaît. C'est le moyen le plus rapide.
3. Sinon, cliquez sur la **roue crantée (Paramètres)** en bas à gauche de la zone "GEMINI" pour chercher l'export.

## 🐙 Étape 2 : Envoyer sur GitHub (depuis votre PC)
Une fois le dossier extrait sur votre ordinateur :
1. Créez un dépôt sur [GitHub](https://github.com/new).
2. Dans le dossier de votre projet (via le terminal de votre PC), tapez :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE_NOM/VOTRE_PROJET.git
   git push -u origin main
   ```

## 🚀 Étape 3 : Publier et Tester (Le "Test" en ligne)
Pour voir votre site fonctionner sur internet gratuitement :
1. Allez sur [Vercel](https://vercel.com) ou [Netlify](https://netlify.com).
2. Connectez votre compte GitHub.
3. Sélectionnez votre projet **RaceResult Finder**.
4. Cliquez sur **"Deploy"**.
5. **C'est tout !** Ils vous donneront une adresse (ex: `mon-projet.vercel.app`) pour tester votre site.

---
**Note :** Le mot de passe de l'interface admin est `Sulniac56!`."# studio" 
