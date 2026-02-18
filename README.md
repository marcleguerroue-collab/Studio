
# RaceResult Finder - Guide de Publication Gratuite (Plan Spark)

Cette application est configurée pour être hébergée **gratuitement** sur Firebase Hosting. Elle utilise l'exportation statique de Next.js, ce qui signifie qu'elle ne nécessite pas de serveur coûteux pour fonctionner.

## Procédure de déploiement (100% Gratuit)

### 1. Installer les outils Firebase
Si vous ne l'avez pas encore fait, installez l'interface de ligne de commande Firebase :
```bash
npm install -g firebase-tools
```

### 2. Se connecter et Initialiser
Ouvrez un terminal dans le dossier de votre projet et suivez ces étapes :
```bash
firebase login
firebase init hosting
```
- **Projet** : Sélectionnez votre projet Firebase existant ou créez-en un sur la console Firebase.
- **Répertoire public** : Tapez `out` (très important).
- **Single-page app** : Répondez `Yes`.
- **GitHub Action** : Répondez `No`.

### 3. Construire et Publier
À chaque fois que vous voulez mettre à jour votre site, lancez :
```bash
npm run build
firebase deploy
```

## Pourquoi c'est gratuit ?
- **Plan Spark** : Firebase offre un quota généreux de stockage et de bande passante gratuitement.
- **Export Statique** : En utilisant `output: 'export'`, nous transformons l'application en fichiers HTML/CSS/JS simples que Firebase peut servir sans frais de calcul serveur.

---
*Note : Le mot de passe administrateur configuré est `Sulniac56!`*
