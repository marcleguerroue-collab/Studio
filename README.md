
# RaceResult Finder - Guide de Publication

Cette application est prête à être publiée. Voici comment procéder pour GitHub et l'hébergement.

## 🚀 Étape 1 : Exporter sur GitHub

1. **Créer un compte** : Allez sur [GitHub.com](https://github.com/) et créez un compte si vous n'en avez pas.
2. **Créer un dépôt (Repository)** :
   - Cliquez sur le bouton **"New"** (Nouveau).
   - Donnez-lui un nom (ex: `race-result-finder`).
   - Laissez-le en **Public** ou **Private**.
   - Ne cochez aucune case d'initialisation (README, etc.).
   - Cliquez sur **"Create repository"**.
3. **Envoyer le code** : Ouvrez votre terminal et tapez ces commandes :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE_PSEUDO/VOTRE_NOM_DE_DEPOT.git
   git push -u origin main
   ```

---

## 📍 Où se trouve le Terminal ?
Regardez tout en bas de votre écran. Vous verrez une zone grise avec plusieurs onglets.
L'onglet s'appelle **"Terminal"**. 
> Si vous ne le voyez pas, appuyez sur `Ctrl` + `` ` ``.

---

## 🏗️ Étape 2 : Publier Gratuitement

### Option A : Netlify (La plus simple)
1. Dans le terminal, tapez : `npm run build`.
2. Un dossier nommé **`out`** va apparaître à gauche.
3. Allez sur [Netlify](https://www.netlify.com/).
4. Connectez-vous et allez dans **"Sites"**.
5. Faites glisser votre dossier **`out`** directement sur la page.

### Option B : Firebase Hosting (Plan Spark Gratuit)
1. Installez les outils : `npm install -g firebase-tools`.
2. Tapez : `firebase login`.
3. Tapez : `firebase init hosting`.
   - Dossier public : **`out`**.
   - SPA : **Yes**.
4. Déployez : 
   ```bash
   npm run build
   firebase deploy
   ```

---

*Note : Le mot de passe administrateur est `Sulniac56!`*
