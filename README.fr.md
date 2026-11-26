<p align="center">
  <img src="static/favicon.svg" alt="Logo de Brainstorm" width="180"><br>
  <img src="screenshots/wordmark.svg" alt="Brainstorm" height="72">
</p>

<div align="center">

[English](README.md) · [Português (Brasil)](README.pt-BR.md) · [Español](README.es.md) · [日本語](README.ja.md) · **Français** · [简体中文](README.zh-CN.md) · [Русский](README.ru.md) · [Deutsch](README.de.md) · [Avañe'ẽ](README.gn.md)

Cartes mentales, tableaux de dessin, notes et skills (des textes Markdown destinés aux LLM, avec aperçu,
étiquettes et versions nommées) pour un usage personnel, le tout sur votre propre machine.

Aucune dépendance : le serveur repose sur la bibliothèque standard de Python et sur SQLite, et le
frontend est écrit en JavaScript pur. L'interface est disponible en anglais, portugais (Brésil),
espagnol, japonais, français, chinois (simplifié), russe, allemand et guarani.

</div>

## Fonctionnalités

### Cartes mentales

![Carte mentale avec des branches colorées, des icônes emoji, des groupes, un commentaire et un lien](screenshots/fr/map.png)

Un éditeur de cartes mentales pensé pour le clavier : `Tab` ajoute un sous-sujet, `Enter` un sujet
frère, et les touches fléchées permettent de se déplacer.

- **Sujets :** texte, couleur, forme, styles de bordure et de ligne, icônes emoji, images, pièces
  jointes, commentaires et un lien web par sujet ; les branches se replient et se déplient, et se
  réorganisent par glisser-déposer.
- **Liaisons entre sujets :** reliez deux sujets quelconques par une liaison courbe dotée de sa
  propre couleur et de ses propres extrémités.
- **Sélection multiple et groupes :** `Ctrl`+clic sélectionne plusieurs sujets pour les mettre en
  forme, les déplacer, les copier ou les supprimer ensemble ; `Ctrl+G` les entoure d'un cadre, avec
  son nom et sa couleur.
- **Focus et présentation :** faites le focus sur une branche comme si elle constituait toute la
  carte, ou présentez la carte sujet par sujet.
- **Historique :** annuler et rétablir, plus un historique des versions qui conserve une copie
  toutes les 2 minutes d'édition (les 50 dernières) et permet de restaurer n'importe laquelle.
- **Copier-coller :** `Ctrl+C` / `Ctrl+X` / `Ctrl+V` fonctionnent entre les cartes et avec d'autres
  programmes (une branche devient une liste indentée, et une liste indentée devient une branche).
- **Export :** PNG, SVG, PDF et Markdown.
- **Demander au LLM :** le logo flottant ouvre une demande sur une carte. Les textes des sujets sont
  envoyés avec elle (jamais les images, pièces jointes, commentaires ni liens), et la réponse est
  une liste d'opérations : le LLM peut créer, renommer, mettre en forme, déplacer et supprimer des
  sujets, et en relier deux. Une réponse qui touche à des sujets existants demande d'abord
  confirmation, et un seul Ctrl+Z annule le tout. La même demande, ouverte depuis la barre d'un
  sujet sélectionné, ne porte que sur ce sujet et sa branche.

Trois dispositions, interchangeables à tout moment — carte mentale, organigramme et liste :

![Le même éditeur en disposition organigramme](screenshots/fr/map-org.png)

Le mode plan affiche la même carte sous la forme d'une liste indentée modifiable :

![Mode plan](screenshots/fr/outline.png)

L'assistant construit et réorganise la carte à partir d'une demande :

![Demande au LLM sur une carte mentale : le LLM et le modèle sélectionnés, et le prompt](screenshots/fr/map-assistant.png)

Depuis la barre d'un sujet sélectionné, la demande ne porte que sur ce sujet :

![Un sujet sélectionné et sa barre, où le logo de l'assistant interroge le LLM sur ce seul sujet](screenshots/fr/map-topic-bar.png)

### Tableaux

![Tableau avec des formes dessinées à la main, des flèches, des notes adhésives et le panneau de style](screenshots/fr/board.png)

Un tableau blanc à l'aspect dessiné à la main, pour les schémas et les croquis.

- **Outils :** rectangle, losange, ellipse, flèche, ligne, crayon, texte, note adhésive, image,
  gomme, pot de peinture, sélection au lasso et pointeur laser — chacun avec un raccourci d'une
  seule touche.
- **Panneau de style :** couleurs du trait et du fond, remplissage, épaisseur et style du trait,
  irrégularité, opacité, alignement du texte et police, ordre des calques, et un lien web par
  élément.
- **Canevas :** infini, avec déplacement et zoom ; le tableau se rouvre exactement là où vous l'avez
  laissé.
- **Copier-coller :** entre tableaux, ainsi que des images ou du texte provenant d'autres
  programmes.
- **Export :** PNG et SVG.
- **Annuler, historique et présentation :** la barre supérieure propose annuler et rétablir,
  l'historique des versions (toute version enregistrée peut être restaurée) et ▶, qui affiche le
  tableau en plein écran, ajusté au dessin, avec le pointeur laser en main.
- **Demander au LLM :** le même logo flottant ouvre une demande sur un tableau. Un résumé des formes
  (position, taille et texte, jamais les images) est envoyé avec elle, et la réponse est une liste
  d'opérations de dessin : le LLM peut créer des formes, des notes, des textes et des flèches, et
  modifier ou supprimer l'existant. Une réponse qui touche à des formes existantes demande d'abord
  confirmation, et un seul Ctrl+Z annule le tout.

L'assistant dessine à partir d'une demande, par-dessus ce qui se trouve déjà sur le tableau :

![Demande au LLM sur un tableau : le LLM et le modèle sélectionnés, et le prompt](screenshots/fr/board-assistant.png)

### Skills

![Éditeur de skill : le Markdown à gauche, l'aperçu en direct à droite](screenshots/fr/skill.png)

Les skills sont des fichiers Markdown destinés à servir d'instructions aux LLM — une bibliothèque
personnelle de prompts et de procédures.

- **Éditeur :** modes Édition, Divisé et Aperçu. Le volet Markdown affiche les numéros de ligne, met
  en évidence la ligne courante et colore les titres, les listes, les citations et le code. L'aperçu
  est une feuille qui se met à jour au fil de la frappe, n'exécute jamais de script et ne charge
  jamais d'image distante.
- **Côte à côte :** l'éditeur et l'aperçu défilent ensemble ; le bloc sous le curseur est signalé
  dans l'aperçu, et un clic dans l'aperçu place le curseur sur la ligne source.
- **Copier et télécharger :** « Copier » place le Markdown dans le presse-papiers et « Télécharger
  .md » l'enregistre dans un fichier au nom du skill.
- **Demander au LLM :** le logo flottant en bas à droite ouvre une demande au LLM par défaut des
  réglages. Tout le Markdown est envoyé avec elle et la réponse remplace le texte ; l'ancien texte
  reste dans l'historique des versions. La demande indique quel LLM et quel modèle vont répondre
  puis, une fois la réponse arrivée, combien de tokens sont entrés et sortis.
- **Étiquettes :** ajoutez des étiquettes sous forme de pastilles ; elles apparaissent dans la liste
  et la recherche les retrouve.
- **Versions :** en plus de l'historique automatique, « Enregistrer une version » conserve une
  version nommée qui n'est jamais purgée.

L'assistant envoie le skill et votre demande au LLM par défaut, et la réponse devient le texte :

![Demande au LLM sur un skill : le LLM et le modèle sélectionnés, et le prompt](screenshots/fr/skill-assistant.png)

N'importe quelle version peut être comparée au texte actuel, ligne par ligne, puis restaurée (le
texte actuel est d'abord versé dans l'historique) :

![Comparaison d'une version enregistrée avec le texte actuel](screenshots/fr/skill-versions.png)

Pendant la comparaison, l'éditeur et la comparaison défilent aussi ensemble, et la ligne sous le
curseur est signalée dans la comparaison.

### Notes

![Mur de notes : des fiches colorées avec des listes à cocher, des étiquettes et un rappel](screenshots/fr/notes.png)

Les notes sont des pense-bêtes pour ce qui ne demande pas une carte : une idée, une liste de
courses, une chose à ne pas oublier.

- **Mur :** chaque note est une fiche colorée ; les notes épinglées viennent en premier. La
  recherche porte sur les titres, les textes, les éléments et les étiquettes, et une étiquette
  filtre le mur. Faites glisser une note sur une autre pour réorganiser le mur, qui occupe toute la
  largeur de la fenêtre.
- **Texte ou liste :** une note est un texte libre ou une liste d'éléments à cocher, et passe de
  l'un à l'autre ; un élément se coche directement sur la fiche.
- **Couleur, épingle, étiquettes et image :** onze couleurs, une épingle pour garder une note en
  haut, des étiquettes et une image par note. Une image du presse-papiers se colle directement dans
  la note.
- **Rappel :** plus tard aujourd'hui, demain, la semaine prochaine, ou une date et une heure ;
  l'avis s'affiche tant que Brainstorm est ouvert dans le navigateur.
- **Comme tout document :** les notes se rangent dans des dossiers, apparaissent dans la liste et la
  recherche, vont à la corbeille, gardent un historique des versions, s'annulent et se rétablissent,
  et s'exportent en Markdown.

![Une note ouverte : une liste avec des éléments cochés, un rappel et une étiquette](screenshots/fr/note.png)

### Documents et dossiers

![Liste des documents avec dossiers, étiquettes, recherche et tri](screenshots/fr/list.png)

La page d'accueil répertorie tout ce que vous avez : cartes mentales, tableaux et skills, organisés
en dossiers et sous-dossiers.

- **Dossiers :** créer, renommer sur place, déplacer (par le menu ou par glisser-déposer) et
  supprimer ; les documents d'un dossier supprimé remontent d'un niveau.
- **Recherche et tri :** recherchez par nom (et par étiquette, pour les skills) dans tous les
  dossiers, corbeille comprise ; triez par date de modification ou par nom. Un sélecteur filtre le
  dossier ouvert par type de document.
- **Cartes / Tableaux / Skills / Notes :** chaque lien de la barre supérieure répertorie tous les
  documents de ce type, avec le dossier où chacun se trouve. Dans un dossier, le bouton vert
  **Nouveau** y crée une carte, un tableau, un skill ou une note.
- **Listes par type :** la liste de toutes les cartes, de tous les tableaux ou de tous les skills
  comporte un bouton vert qui crée un document de ce type, et un document ouvert affiche une flèche
  Retour qui ramène à la liste de son type.
- **Dupliquer, corbeille et restaurer :** la suppression demande confirmation et envoie le document
  à la corbeille, d'où il peut être restauré ou supprimé définitivement.

### Sauvegarde automatique

![Paramètres de sauvegarde avec la liste des sauvegardes présentes dans le bucket](screenshots/fr/settings-backup.png)

Sauvegarde la base de données et les pièces jointes vers Wasabi ou tout autre stockage compatible
S3, à intervalles réguliers et seulement en cas de modification. La restauration se fait en deux
clics, sauvegarde d'abord l'état actuel et fonctionne en tout ou rien. Détails dans [Sauvegarde
automatique vers Wasabi](#sauvegarde-automatique-vers-wasabi-ou-un-autre-s3).

### Clés API des LLM

![Paramètres des LLM : une fiche par fournisseur, celui par défaut étant mis en évidence](screenshots/fr/settings-llm.png)

Stocke les clés API d'Anthropic, OpenAI, Google Gemini, DeepSeek, OpenRouter ou d'un serveur
compatible OpenAI, avec un modèle par défaut pour chaque fournisseur et un fournisseur par défaut.
Les clés restent sur le serveur — l'écran n'en affiche que les derniers caractères — et servent aux
assistants des cartes, des tableaux et des skills, qui envoient leurs demandes au fournisseur par
défaut. Anthropic a un modèle par défaut intégré ; pour les autres fournisseurs, il faut indiquer le
modèle.

### Connexion et langues

![Page de connexion](screenshots/fr/login.png)

Une authentification facultative protège l'application (voir [Connexion](#connexion)). L'interface
est disponible en anglais, portugais (Brésil), espagnol, japonais, français, chinois (simplifié),
russe, allemand et guarani ; la langue se change depuis la barre supérieure et depuis la page de
connexion.

## Exécution avec Docker

```bash
mkdir -p data                  # avant le premier lancement : sinon Docker crée le dossier en tant que root
docker compose up -d --build
```

Ouvrez http://127.0.0.1:8080. Vos données se trouvent dans `./data` (cartes, tableaux, pièces
jointes, historique, corbeille et dossiers). Pour arrêter : `docker compose down`. Après avoir
modifié le code, relancez `docker compose up -d --build`.

Le conteneur utilise le port 8080 de votre machine ; il peut donc tourner en parallèle de
`python3 app.py` (port 8000). Si `docker ps` affiche une colonne PORTS vide, c'est que le port 8080
était occupé au démarrage du conteneur. Libérez le port et lancez
`docker compose up -d --force-recreate`.

Autre port : modifiez le premier nombre de `127.0.0.1:8080:8000` dans `docker-compose.yml` (le
second, 8000, est le port à l'intérieur du conteneur et ne change pas).

**Attention :** l'application communique en HTTP simple (le mot de passe et les données circulent en
clair) et ne répond que sur `127.0.0.1` et `localhost`. Pour y accéder depuis une autre machine,
utilisez un tunnel SSH (`ssh -L 8080:127.0.0.1:8080 user@server`) ; ne remplacez jamais le mappage
de port par `0.0.0.0`. Elle ne fonctionne pas derrière un reverse proxy sur un autre domaine : elle
rejette l'adresse.

## Connexion

Pour protéger l'accès, créez un fichier `.env` (modèle dans `.env.example`) :

```bash
cp .env.example .env    # puis modifiez l'utilisateur et le mot de passe
```

Lorsque `BRAINSTORM_USER` et `BRAINSTORM_PASSWORD` sont définis (dans `.env` ou comme variables
d'environnement, lesquelles sont prioritaires), l'application demande de se connecter ; sans eux,
elle s'ouvre sans authentification pour n'importe quel utilisateur ou programme de cette machine.
L'application ne démarre pas avec le mot de passe d'exemple de `.env.example`. La session dure 30
jours ; le bouton « Se déconnecter » se trouve en haut à droite. Après 10 mots de passe erronés en
10 minutes (au total, quelle qu'en soit la provenance), la connexion est bloquée pendant un certain
temps.

Avec Docker, `docker-compose.yml` transmet les deux variables au conteneur. Elles proviennent de
l'environnement de la personne qui lance la commande ou, si elles n'y sont pas définies, du fichier
`.env` :

```bash
BRAINSTORM_USER=ana BRAINSTORM_PASSWORD='a long password' docker compose up -d
```

Après avoir modifié l'utilisateur ou le mot de passe (d'une façon ou de l'autre), relancez
`docker compose up -d`.

## Emplacement des données

```
data/
├── brainstorm.db     ← cartes, tableaux, skills, historique, corbeille et dossiers (SQLite)
└── attachments/      ← images et pièces jointes, un dossier par document
```

Pour archiver sur un stockage externe, il suffit de conserver ces deux éléments. Lorsque
l'application est en cours d'exécution, copiez la base de données en toute sécurité de cette façon
(le fichier `.db` seul peut être en pleine écriture) :

```bash
python3 -c "import sqlite3, os; sqlite3.connect('data/brainstorm.db').backup(sqlite3.connect(os.path.expanduser('~/brainstorm-backup.db')))"
cp -r data/attachments ~/brainstorm-backup-attachments
```

La copie de la base de données contient aussi les hachages des sessions de connexion, une empreinte
(scrypt salé) de l'utilisateur et du mot de passe et, si elles sont configurées, les clés API et les
clés du stockage (en clair, table `settings`) : conservez-la en lieu sûr et utilisez un mot de passe
robuste. La sauvegarde automatique décrite ci-dessous exclut tout cela.

Ou bien arrêtez l'application (`docker compose down`) et copiez tout le dossier `data/`.

### Sauvegarde automatique vers Wasabi (ou un autre S3)

Dans **Paramètres ▾ → Configurer la sauvegarde (Object Storage)** : choisissez la région Wasabi (ce
qui renseigne l'endpoint `https://s3.<region>.wasabisys.com`), puis saisissez le bucket, le préfixe
(par défaut `brainstorm/`), la clé d'accès et la clé secrète, la fréquence (6 h, 12 h, quotidienne
ou hebdomadaire) et le nombre de sauvegardes à conserver (14 par défaut). Une fois la sauvegarde
automatique activée, l'application crée d'elle-même un fichier `brainstorm-YYYY-MM-DD-HHMMSS.tar.gz`
(UTC), seulement en cas de modification, et supprime du préfixe les plus anciens au-delà de la
limite ; « Sauvegarder maintenant » la lance immédiatement. L'endpoint doit être en `https://`.

L'archive contient la base de données et les pièces jointes, mais **pas** les clés API, les
identifiants du stockage, les sessions de connexion ni l'empreinte utilisateur/mot de passe. Pour
restaurer, choisissez une sauvegarde dans la liste et confirmez : l'application sauvegarde d'abord
l'état actuel (ce qui permet de revenir en arrière) ; le remplacement se fait en tout ou rien, ne
déconnecte personne et conserve les paramètres ; pendant l'opération, les écritures sont mises en
attente (elles répondent 503), et les onglets ouverts se rechargent à la fin. Une sauvegarde issue
d'une version plus récente de l'application est refusée.

**Configurer les LLM** regroupe les clés API (Anthropic, OpenAI, Gemini, DeepSeek, OpenRouter ou un
serveur compatible OpenAI) utilisées par les assistants des cartes, des tableaux et des skills :
elles sont stockées uniquement sur le serveur, et l'écran n'en affiche que la fin, le reste étant
masqué. Une demande envoie au fournisseur par défaut les textes des sujets de la carte, un résumé
des formes du tableau ou le texte entier du skill.

Pour conserver les pièces jointes directement sur un disque externe, utilisez
`BRAINSTORM_FILES=/path/to/disk` (avec Docker, voir le commentaire dans `docker-compose.yml`).

Au premier démarrage de la version à base de données, les données à l'ancien format (un fichier
`.json` par document) sont importées automatiquement ; les anciens fichiers sont conservés dans
`data/legacy-<date>/`.

## Exécution sans Docker

Il suffit de Python 3.10 ou d'une version plus récente :

```bash
python3 app.py        # http://127.0.0.1:8000  (ou : python3 app.py 8080)
```

Dans ce mode, le serveur redémarre de lui-même lorsque `app.py` change, et la page se recharge
lorsque `static/` change.

Variables facultatives : `BRAINSTORM_HOST` (par défaut `127.0.0.1`), `BRAINSTORM_DATA` (par défaut
`./data`), `BRAINSTORM_FILES` (par défaut `<BRAINSTORM_DATA>/attachments`) et `BRAINSTORM_USER` /
`BRAINSTORM_PASSWORD` (connexion ; voir plus haut). Sans authentification, l'application ne démarre
que sur une adresse locale ; pour écouter sur une autre adresse sans authentification (comme dans le
conteneur, qui ne publie le port que sur `127.0.0.1`), définissez `BRAINSTORM_ALLOW_NO_LOGIN=1`.

## Tests

```bash
python3 -m unittest test_app        # serveur
python3 -m unittest test_backup     # client S3 (SigV4), sauvegarde et restauration sur un faux S3
python3 -m unittest test_llm        # demandes au LLM, sur un faux fournisseur
python3 -m unittest test_llm_board  # ce que l'assistant des tableaux accepte du LLM
python3 -m unittest test_llm_map    # ce que l'assistant des cartes accepte du LLM
node --test tests/*.test.mjs        # logique des cartes, tableaux, skills et dossiers
node tests/e2e.mjs                  # de bout en bout dans Chrome headless (~1,5 min, six parties en parallèle)
```

Les tests Node nécessitent Node 22 ou une version plus récente ; les tests `e2e` requièrent en outre
`google-chrome` dans le PATH.

Les captures d'écran de ce README sont générées avec des données fictives par
`node tools/screenshots.mjs fr` (mêmes prérequis que les tests `e2e`) ; chaque README traduit
possède son propre jeu de captures, généré par la même commande avec son code de langue.

## Licence

Logiciel propriétaire : tous droits réservés, voir [LICENSE](LICENSE). Les icônes ([Tabler
Icons](static/LICENSE-tabler-icons.txt), MIT) et la police [Kalam](static/fonts/LICENSE-kalam.txt)
(SIL Open Font License) conservent leurs propres licences.
