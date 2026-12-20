<p align="center">
  <img src="assets/banner.png" alt="Roadmap import : une étape = une session Teach" width="100%">
</p>

<p align="center">
  <b>v0.7.0</b> · MIT · LearnHarness 0.9.2+
  <br>
  <a href="README.md">English</a> · <a href="README.ru.md">Русский</a> · <a href="README.pt.md">Português</a> · <a href="README.es.md">Español</a> · <a href="README.de.md">Deutsch</a> · <b>Français</b>
</p>

Un plugin pour [LearnHarness](https://github.com/amosblomqvist/learnharness) qui transforme
une grande roadmap en une file de petites étapes aux objectifs vérifiables. Chaque nouvelle
session Teach commence par l'objectif de l'étape suivante, et le professeur coche l'étape
dès que vous l'avez atteint.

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

| | |
|---|---|
| **Import depuis n'importe où** | Un lien roadmap.sh, des listes et titres collés, des tableaux (Markdown, Excel, CSV), la table des matières d'un livre, un PDF, ou n'importe quel texte ou image via l'IA |
| **Section ou sous-thème** | Vous choisissez ce qu'est une étape : roadmap.sh/linux donne 16 sections ou 87 sous-thèmes |
| **Revoir avec l'IA** | Adapte la roadmap à une session Teach par étape : objectifs vérifiables, ordre des prérequis, découpage ou fusion selon la durée de session. Aucune étape d'origine n'est perdue, et vous acceptez ou refusez la proposition |
| **Une session par étape** | Cliquez sur Commencer et ouvrez une session Teach : l'objectif, les thèmes et les étapes terminées sont placés devant votre premier message. En mode automatique, chaque nouvelle session prend l'étape suivante |
| **Outils du professeur** | Le professeur peut lancer l'étape suivante et, après vous avoir évalué, la coche avec un résumé d'une ligne |
| **Les points faibles vous suivent** | En terminant une étape, le professeur note ce qui était fragile. Les étapes suivantes commencent par un court échauffement sur ces points, et le professeur les retire dès que vous les maîtrisez |
| **Ressources de l'étape** | Pour les imports roadmap.sh, chaque étape reçoit la description du thème et des liens vers des cours, articles et vidéos ; le professeur en recommande un ou deux |
| **La progression survit aux mises à jour** | Importez une version plus récente dans la même roadmap : les étapes correspondantes gardent leur statut et leurs sessions |
| **Export** | Copier en Markdown, ou télécharger en .md et .json (le JSON se réimporte tel quel) |
| **Six langues** | Interface, prompts des étapes et analyse de l'import, plus une langue des cours par roadmap |

## Démarrage rapide

1. Installez le plugin (ci-dessous), activez-le et redémarrez LearnHarness.
2. Barre latérale → **Ouvrir la Roadmap** → collez `roadmap.sh/linux` dans **Lien** → **Charger depuis le lien** → **Enregistrer la roadmap**.
3. Cliquez sur **Commencer** à l'étape 1, ouvrez une nouvelle session **Teach** et envoyez n'importe quel message.

La session prend le nom de l'étape (`01 · Navigation Basics…`), si bien que la liste des
sessions se lit comme la roadmap elle-même.

## Installation

- **Depuis l'app** : Settings → Community plugins → Browse, une fois le plugin au catalogue.
- **À la main** : téléchargez `roadmap-import-<version>.zip` dans
  [Releases](https://github.com/sysvltk/roadmap-import/releases) et extrayez-le dans
  `<dossier des plugins>/roadmap-import/dist/` (Settings → Community plugins affiche le dossier).
  Cliquez sur Refresh, activez **Roadmap import**, redémarrez LearnHarness.
- **Mise à jour à la main** : remplacez seulement `dist/`. Vos roadmaps sont à côté, dans le dossier `data/`.

## Formats d'import

| Source | Ce qui devient une étape |
|---|---|
| `roadmap.sh/<nom>` | Chaque thème du chemin principal ; ses sous-thèmes deviennent des thèmes, ou des étapes au niveau sous-thème |
| Liste numérotée, éléments `- `, titres `##` | Chaque élément de premier niveau. `Titre — objectif` sépare l'objectif ; `Objectif : …` le fixe ; `a; b; c` et `Thèmes : …` ajoutent des thèmes |
| Tableau (Markdown, cellules d'Excel ou Sheets, CSV/TSV) | Chaque ligne. Les en-têtes comme Étape/Objectif/Thèmes sont reconnus dans les six langues |
| Table des matières d'un livre | Chaque chapitre ; ses sections deviennent des thèmes. Préface, index et numéros de page sont écartés |
| Lien vers un fichier GitHub, autre page web | Chargé comme texte, puis analysé comme ci-dessus |
| PDF, .md, .txt, .csv, .tsv, .json | Lus sur votre ordinateur, puis analysés comme ci-dessus |
| Tout le reste, ou une image | **Analyser avec l'IA** : un modèle extrait la structure (les images passent par le slot Vision) |

## Projets

Lors d'un import depuis roadmap.sh, vous pouvez ajouter les projets pratiques du roadmap comme étapes, placées après les thèmes qu'elles suivent. Chaque étape de projet porte les exigences d'origine, et l'enseignant l'accompagne par des indices et des questions, jamais par la solution. Quand vous dites que c'est terminé, l'enseignant vérifie votre dépôt GitHub public via l'API publique, sans jeton : qu'il soit public, qu'il ait un README, qu'il renvoie vers la page du projet et que les commits ne contiennent pas d'e-mail personnel. La vérification n'affiche jamais une adresse autre que noreply, seulement le nombre de commits concernés ; définissez donc une adresse noreply GitHub avant le premier commit. La soumission sur roadmap.sh reste manuelle : le plugin ne se connecte jamais et n'envoie rien à votre place.

## Langues

- **Interface** : le sélecteur se trouve en haut de l'écran Roadmap et le choix est
  enregistré. Par défaut, c'est la langue du système.
- **Cours** : chaque roadmap a sa langue des cours. Le prompt de l'étape est écrit dans
  cette langue, et la ligne de langue (`Langue du cours (Lesson language) : …`) indique au
  professeur dans quelle langue enseigner. Si la roadmap est dans une autre langue,
  **Revoir avec l'IA** traduit les étapes.

## Confidentialité

- Vos roadmaps restent sur votre ordinateur, dans le dossier `data/` du plugin.
- Une requête vers internet ne part que lorsque vous cliquez sur **Charger depuis le lien**,
  et seulement vers ce site. Pour les imports roadmap.sh avec les ressources activées, le
  plugin charge ensuite les ressources de chaque étape depuis api.roadmap.sh. Avec les projets activés, il charge aussi roadmap.sh/<slug>/projects à l'import et, en arrière-plan, roadmap.sh/projects/<id> pour les exigences de chaque projet. api.github.com et raw.githubusercontent.com ne sont contactés que lorsque l'enseignant lance la vérification du dépôt (données publiques, sans jeton).
- Les fonctions d'IA utilisent les modèles réglés dans Settings → Agent → Models. Le plugin
  n'apporte ni modèle ni clé à lui.

## Limites

- L'API des plugins ne peut ni créer une session ni remplir la zone de message : c'est vous
  qui ouvrez la session Teach. Une API pour cela est demandée dans
  [learnharness#1588](https://github.com/amosblomqvist/learnharness/issues/1588).
- Seul l'agent professeur connaît les étapes (pas l'évaluation ni la pratique).
- L'import d'image nécessite un modèle Vision qui accepte les images dans les résultats
  d'outils. En cas d'échec, l'erreur s'affiche et vous pouvez coller le texte.

## Développement

JavaScript pur, sans compilation. `dist/main.js` contient l'écran, les analyseurs, la fusion
et l'export ; `dist/backend.cjs` contient le stockage, le convertisseur roadmap.sh, le
chargement par lien, les workers d'IA et les outils du professeur. Modifiez `dist/` sur
place et redémarrez LearnHarness.

Les rapports de bugs et les idées sont les bienvenus dans les [Issues](https://github.com/sysvltk/roadmap-import/issues).

## Licence

MIT, voir [LICENSE](LICENSE).
