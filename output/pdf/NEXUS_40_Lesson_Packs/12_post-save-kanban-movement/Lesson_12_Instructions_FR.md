Leçon 12 / 40 • Version française • Atelier d’extension facultatif

# Déplacement Kanban après enregistrement

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Gardez la tâche dans son ancien état jusqu’à la confirmation de l’enregistrement.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez saved_task.dart et lancez l’exemple isolé.

### Action 2

Pendant l’enregistrement, gardez la tâche dans sa colonne initiale et bloquez les doubles clics.

### Action 3

Déplacez-la seulement après succès. En cas d’échec, gardez son ancien état et proposez de réessayer.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_12_Code.zip
```

code_examples/flutter/lib/saved_task.dart

project_reference/apps/flutter_app/lib/core/providers.dart

project_reference/apps/flutter_app/lib/features/productivity/projects_page.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
import 'package:flutter/material.dart';
import 'motion_widgets.dart';

class SavedTaskLesson extends StatefulWidget {
  const SavedTaskLesson({super.key, required this.save});
  final Future<void> Function() save;
  @override
  State<SavedTaskLesson> createState() => _SavedTaskLessonState();
}

class _SavedTaskLessonState extends State<SavedTaskLesson> {
  bool done = false, pending = false;
  String? error;
  Future<void> complete() async {
    if (pending || done) return;
    setState(() {
      pending = true;
      error = null;
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Widget pédagogique isolé](images/16ca37dec02cd912eebaa9d346d398a0a27dafdbc7e3532ab579a4cac3dbb7ce.png)

![Image 2 — Widget pédagogique isolé](images/6b0ce0feb09754d290d4e991705d5205bf508728cae2363623d6bb69fd1d402e.png)

![Image 3 — Widget pédagogique isolé](images/f5de901c5f5624f296d5e7cb790fb6408522a7e7f3390a7ed497ba35df302cde.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 12.1

Gardez la carte dans son ancien état tant que l’écriture avec version est en attente.

![Schéma pédagogique du point de contrôle 12.1](images/db0db8e3140ac6bbbafee4d8a89f1daaf3e1cc24c8bf50a6587b2019d84f017c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 12.2

Injectez l’écriture sous forme de Future, montrez l’attente et refusez les doubles clics.

![Schéma pédagogique du point de contrôle 12.2](images/cca0a9ad0bf459fea06c569b2fff1b17682108df48d35f13ff5a6c0b1be759d3.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 12.3

Déplacez la carte vers la position terminée uniquement après réussite de la sauvegarde.

![Schéma pédagogique du point de contrôle 12.3](images/f7fc2d6b8811b9681748efb7727f97653d4bc8b323a65ee1ae13c89cd72bc254.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 12.4

En cas de conflit ou d’échec, gardez l’ancien état et proposez erreur, nouvelle tentative ou rechargement.

![Schéma pédagogique du point de contrôle 12.4](images/13526570fa4594fce40b67fba03079dca0d902536e994d66a5daa596003af886.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 12.5

Utilisez un mécanisme réel de superposition ou FLIP entre colonnes, avec une seule identité accessible et libération à la navigation.

![Schéma pédagogique du point de contrôle 12.5](images/fecf3a4079557ea533f00d961d0c1f592095d59f2faa5391140f0e98f934aa81.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Déplacer la tâche après réussite seulement

Gardez la tâche dans son ancien état jusqu’à la confirmation de l’enregistrement.

### À réaliser

☐ Gardez la carte en cours pendant l’attente.

☐ Vérifiez qu’un échec ne marque jamais la carte terminée.

☐ Vérifiez le même état final immédiat en mouvement réduit.

## Si vous êtes bloqué

Le glissement entre colonnes exige des identifiants stables et les anciennes et nouvelles positions.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Que faire si l’enregistrement de l’état d’une tâche échoue ?

A. Garder l’ancien état et proposer de réessayer

B. Déplacer quand même vers Terminé

C. Masquer la tâche définitivement

Indice : Le glissement entre colonnes exige des identifiants stables et les anciennes et nouvelles positions.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

Le tableau doit refléter l’état confirmé du serveur. Une animation optimiste ne peut pas inventer un succès.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/12
