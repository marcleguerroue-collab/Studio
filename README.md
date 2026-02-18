
# RaceResult Finder - Guide de Publication Gratuite

Cette application est configurée pour être hébergée **gratuitement**. Elle utilise l'exportation statique de Next.js (`output: 'export'`), ce qui transforme l'app en un site web simple (HTML/CSS/JS) sans frais de serveur.

## 📍 Où se trouve le Terminal ?
Regardez tout en bas de votre écran. Vous verrez une zone grise avec plusieurs onglets.
L'onglet s'appelle **"Terminal"**. 
> Si vous ne le voyez pas, essayez d'appuyer sur les touches `Ctrl` + `` ` `` (la touche juste à côté du chiffre 1).

## Option 1 : Netlify (La méthode la plus simple)

C'est l'option recommandée si vous voulez une mise en ligne immédiate par glisser-déposer.

### Étapes à suivre :
1. **Ouvrir le Terminal** : Cliquez sur l'onglet **"Terminal"** tout en bas de cet écran.
2. **Générer le site** : Dans ce terminal, tapez la commande suivante et appuyez sur Entrée :
   ```bash
   npm run build
   ```
3. **Localiser le dossier** : Une fois la commande terminée, un dossier nommé **`out`** est créé dans la liste des fichiers à gauche.
4. **Aller sur Netlify** : Connectez-vous sur [Netlify.com](https://www.netlify.com/).
5. **Publier** :
   - Allez dans l'onglet **"Sites"**.
   - Faites glisser votre dossier **`out`** directement dans la zone grise de dépôt en bas de page.
6. **C'est en ligne !** Netlify vous donnera immédiatement une URL publique.

---

## Option 2 : Firebase Hosting (Plan Spark - 100% Gratuit)

### 1. Installer les outils Firebase
Si vous travaillez sur votre propre ordinateur :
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
