
# RaceResult Finder - Guide de Publication et Installation

Cette application est prête à être utilisée et partagée. Voici comment la récupérer sur votre PC et la publier.

## 💻 Étape 1 : Exporter sur votre PC
1. Cliquez sur le bouton **"Download"** (icône flèche vers le bas) situé dans la **barre supérieure tout en haut à droite** de l'interface Firebase Studio.
2. Enregistrez le fichier ZIP sur votre ordinateur.
3. Extrayez le contenu du ZIP dans un dossier.
4. Pour le lancer localement :
   - Ouvrez un terminal dans ce dossier.
   - Tapez `npm install` (une seule fois).
   - Tapez `npm run dev` pour voir le site sur `http://localhost:3000`.

---

## 🚀 Étape 2 : Envoyer sur GitHub
Si vous souhaitez sauvegarder votre code en ligne :
1. Créez un compte sur [GitHub.com](https://github.com/).
2. Créez un nouveau dépôt (Repository) nommé `race-result-finder`.
3. Dans votre terminal local, tapez :
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/VOTRE_PSEUDO/race-result-finder.git
   git push -u origin main
   ```

---

## 🏗️ Étape 3 : Publier Gratuitement

### Option A : Netlify (La plus simple)
1. Dans le terminal, tapez : `npm run build`.
2. Un dossier nommé **`out`** va apparaître dans votre projet.
3. Allez sur [Netlify](https://www.netlify.com/).
4. Connectez-vous et allez dans **"Sites"**.
5. Faites glisser votre dossier **`out`** directement sur la zone de dépôt de la page Netlify.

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

**Note importante :** Le mot de passe administrateur configuré dans l'application est `Sulniac56!`.
