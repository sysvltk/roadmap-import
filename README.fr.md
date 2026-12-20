<p align="center">
  <img src="assets/banner.png" alt="Roadmap import : une étape = une session Teach" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.pt.md">Português</a> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <b>Français</b>
</p>

Roadmap import est un plugin pour [LearnHarness](https://github.com/amosblomqvist/learnharness).
Il découpe une grande roadmap en petites étapes que l'on peut vérifier. Chaque nouvelle
session Teach commence par l'objectif de l'étape suivante, et le professeur coche l'étape
après avoir vérifié que vous l'avez atteint.

```mermaid
flowchart LR
  A["lien roadmap.sh<br>liste · tableau · PDF<br>table des matières · image"] --> B["Analyser<br>(ou Analyser avec l'IA)"]
  B --> C["Vérifier les étapes<br>(+ Revoir avec l'IA)"]
  C --> D["File<br>01 · 02 · 03 …"]
  D -->|Commencer| E["Nouvelle session Teach<br>reçoit l'objectif de l'étape"]
  E -->|le professeur vous évalue| F["Étape ✓<br>la suivante est prête"]
  F --> D
```

## Fonctionnalités

| Fonctionnalité | Ce qu'elle fait |
|---|---|
| Import depuis de nombreuses sources | Accepte un lien roadmap.sh, des listes et titres collés, des tableaux (Markdown, Excel, CSV), la table des matières d'un livre ou un PDF. Tout autre texte et toute image passent par l'IA. |
| Section ou sous-thème | Vous décidez de ce qui compte comme une étape. roadmap.sh/linux donne 16 sections ou 87 sous-thèmes. |
| Revoir avec l'IA | Réorganise la roadmap pour que chaque étape tienne dans une session Teach. Les objectifs deviennent vérifiables, les étapes suivent l'ordre des prérequis, et les étapes trop longues ou trop courtes sont découpées ou fusionnées selon la durée de votre session. Aucune étape d'origine n'est perdue, et vous acceptez ou refusez la proposition. |
| Une session par étape | Quand vous commencez une étape et ouvrez une session Teach, l'objectif de l'étape, ses thèmes et les étapes déjà terminées sont placés devant votre premier message. En mode automatique, chaque nouvelle session prend l'étape suivante. |
| Outils du professeur | Le professeur peut lancer l'étape suivante. Après vous avoir évalué, il coche l'étape avec un résumé d'une ligne. |
| Les points faibles vous suivent | En terminant une étape, le professeur note ce qui restait fragile. Les étapes suivantes commencent par un court échauffement sur ces points, et le professeur les retire dès que vous les maîtrisez. |
| Ressources de l'étape | Les étapes importées de roadmap.sh reçoivent la description du thème et des liens vers des cours, des articles et des vidéos. Le professeur en recommande un ou deux. |
| La progression survit aux mises à jour | Vous pouvez importer une version plus récente dans la même roadmap. Les étapes qui correspondent gardent leur statut et leurs sessions. |
| Export | Copiez la roadmap en Markdown ou téléchargez-la en .md ou .json. Le fichier JSON se réimporte tel quel. |
| Six langues | L'interface, les prompts des étapes et l'analyse de l'import fonctionnent en six langues, et chaque roadmap a sa propre langue des cours. |

## Démarrage rapide

1. Installez le plugin (voir plus bas), activez-le et redémarrez LearnHarness.
2. Dans la barre latérale, choisissez **Ouvrir la Roadmap**, collez `roadmap.sh/linux` dans **Lien**, cliquez sur **Charger depuis le lien**, puis sur **Enregistrer la roadmap**.
3. Cliquez sur **Commencer** à l'étape 1, ouvrez une nouvelle session **Teach** et envoyez n'importe quel message.

La session prend le nom de l'étape (`01 · Navigation Basics…`), si bien qu'un dossier de
sessions se lit comme la roadmap elle-même.

## Installation

Depuis l'app : ouvrez Settings → Community plugins → Browse. Cela fonctionne une fois le
plugin présent au catalogue.

À la main : téléchargez `roadmap-import-<version>.zip` dans
[Releases](https://github.com/sysvltk/roadmap-import/releases) et extrayez-le dans
`<dossier des plugins>/roadmap-import/dist/`. Settings → Community plugins indique où se
trouve le dossier des plugins. Cliquez sur Refresh, activez **Roadmap import** et redémarrez
LearnHarness.

Pour mettre à jour à la main, remplacez seulement `dist/`. Vos roadmaps sont conservées à
côté, dans `data/`.

## Formats d'import

| Source | Ce qui devient une étape |
|---|---|
| `roadmap.sh/<nom>` | Chaque thème du chemin principal. Ses sous-thèmes deviennent des thèmes, ou des étapes si vous choisissez le niveau sous-thème. |
| Liste numérotée, éléments `- `, titres `##` | Chaque élément de premier niveau. `Titre — objectif` sépare l'objectif, `Objectif : …` le fixe, et `a; b; c` ou `Thèmes : …` ajoutent des thèmes. |
| Tableau (Markdown, cellules copiées d'Excel ou Sheets, CSV/TSV) | Chaque ligne. Les en-têtes comme Étape, Objectif et Thèmes sont reconnus dans les six langues. |
| Table des matières d'un livre | Chaque chapitre, avec ses sections comme thèmes. Préface, index et numéros de page sont écartés. |
| Lien vers un fichier GitHub, autre page web | La page est chargée comme texte, puis analysée comme ci-dessus. |
| PDF, .md, .txt, .csv, .tsv, .json | Le fichier est lu sur votre ordinateur, puis analysé comme ci-dessus. |
| Tout le reste, ou une image | **Analyser avec l'IA** : un modèle extrait la structure. Les images passent par le slot Vision. |

## Projets

Lors d'un import depuis roadmap.sh, vous pouvez aussi ajouter les projets pratiques de la
roadmap. Chaque projet devient une étape, placée après les thèmes sur lesquels il s'appuie.
L'étape de projet contient les exigences d'origine de roadmap.sh, et le professeur vous aide
avec des indices et des questions, sans écrire la solution à votre place.

Quand vous dites qu'un projet est terminé, le professeur vérifie votre dépôt GitHub public
via l'API publique de GitHub, sans jeton. La vérification porte sur quatre points : le
dépôt est public, il a un README, le README renvoie vers la page du projet, et les commits ne
contiennent pas d'adresse e-mail personnelle. Si un commit utilise une adresse qui n'est pas
une adresse noreply de GitHub, la vérification indique combien de commits sont concernés,
sans jamais afficher l'adresse. Pour l'éviter, configurez une adresse noreply avant votre
premier commit.

La soumission sur roadmap.sh, c'est vous qui la faites. Le plugin ne s'y connecte pas et
n'envoie rien en votre nom.

## Langues

La langue de l'interface se change avec le sélecteur en haut de l'écran Roadmap. Le choix
est enregistré, et tant que vous n'en faites pas, le plugin suit la langue du système.

Les cours ont leur propre langue, fixée pour chaque roadmap. Le prompt de l'étape est écrit
dans cette langue et contient une ligne qui indique au professeur dans quelle langue
enseigner : `Langue du cours (Lesson language) : …`. Si la roadmap elle-même est dans une
autre langue, **Revoir avec l'IA** traduit les étapes.

## Confidentialité

Vos roadmaps restent sur votre ordinateur, dans le dossier `data/` du plugin.

Le plugin ne se connecte à internet que dans ces cas :

- Quand vous cliquez sur **Charger depuis le lien**, il demande cette adresse et rien d'autre.
- Pour un import roadmap.sh avec les ressources activées, il charge les ressources de chaque étape depuis api.roadmap.sh.
- Avec les projets activés, il charge roadmap.sh/<slug>/projects pendant l'import, puis, en arrière-plan, roadmap.sh/projects/<id> pour récupérer les exigences de chaque projet.
- Quand le professeur lance la vérification du dépôt, il interroge api.github.com et raw.githubusercontent.com. Il ne lit que des données publiques et n'envoie aucun jeton.

Les fonctions d'IA tournent sur les modèles que vous choisissez dans Settings → Agent →
Models. Le plugin n'apporte ni modèle ni clé d'API à lui.

## Limites

- L'API des plugins ne peut ni créer une session ni écrire dans la zone de message, donc
  c'est vous qui ouvrez la session Teach. Une API pour cela est demandée dans
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588).
- Seul l'agent professeur connaît les étapes. Les agents d'évaluation et de pratique ne les voient pas.
- L'import d'image nécessite un modèle Vision qui accepte les images dans les résultats
  d'outils. Si le modèle refuse, l'erreur s'affiche et vous pouvez coller le texte à la place.

## Développement

Le plugin est écrit en JavaScript pur et n'a pas d'étape de compilation. `dist/main.js`
contient l'écran, les analyseurs, la fusion et l'export. `dist/backend.cjs` contient le
stockage, le convertisseur roadmap.sh, le chargement par lien, les workers d'IA et les outils
du professeur. Modifiez directement les fichiers de `dist/` et redémarrez LearnHarness pour
charger vos changements. Les tests se trouvent dans `test/` et se lancent avec
`node test/<nom>.test.mjs`.

Les rapports de bugs et les idées sont les bienvenus dans les [Issues](https://github.com/sysvltk/roadmap-import/issues).

## Licence

MIT, voir [LICENSE](LICENSE).
