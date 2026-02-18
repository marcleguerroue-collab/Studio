# RaceResult Finder - Guide de Publication

Cette application est prête à être déployée. Voici les étapes pour la publier gratuitement (dans les limites du forfait Spark de Firebase).

## 1. Préparer le code
L'application est déjà configurée avec `apphosting.yaml` pour fonctionner sur **Firebase App Hosting**.

## 2. Héberger le code sur GitHub
Pour utiliser App Hosting, votre code doit être sur un dépôt GitHub (public ou privé).
1. Créez un nouveau dépôt sur GitHub.
2. Poussez votre code vers ce dépôt.

## 3. Configurer Firebase App Hosting
1. Allez sur la [Console Firebase](https://console.firebase.google.com/).
2. Sélectionnez votre projet.
3. Dans le menu latéral, allez sous **Build** -> **App Hosting**.
4. Cliquez sur "Commencer" (Get Started).
5. Connectez votre compte GitHub et sélectionnez votre dépôt.
6. Configurez les paramètres de déploiement (laissez les valeurs par défaut pour Next.js).
7. Cliquez sur **Déployer**.

## 4. Accéder à l'application
Une fois le déploiement terminé, Firebase vous fournira une URL du type `https://votre-projet.web.app` ou une URL générée aléatoirement par App Hosting.

---

### Rappel : Gestion des données
Actuellement, l'application utilise une mémoire locale. Si vous rafraîchissez la page, les données importées seront réinitialisées. Pour une persistance réelle, il faudrait connecter l'application à **Firebase Firestore**.