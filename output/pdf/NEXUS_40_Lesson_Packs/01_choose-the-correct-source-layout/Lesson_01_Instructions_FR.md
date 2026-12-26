Leçon 01 / 40 • Version française • Parcours principal

# Choisir la bonne structure du projet

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Préparez un dossier reproductible avec les sources complètes et identifiez la racine de l’application et celle des exemples.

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

Téléchargez le ZIP de démarrage et extrayez-le dans un nouveau dossier. Ne travaillez pas dans l’aperçu du ZIP.

### Action 2

Ouvrez le dossier extrait dans VS Code. START_NEXUS.py et project_reference doivent être côte à côte. Choisissez Terminal → New Terminal.

### Action 3

Passez à la leçon 2 et gardez ce dossier ouvert. Vous y exécuterez une seule commande. Les autres leçons expliquent ensuite le code.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_01_Code.zip
```

README.md

CORRECTED_VERIFICATION.md

SHA256_MANIFEST.json

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 3

```
project_reference/
  pyproject.toml
  apps/flutter_app/web/index.html
code_examples/
illustrated_assets/
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 01.1

Dans le dépôt existant, lancez les commandes depuis nexus_ai. Les exemples se trouvent dans docs/handbook/code_examples.

![Schéma pédagogique du point de contrôle 01.1](images/803c2914c0097ef714760eadede915e6569c4f9731ae5c3790fa6746bd703c14.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 01.2

Extrayez le ZIP corrigé dans un dossier vide. Lancez les commandes dans project_reference ; code_examples est à côté. Vérifiez les fichiers web, icônes et polices.

![Schéma pédagogique du point de contrôle 01.2](images/e528336ff9940e5ffba42fb0d418e92aa43a6fa216df1f0a7ef92fd9d8a35345.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 01.3

Si une ancienne archive ne contient pas les fichiers de plateforme web, utilisez la récupération de la leçon 40 ou le ZIP corrigé.

![Schéma pédagogique du point de contrôle 01.3](images/9d550afa4a21213d262197ca861dbf3eea1c68f76e2f8fdcd48be8e1b30bacd6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 01.4

Un extrait du PDF n’est pas un fichier complet. Utilisez le fichier du ZIP avec ses imports ; ne créez pas une deuxième route ou application en collant l’extrait.

![Schéma pédagogique du point de contrôle 01.4](images/99192d2e87582cbf264f2be1bff9772e0a37bcb1a19ca1698c96cfa35d59a46a.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 01.5

La base web fonctionne. Les modules BUILD NEXT et les exemples isolés nécessitent encore leurs services, leur stockage et leur intégration.

![Schéma pédagogique du point de contrôle 01.5](images/fdadfd69207d7960547f16755578b7787fcf4d8ebe094dc335f9fed2f4d2b2c6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Préparer un dossier reproductible

Préparez un dossier reproductible avec les sources complètes et identifiez la racine de l’application et celle des exemples.

### À réaliser

☐ Trouvez project_reference/apps/flutter_app/web/index.html.

☐ Trouvez code_examples à côté de project_reference.

☐ Comparez un fichier fourni à SHA256_MANIFEST.json.

## Si vous êtes bloqué

Gardez une copie du ZIP pour restaurer un fichier de référence.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Quel dossier est la racine de l’application dans le ZIP illustré ?

A. code_examples

B. illustrated_assets

C. project_reference

Indice : Gardez une copie du ZIP pour restaurer un fichier de référence.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

project_reference contient le backend, les migrations et la base Flutter web exécutables. code_examples est un paquet pédagogique séparé.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/1
