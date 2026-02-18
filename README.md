
# RaceResult Finder - Guide de Publication Gratuite

Cette application est optimisée pour être publiée gratuitement sur **Firebase Hosting (Plan Spark)**.

## Option 1 : Firebase Hosting (100% Gratuit)
Cette méthode ne nécessite aucune carte bancaire et utilise le stockage statique de Firebase.

### 1. Préparer votre ordinateur
Installez les outils Firebase sur votre machine si ce n'est pas déjà fait :
```bash
npm install -g firebase-tools
```

### 2. Initialisation (à faire une seule fois)
Dans le dossier de votre projet :
```bash
firebase login
firebase init hosting
```
- Choisissez votre projet Firebase existant.
- Quel répertoire utiliser ? Répondez : `out`
- Configurer comme une "single-page app" ? Répondez : `Yes`
- Configurer les builds automatiques avec GitHub ? Répondez : `No` (ou `Yes` si vous voulez).

### 3. Déploiement
Chaque fois que vous voulez mettre à jour le site :
```bash
npm run build
firebase deploy
```

## Option 2 : Vercel (Alternative simple)
Vous pouvez aussi simplement importer votre dépôt GitHub sur [Vercel](https://vercel.com). C'est gratuit pour les projets personnels et extrêmement rapide.

---

### Pourquoi l'export statique ?
L'export statique transforme votre application Next.js en fichiers HTML/CSS/JS simples. Cela permet de l'héberger sur n'importe quel service gratuit sans avoir besoin d'un serveur Node.js coûteux.
