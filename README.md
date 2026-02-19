
# RaceResult Finder - Guide de Publication et Installation

Ce projet est une application web complète pour speaker de course, permettant de gérer les coureurs, les résultats et les indices de performance.

## 💻 Étape 1 : Télécharger sur votre PC
1. Cliquez sur l'icône **"Download"** (flèche vers le bas) en haut à droite de Firebase Studio.
   - *Astuce : Si vous voyez des caractères bizarres, faites un clic droit sur le bouton et choisissez "Enregistrer le lien sous..." pour obtenir un fichier .zip.*
2. Enregistrez le fichier ZIP sur votre ordinateur.
3. Faites un clic droit sur le fichier ZIP et choisissez **"Extraire tout"**.

## 🛠️ Étape 2 : Lancer l'application localement
Pour voir le site sur votre propre ordinateur :
1. Ouvrez un terminal dans le dossier extrait.
2. Tapez `npm install` (attendez la fin de l'installation).
3. Tapez `npm run dev`.
4. Ouvrez votre navigateur sur `http://localhost:3000`.

---

## 🚀 Étape 3 : Publier Gratuitement

### Option A : Netlify (La plus simple - Sans code)
1. Dans votre terminal local, tapez : `npm run build`.
2. Un dossier nommé **`out`** va apparaître dans votre projet.
3. Allez sur [Netlify Drop](https://app.netlify.com/drop).
4. Faite glisser votre dossier **`out`** directement sur la page. Votre site est en ligne en 10 secondes !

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

**Note importante :** Le mot de passe administrateur par défaut est `Sulniac56!`. Vous pouvez le modifier dans le fichier `src/app/page.tsx`.
