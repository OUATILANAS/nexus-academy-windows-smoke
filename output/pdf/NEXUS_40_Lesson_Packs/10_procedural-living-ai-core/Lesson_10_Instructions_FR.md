Leçon 10 / 40 • Version française • Parcours principal

# Le noyau d’IA animé

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Étudiez une sphère calculée par code, ses états réels et l’arrêt de l’animation lorsqu’elle n’est pas visible.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Dans particle_core.dart, repérez comment les points forment une sphère en rotation.

### Action 2

Lancez le widget isolé. Réduisez les animations et masquez l’écran : le mouvement doit s’arrêter.

### Action 3

Reliez le noyau aux événements réels. Ne présentez pas voix ou collaboration comme des services terminés.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_10_Code.zip
```

code_examples/flutter/lib/particle_core.dart

project_reference/apps/flutter_app/lib/shared/motion/living_core.dart

project_reference/apps/flutter_app/lib/shared/motion/motion_system.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
import 'dart:math' as math;
import 'package:flutter/material.dart';
import 'motion_widgets.dart';

class LessonCore extends StatefulWidget {
  const LessonCore({super.key, this.visible = true, this.count = 90});
  final bool visible;
  final int count;

  @override
  State<LessonCore> createState() => _LessonCoreState();
}

class _LessonCoreState extends State<LessonCore>
    with SingleTickerProviderStateMixin, WidgetsBindingObserver {
  late final AnimationController clock;
  bool foreground = true;
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Widget pédagogique isolé](images/005758c445d41ae78cb02caae8a1634be0cae8a512db4b609d3288c5c2f9029b.png)

![Image 2 — Capture réelle de l’application](images/adf4d7f03ace173bb56c9b5262ae77da3bfc76e969d5f398a890b8f5e18a67ea.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 10.1

Construisez une sphère mathématique déterministe, faites-la tourner en 3D et dessinez de l’arrière vers l’avant avec une projection sûre.

![Schéma pédagogique du point de contrôle 10.1](images/d91add0dd6ab567f20f5bc6cd6ca7d84fe50e2caeb4cc3470ac10f163df4909d.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 10.2

Reliez l’horloge à CustomPainter.repaint pour éviter de reconstruire toute l’application à chaque image.

![Schéma pédagogique du point de contrôle 10.2](images/40fd2aa76f36fb7c629fcc79dde1d15611ac06ba1ab1918e0f844d1d51a6664c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 10.3

Limitez les particules, arrêtez en arrière-plan ou avec mouvement réduit et libérez contrôleurs et observateurs.

![Schéma pédagogique du point de contrôle 10.3](images/0ab2ea9adf94229969808de8f150c2e803465422923f86bab845d857d4d49245.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 10.4

Transmettez visible=false hors écran ; réutilisez VisibilityDetector et MotionClock dans l’application.

![Schéma pédagogique du point de contrôle 10.4](images/a7e2fe3d9aa34e5ce52fcc93df96c9842137defa2cb14f335a1d0802302067e9.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 10.5

Reliez le noyau aux vrais états de requête et d’écriture. N’inventez pas une activité vocale ou une collaboration.

![Schéma pédagogique du point de contrôle 10.5](images/6c61d9e65564ed2eb02f28584ed5462157fd4570005ce3ceba804d7ae7cd16cf.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Comprendre le noyau animé

Étudiez une sphère calculée par code, ses états réels et l’arrêt de l’animation lorsqu’elle n’est pas visible.

### À réaliser

☐ Trouvez l’horloge de repaint CustomPainter.

☐ Vérifiez un état fixe et accessible en mouvement réduit.

☐ Cachez le noyau ou passez en arrière-plan et vérifiez son arrêt.

## Si vous êtes bloqué

Utilisez le laboratoire Motion avec des états de test explicites.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Que représente ici la sphère procédurale ?

A. L’intelligence mesurée du modèle

B. Le microphone actif dans chaque état

C. L’état de l’application, pas le réseau neuronal réel

Indice : Utilisez le laboratoire Motion avec des états de test explicites.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

La géométrie définit l’identité visuelle. Les états opérationnels viennent d’événements réels ; les aperçus audio restent étiquetés.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/10
