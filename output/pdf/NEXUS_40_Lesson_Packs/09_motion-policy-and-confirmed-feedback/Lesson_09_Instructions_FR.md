Leçon 09 / 40 • Version française • Parcours principal

# Règles d’animation et confirmation des actions

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Reliez les animations à des enregistrements réellement confirmés et respectez la réduction du mouvement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Dans motion_widgets.dart, repérez les durées partagées et la réduction des animations.

### Action 2

Lancez un enregistrement immédiatement et bloquez les clics répétés.

### Action 3

Affichez Enregistré uniquement après succès. Simulez un échec et vérifiez la possibilité de réessayer.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_09_Code.zip
```

code_examples/flutter/lib/motion_widgets.dart

project_reference/apps/flutter_app/lib/shared/motion/motion_system.dart

project_reference/apps/flutter_app/lib/shared/motion/action_feedback.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
import 'package:flutter/material.dart';

bool reduceMotion(BuildContext context) {
  final media = MediaQuery.of(context);
  return media.disableAnimations || media.accessibleNavigation;
}

class LessonButton extends StatefulWidget {
  const LessonButton({super.key, required this.save});
  final Future<void> Function() save;

  @override
  State<LessonButton> createState() => _LessonButtonState();
}

class _LessonButtonState extends State<LessonButton> {
  bool busy = false;
  String message = '';
```

Bloc de référence 2

```
Pending Future: Saving (no Saved label)
Successful Future: Saved
Rejected Future: Not saved. Try again.
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Widget pédagogique isolé](images/f536f1b93c79816b37b87426218d39d4f1531af56b90cfa42a3413eb7a0677d1.png)

![Image 2 — Widget pédagogique isolé](images/5138b4386b3e7a2eba5ed96cc0ca41a0a824f660180c65b907386885e5f91eb4.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 09.1

Les préférences système de réduction des animations et de navigation accessible passent avant l’intensité choisie.

![Schéma pédagogique du point de contrôle 09.1](images/5196db75e6c0384635d55052d405fddbe6316959cf679e96d1b35ee166475033.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 09.2

Centralisez durées et courbes. Limitez le retour animé et empêchez les envois répétés pendant l’attente.

![Schéma pédagogique du point de contrôle 09.2](images/8c7f861e9c10d143af541ec5b0234c549e045a9ae2bf4917b926bc74fe2231b3.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 09.3

Envoyez la vraie sauvegarde immédiatement, sans attendre l’animation.

![Schéma pédagogique du point de contrôle 09.3](images/90e7b0b85dac06350ec36798215495dd1e50bbcecbf96d52a3ab2410cf37281f.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 09.4

Affichez Saved uniquement après la réussite du Future. En cas d’échec, gardez une possibilité claire de réessayer.

![Schéma pédagogique du point de contrôle 09.4](images/9f337fb57f58c27b457e868c27d8a00974be5fe9981919b15e15e170f8720044.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 09.5

Pour les effets continus, isolez le repaint du peintre au lieu de reconstruire tout l’écran avec setState.

![Schéma pédagogique du point de contrôle 09.5](images/bde7a090fa9922eeec5518b400a928929aa3094640ba30c1adc714b763b6a8ec.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Ne pas célébrer une sauvegarde non confirmée

Reliez les animations à des enregistrements réellement confirmés et respectez la réduction du mouvement.

### À réaliser

☐ Lancez le test de sauvegarde en attente.

☐ Vérifiez l’absence de Saved avant fin du Future.

☐ Comparez mouvement normal et mouvement réduit système.

## Si vous êtes bloqué

Injectez un Completer pour garder la sauvegarde en attente dans le test widget.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Quand peut-on afficher « Enregistré » ?

A. Après confirmation du dépôt

B. Dès le clic sur le bouton

C. À la fin de l’animation

Indice : Injectez un Completer pour garder la sauvegarde en attente dans le test widget.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

L’animation ne prouve pas la persistance. Le succès doit suivre le vrai résultat d’écriture.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/9
