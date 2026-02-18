
# RaceResult Finder - Guide de Publication Gratuite

Cette application est configurée pour être hébergée **gratuitement**. Elle utilise l'exportation statique de Next.js (`output: 'export'`), ce qui transforme l'app en un site web simple (HTML/CSS/JS) sans frais de serveur.

## Option 1 : Netlify (La méthode la plus simple - Sans ligne de commande)

C'est l'option recommandée si vous voulez une mise en ligne immédiate par glisser-déposer.

### Étapes à suivre :
1. **Générer le site** : Dans votre terminal (en bas de cet écran), tapez la commande suivante et appuyez sur Entrée :
   ```bash
   npm run build
   ```
2. **Localiser le dossier** : Une fois la commande terminée, un dossier nommé **`out`** est créé à la racine de votre projet.
3. **Aller sur Netlify** : Connectez-vous sur [Netlify.com](https://www.netlify.com/) (créez un compte gratuit si besoin).
4. **Publier** :
   - Allez dans l'onglet **"Sites"**.
   - Faites défiler la page jusqu'en bas.
   - Vous verrez une zone grise avec le message : *"Want to deploy a new site without connecting to Git? **Drag and drop your site folder here**"*.
   - Prenez votre dossier **`out`** sur votre ordinateur et faites-le glisser directement dans cette zone.
5. **C'est en ligne !** Netlify vous donnera immédiatement une URL publique.

---

## Option 2 : Firebase Hosting (Plan Spark - 100% Gratuit)

### 1. Installer les outils Firebase
Si vous ne l'avez pas encore fait sur votre machine :
```bash
npm install -g firebase-tools
```

### 2. Initialiser et Publier
```bash
firebase login
firebase init hosting
```
- **Projet** : Sélectionnez votre projet Firebase.
- **Répertoire public** : Tapez `out` (**TRÈS IMPORTANT**).
- **Single-page app** : Répondez `Yes`.
- **GitHub Action** : Répondez `No`.

Puis lancez :
```bash
npm run build
firebase deploy
```

---

*Note : Le mot de passe administrateur configuré dans l'application est `Sulniac56!`*
