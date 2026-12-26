Leçon 36 / 40 • Version française • Parcours principal

# Tests Flutter : animation et adaptation

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Testez les sauvegardes, brouillons, interactions et préférences de mouvement dans Flutter.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Exécutez les tests Flutter de la leçon.

### Action 2

Vérifiez qu’une sauvegarde en attente ou échouée n’affiche pas de succès et ne déplace pas la tâche.

### Action 3

Testez brouillons, largeur 320 px, Retour, glissement, écrans cachés et réduction des animations.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_36_Code.zip
```

code_examples/flutter/test/lessons_test.dart

project_reference/apps/flutter_app/test/motion_test.dart

project_reference/apps/flutter_app/test/workspace_motion_test.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
cd code_examples/flutter
flutter pub get
flutter test
```

Bloc de référence 2

```
import 'dart:async';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:nexus_code_lessons/focus_layout.dart';
import 'package:nexus_code_lessons/motion_widgets.dart';
import 'package:nexus_code_lessons/particle_core.dart';
import 'package:nexus_code_lessons/project_transition.dart';
import 'package:nexus_code_lessons/saved_task.dart';
import 'package:nexus_code_lessons/event_views.dart';
import 'package:nexus_code_lessons/workflow_canvas.dart';

Widget host(Widget child, {bool reduced = false}) => MaterialApp(
  home: MediaQuery(
    data: MediaQueryData(disableAnimations: reduced),
    child: Scaffold(body: child),
  ),
);
```

Bloc de référence 3

```
10 Flutter lesson tests: All tests passed!
40 application widget tests: All tests passed!
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Widget pédagogique isolé](images/f536f1b93c79816b37b87426218d39d4f1531af56b90cfa42a3413eb7a0677d1.png)

![Image 2 — Widget pédagogique isolé](images/f5de901c5f5624f296d5e7cb790fb6408522a7e7f3390a7ed497ba35df302cde.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 36.1

Gardez le Future de sauvegarde en attente pour prouver que le succès n’apparaît pas trop tôt.

![Schéma pédagogique du point de contrôle 36.1](images/709195ce2aa2406e2ab78a6d35a53652bbe1d446fc4c21e9b7e30d691e588a30.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 36.2

Testez l’échec avec position et état précédents conservés.

![Schéma pédagogique du point de contrôle 36.2](images/333fc4f4709bfc10047ac87e81f3c841c3c0701053224a26fd7891efe29a4093.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 36.3

Activez le mode concentration, réduisez à 320px et vérifiez que le brouillon reste.

![Schéma pédagogique du point de contrôle 36.3](images/10f70171804b6df088b00c7e06ecd59bd069f161fd29d7dc1e585d7a38f86255.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 36.4

Testez Hero aller-retour, arrêt du noyau caché ou en mouvement réduit, puis libération.

![Schéma pédagogique du point de contrôle 36.4](images/9c87ed4fdf39c50bb90996923d4aaacfe5aab8b65853c20cfe2c6aaed899c9b2.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 36.5

Utilisez de vrais gestes de pointeur temporisés pour le glisser et vérifiez les libellés liés à l’état.

![Schéma pédagogique du point de contrôle 36.5](images/c65a95e5376771b97b444d0b589ff601db4e011aebd9e53c3120c242fffd0fb6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Exécuter les tests Flutter

Testez les sauvegardes, brouillons, interactions et préférences de mouvement dans Flutter.

### À réaliser

☐ Lancez formatage et analyse Flutter.

☐ Lancez les 10 tests pédagogiques isolés.

☐ Distinguez-les des 40 tests widget de l’application.

## Si vous êtes bloqué

Pour les tests de leçon, utilisez code_examples/flutter, pas la racine de l’application.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Un test de widget certifie-t-il 60 FPS durables sur téléphone ?

A. Non, il faut profiler sur des appareils représentatifs

B. Oui, s’il se termine vite

C. Seulement si une particule est visible

Indice : Pour les tests de leçon, utilisez code_examples/flutter, pas la racine de l’application.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

Les tests fonctionnels et le profilage réel des images et de l’énergie répondent à des questions différentes.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/36
