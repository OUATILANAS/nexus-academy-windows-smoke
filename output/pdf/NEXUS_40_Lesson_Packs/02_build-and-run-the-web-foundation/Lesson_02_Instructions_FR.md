Leçon 02 / 40 • Version française • Parcours principal

# Compiler et lancer l’application web

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Lancez l’application avec une commande, puis vérifiez une tâche et une réponse de démonstration.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Commande de démarrage — choisissez votre système

macOS / Linux — dossier contenant START_NEXUS.py

```
python3.12 START_NEXUS.py
```

Windows — dossier contenant START_NEXUS.py

```
py -3.12 START_NEXUS.py
```

Attendez READY. Le premier lancement télécharge les dépendances et compile Flutter ; cela peut prendre quelques minutes. Gardez le terminal ouvert. Si le navigateur ne s’ouvre pas, visitez http://localhost:15188 et cliquez sur Explore a demo workspace.

Pour arrêter : Ctrl+C dans le terminal du lanceur. Au prochain démarrage, utilisez la même commande et le même dossier. Ne supprimez pas .env ni la base de données.

## Liens d’installation

Python 3.12: https://www.python.org/downloads/release/python-31212/

Flutter: https://docs.flutter.dev/install

Flutter 3.32.8: https://docs.flutter.dev/install/archive

## Actions à suivre

### Action 1

Installez Python 3.12 et Flutter 3.32.8 avec les liens ci-dessous, puis fermez et rouvrez le terminal.

### Action 2

Ouvrez le dossier de la leçon 1. Vérifiez la présence de START_NEXUS.py. Dans VS Code, choisissez Terminal → New Terminal.

### Action 3

Choisissez votre système ci-dessous et exécutez sa commande une fois. Pas d’activation manuelle ni de deuxième terminal.

### Action 4

Attendez le message READY. Le premier lancement télécharge les packages et compile l’application ; cela peut prendre quelques minutes. Gardez le terminal ouvert.

### Action 5

Le navigateur ouvre http://localhost:15188. Cliquez sur Explore a demo workspace. Aucun compte ni clé IA payante n’est nécessaire.

### Action 6

Créez une tâche et actualisez : elle doit rester. Terminez-la et retrouvez-la dans Tasks → Completed.

### Action 7

Ouvrez AI assistant, gardez Demo - simulated, envoyez un message et attendez Response saved.

### Action 8

Pour arrêter : Ctrl+C dans le terminal. La prochaine fois, relancez la même commande. Vos données restent dans le dossier du projet.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_02_Code.zip
```

project_reference/.env.example

project_reference/pyproject.toml

project_reference/uv.lock

project_reference/scripts/dev.sh

project_reference/scripts/web.sh

project_reference/apps/flutter_app/web/index.html

project_reference/apps/flutter_app/pubspec.yaml

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/fb1ecd6abf30a82f8c55f3c498bae89d9edd64aea11e8da7af6dab7988e25848.png)

![Image 2 — Capture réelle de l’application](images/74b72a9f358b05e969759ef456703b792c1c0c3c83b0afd9490d262c7ee63d76.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 02.1

Ouvrez http://localhost:15188 et cliquez sur Explore a demo workspace.

![Schéma pédagogique du point de contrôle 02.1](images/4671f219059242a88f840028026c10e586ae3d3e2b17eada057f94024bb236f1.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 02.2

Créez une tâche, actualisez la page et vérifiez que la tâche et la session sont conservées.

![Schéma pédagogique du point de contrôle 02.2](images/4ecccd40af23cb8b0642cb6e039f23db15c10dc44d91d963e19e0e4bdfca4ebe.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 02.3

Terminez la tâche. Dans Tasks, choisissez Completed. Actualisez et choisissez encore Completed : la tâche doit rester cochée.

![Schéma pédagogique du point de contrôle 02.3](images/63fb935e719e913c2819d4b286b7189459f92c3fe87c9b75b2cd6fd3d3310a29.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 02.4

Dans AI assistant, gardez Demo - simulated. Envoyez un message et attendez Response saved. La réponse est simulée, mais la requête locale et sa sauvegarde sont réelles.

![Schéma pédagogique du point de contrôle 02.4](images/806d070c18fa064639aad3187bb3662a68ec4d51e8bb7f02f46b7c0009cbb38c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 02.5

Vérifiez http://localhost:18080/health et http://localhost:18080/docs. Pour arrêter le lanceur, utilisez Ctrl+C dans son terminal.

![Schéma pédagogique du point de contrôle 02.5](images/cbb5efcd09b2a814f61f351ff12053f08d2be993fe0f8e4fd41a3e6d87f5bc41.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Lancer votre réplique web locale

Lancez l’application avec une commande, puis vérifiez une tâche et une réponse de démonstration.

### À réaliser

☐ Ouvrez le web sur 15188 et health sur 18080.

☐ Actualisez et retrouvez la tâche dans Completed.

☐ Rechargez une conversation Demo terminée et son message sauvegardé.

## Si vous êtes bloqué

Utilisez le lanceur unique, attendez READY et gardez son terminal ouvert.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Après avoir changé l’adresse API compilée dans Flutter web, que faut-il faire ?

A. Activer une clé IA payante

B. Recompiler l’application et faire correspondre l’origine autorisée

C. Actualiser seulement la page

Indice : Utilisez le lanceur unique, attendez READY et gardez son terminal ouvert.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

API_URL est compilée dans le bundle web ; la liste des origines API autorisées doit correspondre à l’URL du navigateur.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/2
