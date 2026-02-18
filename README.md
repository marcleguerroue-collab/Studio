
# RaceResult Finder - Guide de Publication Gratuite

Cette application est configurée pour être hébergée **gratuitement**. Elle utilise l'exportation statique de Next.js (`output: 'export'`), ce qui permet de transformer l'app en un site web simple (HTML/CSS/JS) sans frais de serveur.

## Option 1 : Firebase Hosting (Plan Spark - 100% Gratuit)

### 1. Installer les outils Firebase
Si vous ne l'avez pas encore fait :
```bash
npm install -g firebase-tools
```

### 2. Initialiser le projet
Ouvrez un terminal dans le dossier du projet :
```bash
firebase login
firebase init hosting
```
- **Projet** : Sélectionnez votre projet Firebase.
- **Répertoire public** : Tapez `out` (**TRÈS IMPORTANT**).
- **Single-page app** : Répondez `Yes`.
- **GitHub Action** : Répondez `No`.

### 3. Construire et Publier
```bash
npm run build
firebase deploy
```

---

## Option 2 : Netlify (L'alternative la plus simple)

Netlify est une plateforme gratuite et ultra-rapide pour héberger ce type d'application.

### Méthode "Glisser-Déposer" (Sans ligne de commande) :
1. Dans votre terminal, lancez : `npm run build`
2. Un dossier nommé `out` va apparaître à la racine de votre projet.
3. Allez sur [Netlify.com](https://www.netlify.com/) et créez un compte gratuit.
4. Allez dans l'onglet **Sites** et cherchez la zone "Want to deploy a new site without connecting to Git? **Drag and drop your site folder here**".
5. Glissez le dossier **`out`** directement dans cette zone.
6. Votre site est en ligne en quelques secondes !

---

*Note : Le mot de passe administrateur configuré dans l'application est `Sulniac56!`*
