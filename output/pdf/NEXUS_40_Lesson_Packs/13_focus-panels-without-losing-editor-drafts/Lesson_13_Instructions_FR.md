Leçon 13 / 40 • Version française • Atelier d’extension facultatif

# Mode concentration sans perdre le brouillon

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Activez le mode concentration sans recréer l’éditeur ni perdre le brouillon.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez focus_layout.dart et lancez l’exemple.

### Action 2

Saisissez un brouillon, activez puis quittez le mode concentration : le texte doit rester.

### Action 3

Testez sur téléphone et avec les animations réduites. Gardez une sortie visible et gérez Échap ou Retour.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_13_Code.zip
```

code_examples/flutter/lib/focus_layout.dart

code_examples/flutter/test/lessons_test.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
import 'package:flutter/material.dart';
import 'motion_widgets.dart';

class FocusLesson extends StatefulWidget {
  const FocusLesson({super.key});
  @override
  State<FocusLesson> createState() => _FocusLessonState();
}

class _FocusLessonState extends State<FocusLesson> {
  bool focus = false;
  final draft = TextEditingController();
  @override
  void dispose() {
    draft.dispose();
    super.dispose();
  }
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Widget pédagogique isolé](images/dd304e98b8b544f4504dd2102e87def08e19d71b8915eb2a7f47683d9eb71e07.png)

![Image 2 — Widget pédagogique isolé](images/4b98009cdbf94887ddc7ce686b18dc39ff0b29fd2dd35cccdf271d72d7edf467.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 13.1

Gardez un seul TextEditingController et le même éditeur pendant le changement de disposition.

![Schéma pédagogique du point de contrôle 13.1](images/f1ecda88e469a263716ac61484c5c13b421a30e7909d1f0febc009db6bd88036.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 13.2

Animez une largeur de panneau bornée, sans créer un deuxième éditeur de concentration.

![Schéma pédagogique du point de contrôle 13.2](images/e0ee15b35a4f6b313a19a1b80a913e0c09c4893c26b851306e54308a20f81329.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 13.3

Retirez focus et sémantique des panneaux cachés et arrêtez leurs horloges.

![Schéma pédagogique du point de contrôle 13.3](images/bf4fae91cb487edc4641a682474c38c605af26d71132971c16e3abf213f7a3f1.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 13.4

Gardez une sortie visible et ajoutez Échap et retour dans la structure de navigation.

![Schéma pédagogique du point de contrôle 13.4](images/b850fca2fc901ac467966a38f9a2a10f98f3a8e7343f8c338bf1818e679c1523.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 13.5

Sur mobile, tenez compte des panneaux déjà cachés. Le mouvement réduit applique la disposition immédiatement.

![Schéma pédagogique du point de contrôle 13.5](images/ca6105c00d7f5994de82ed03827638cf7df6d1e8e4a228625c7e15ac3aff88c6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Conserver le brouillon en mode concentration

Activez le mode concentration sans recréer l’éditeur ni perdre le brouillon.

### À réaliser

☐ Lancez les tests de conservation du brouillon.

☐ Vérifiez que les panneaux cachés ne reçoivent pas le focus.

☐ Trouvez une sortie visible du mode concentration.

## Si vous êtes bloqué

Gardez un seul TextEditingController dans les deux dispositions.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Le mode concentration crée-t-il automatiquement une session de minuteur durable ?

A. Oui, si le panneau s’anime

B. Oui, si le texte reste visible

C. Non, il faut enregistrer des horodatages

Indice : Gardez un seul TextEditingController dans les deux dispositions.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Le mode visuel et l’historique de concentration sont distincts. Un minuteur correct exige de vrais enregistrements de début, pause et fin.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/13
