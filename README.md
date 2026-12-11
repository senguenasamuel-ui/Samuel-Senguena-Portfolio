# Portfolio BTS SIO — Samuel Senguena Essindi

Portfolio personnel en HTML, CSS et JavaScript, avec un thème bleu nuit et les rubriques du BTS SIO.

## Contenu

| Fichier | Rôle |
|---|---|
| `index.html` | Contenu des rubriques, projets d’infrastructure et synthèse des travaux pratiques de classe |
| `style.css` | Thème bleu nuit, mise en page responsive et états des onglets |
| `script.js` | Navigation, menu mobile et emplacements de veille à compléter |
| `cv.pdf` | À ajouter après vérification des informations personnelles |

## Comment ça marche

1. Chaque bouton du menu a un attribut `data-onglet` (par exemple `data-onglet="veille"`).
2. Chaque section a un `id` identique (par exemple `id="veille"`).
3. Au clic, `script.js` retire la classe `active` de toutes les sections et l'ajoute à la bonne. En CSS, seule la section `.active` est visible.
4. Les trois emplacements de veille rappellent les informations à documenter : date, source, lien, résumé personnel et intérêt professionnel.

## Personnaliser

1. Complétez les fiches E5 et E6 avec les étapes réellement suivies et les preuves des réalisations. Les travaux pratiques résument les notions abordées en classe.
2. Choisissez un sujet de veille et ajoutez trois articles vérifiés et résumés avec vos propres mots.
3. Ajoutez les coordonnées professionnelles et les liens après vérification.
4. Avant toute publication, contrôlez le CV et retirez les données personnelles que vous ne souhaitez pas rendre publiques.

## Publier sur GitHub Pages

1. Créez un compte sur github.com.
2. Créez un dépôt public nommé `votre-pseudo.github.io`.
3. Déposez les fichiers (bouton « Add file », puis « Upload files »).
4. Allez dans Settings, puis Pages : choisissez la branche `main` et le dossier racine.
5. Ouvrez `https://votre-pseudo.github.io` et testez tous les onglets.

## Règle importante

Vous devez comprendre et savoir expliquer chaque ligne de votre code, même si l'IA vous a aidé.
