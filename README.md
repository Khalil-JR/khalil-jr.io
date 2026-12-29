# Mode d'emploi du site

Tout se fait dans le navigateur, sur GitHub. Après chaque enregistrement sur la branche `main`, le site se reconstruit et se met à jour seul.

## Écrire un article

1. Ouvrez `articles/fr/_modele.md` et copiez son contenu.
2. Dans `articles/fr`, créez un fichier, par exemple `lire-une-etude.md`. Utilisez des minuscules sans accent et des tirets : ce nom devient l'adresse de la page.
3. Collez le modèle, écrivez votre texte, puis retirez la ligne `brouillon: oui`.
4. Enregistrez avec le bouton **Commit changes**.

Pour la version anglaise, créez un fichier **du même nom** dans `articles/en`. Le bouton FR/EN relie alors les deux versions. Sans traduction, il mène à la liste des articles.

## L'en-tête d'un article

| Ligne | Rôle |
|---|---|
| `titre` | obligatoire |
| `sujet` | obligatoire, sert de filtre dans Analyses |
| `date` | obligatoire, sous la forme `2027-01-10` |
| `resume` | la phrase sous le titre et sur la vignette |
| `image` | la vignette : un fichier de `articles/images`, ou un motif parmi `barres`, `courbes`, `cercles`, `grille`, `bouclier` |
| `brouillon: oui` | cache l'article sur le site |
| `a venir: oui` | ajoute « à venir » sur la vignette |
| `lien` | envoie la vignette vers une autre page, sans article |

**Attention :** un brouillon est absent du site, mais son texte reste lisible dans le dépôt GitHub si celui-ci est public. N'y mettez rien de confidentiel.

## Mettre en forme

| Vous voulez | Vous écrivez |
|---|---|
| Gras, italique | `**gras**`, `*italique*` |
| Sous-titre | `## Mon sous-titre` |
| Lien | `[texte](https://adresse)` |
| Citation | `> Le texte`, puis `>` seul, puis `> L'auteur, année` |
| Image | `![Description](images/figure.png "Légende")` |

Déposez d'abord l'image dans `articles/images`. Le nom doit être identique, majuscules comprises.

Un graphique en barres :

```
::: barres
Comparaison directe | 22 | 22 points
Émulation d'essai cible | 11 | 11 points
:::
```

L'encadré « Pour les décideurs » :

```
::: retenir
La phrase à garder en tête.
:::
```

## Modifier les autres pages

- **Liens de contact :** `reglages.json`. Remplissez entre les guillemets `linkedin`, `github`, `formulaire` et `rendezvous` avec une adresse en `https://`. Pour `cv`, une adresse ou le nom d'un PDF déposé dans `articles/images`. Une case vide masque le bloc.
- **Textes de l'accueil, des travaux et du contact :** `pages/fr` et `pages/en`. Changez seulement le texte entre les balises, pas les balises `<...>` ni les repères `{{...}}`.
- **Couleurs :** `--dark` et `--acc`, au début de `design/style.css`. Les images déjà dessinées gardent leurs couleurs.

## Si le site ne se met pas à jour

Ouvrez l'onglet **Actions**. Une croix rouge signale une erreur, avec une phrase en français qui nomme le fichier et le problème. Tant qu'elle n'est pas corrigée, l'ancienne version du site reste en ligne. Pour revenir en arrière, ouvrez l'historique du fichier (**History**) et reprenez l'ancien texte.

## Première mise en ligne

Dans le dépôt GitHub : **Settings**, **Pages**, puis **Source : GitHub Actions**.
