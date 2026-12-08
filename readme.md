# Le Kiosque — Belgique & France

Portail d'actualités responsive, avec deux colonnes Belgique/France, recherche, filtres, mode sombre, favoris et regroupement approximatif des titres similaires.

## Publication en ligne (Netlify)

1. Décompressez `le-kiosque-netlify.zip`.
2. Créez un compte gratuit sur https://www.netlify.com/.
3. Dans Netlify, choisissez **Add new site** puis **Deploy manually**.
4. Glissez-déposez le dossier `le-kiosque` décompressé (celui qui contient `index.html` et `netlify.toml`).
5. Netlify publie le site et active automatiquement la fonction RSS `/.netlify/functions/feeds`.

Le site est accessible via l'adresse Netlify fournie. Vous pourrez ensuite choisir un nom de sous-domaine dans les paramètres du site.

## Fonctionnement

- Les flux RSS sont récupérés côté serveur par une fonction Netlify afin d'éviter les restrictions CORS des navigateurs.
- Actualisation automatique toutes les 10 minutes, ou avec le bouton Actualiser.
- Les favoris et le thème sont enregistrés localement dans le navigateur.
- Les articles sont affichés sous forme de titres, extraits courts et liens vers les médias d'origine.
- Le regroupement des doublons est heuristique : il compare les mots des titres et peut fusionner par erreur des titres proches.

## À savoir

La disponibilité et les adresses des flux RSS dépendent des éditeurs et peuvent changer. Certains flux peuvent échouer temporairement ou être bloqués. Le tableau de bord signale les erreurs de flux dans son état de chargement. Les articles complets restent hébergés par les médias ; ce portail ne contourne pas leurs abonnements ni leurs paywalls.
