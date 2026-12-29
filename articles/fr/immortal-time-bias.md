---
titre: Pourquoi les patients traités semblent vivre plus longtemps
resume: Le biais de temps immortel peut créer un gain de survie à partir de rien. Voici comment le repérer.
sujet: Méthodes
date: 2027-01-03
image: barres
---
Suivons des patients depuis leur diagnostic, et comparons ceux qui ont reçu un médicament à ceux qui ne l'ont jamais reçu. Pour être compté comme traité, il faut vivre assez longtemps pour débuter le traitement. Ceux qui décèdent tôt rejoignent le groupe non traité.

Le groupe traité bénéficie donc d'une période où personne ne peut mourir. Cette survie garantie s'appelle le temps immortel. Elle avantage le médicament, même s'il n'a aucun effet.

![Deux patients suivis depuis leur diagnostic. Le patient A survit jusqu’au début du traitement. Le patient B décède avant.](images/temps-immortel-fr.svg "Schéma. Classer les patients selon ce qui arrive plus tard garantit une survie au patient A.")

## Un effet qui peut être majeur

Une étude sur registre anglais a évalué la chirurgie du cancer du poumon à un stade précoce chez des patients de 70 à 89 ans. La comparaison directe des patients opérés et non opérés donnait un net avantage de survie à un an. Après émulation d'un essai cible, cet avantage est réduit de moitié. Un bénéfice demeure, mais une bonne part de la première estimation venait de la façon de comparer les patients.

::: barres
Comparaison directe | 22 | 22 points
Émulation d'essai cible | 11 | 11 points
:::

Différence de survie à un an. Source : [Maringe et al., Int J Epidemiol, 2020](https://pmc.ncbi.nlm.nih.gov/articles/PMC7823243).

## Que vérifier dans un article

Vérifiez trois dates : l'éligibilité, l'attribution à un groupe et le début du suivi. Dans un essai randomisé, elles coïncident. Sinon, demandez ce qui s'est passé entre elles.

## Les principales méthodes

Ce biais est fréquent. Dans une [revue de 162 études de cohorte](https://pmc.ncbi.nlm.nih.gov/articles/PMC12801502/), environ une sur cinq présentait un risque élevé. Plusieurs méthodes existent, et elles ne répondent pas toutes à la même question.

| Méthode | Principe | Points de vigilance |
|---|---|---|
| **Comparateur actif, nouveaux utilisateurs** | Comparer les patients qui débutent un médicament A à ceux qui débutent un médicament B. Le suivi commence à la première dose pour tous. | Il faut un comparateur crédible. Ne répond pas à « traiter ou ne pas traiter ». |
| **Essais séquentiels** | Démarrer un petit essai à chaque date de début possible, puis les regrouper. | Les mêmes patients servent plusieurs fois, et la variance doit en tenir compte. |
| **Clonage, censure, pondération** | Placer chaque patient dans les deux stratégies, le censurer quand il dévie, et pondérer pour corriger cette censure. Variante : tirer au sort une seule stratégie par patient. | Les facteurs qui expliquent la déviation doivent être mesurés. Estime l'effet de la stratégie suivie. |
| **G-formule paramétrique** | Modéliser l'évolution des patients, puis simuler leur devenir sous [chaque stratégie](https://arxiv.org/html/2212.11398v2). | Repose sur plusieurs modèles, qui doivent tous être bien spécifiés. |
| **Modèle de Cox dépendant du temps** | Compter les patients comme non traités jusqu'au jour où ils débutent. | Donne un hazard ratio, plus difficile à traduire en décision. La confusion qui évolue dans le temps demande plus de travail. |
| **Analyse landmark** | Choisir une date, garder les patients encore suivis à ce moment, et les classer selon ce qu'ils ont déjà reçu. | Les décès précoces sont exclus et le choix de la date compte. Le résultat ne vaut que pour ceux qui l'atteignent. |
| **Appariement sur la distribution des dates de prescription (PTDM)** | Attribuer aux non traités une date de début tirée de celles du groupe traité. | Un biais peut persister : selon une [étude de simulation](https://pmc.ncbi.nlm.nih.gov/articles/PMC4983651), la méthode ne règle pas correctement le problème. |
| **Imputation multiple** | Traiter la date de début absente des non traités comme une donnée manquante, et l'imputer. | Une [proposition récente](https://pmc.ncbi.nlm.nih.gov/articles/PMC11782076/), fondée sur une hypothèse impossible à tester. |

Un raccourci à éviter : supprimer simplement le temps qui précède le traitement. Dans la même étude de simulation, les résultats restaient biaisés.

Les spécialistes ne classent pas ces méthodes de la même façon. Une [comparaison par simulation](https://arxiv.org/pdf/2202.02369) trouve les résultats les plus fiables avec le modèle dépendant du temps et les essais séquentiels. Les autres méthodes testées, dont le clonage, pouvaient rester biaisées. Présenter deux méthodes côte à côte est donc une bonne habitude.

## Comment choisir

- **Deux médicaments à comparer ?** Commencez par un comparateur actif et de nouveaux utilisateurs.
- **Traiter ou non, avec de nombreuses dates de début possibles ?** Pensez aux essais séquentiels.
- **Une stratégie avec un délai, comme « débuter dans les trois mois » ?** Clonage, censure et pondération.
- **Vérifier rapidement un résultat existant ?** Un modèle de Cox dépendant du temps montre si le bénéfice résiste.

Dans tous les cas, la première étape est la même. [Définissez l'essai que vous auriez mené](https://pmc.ncbi.nlm.nih.gov/articles/PMC5124536), puis alignez les trois dates. Aucune méthode ne dispense de mesurer les bons facteurs de confusion.

::: retenir
Si le groupe « traité » a été défini avec des informations postérieures au début du suivi, ne vous fiez pas au gain de survie avant une nouvelle analyse.
:::
