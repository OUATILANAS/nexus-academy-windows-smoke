Leçon 06 / 40 • Version française • Parcours principal

# Démarrage Flutter et injection des dépendances

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Suivez le démarrage Flutter et la mise à jour des données partagées via Riverpod.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez lib/main.dart. ProviderScope partage l’état avec les widgets.

### Action 2

Dans core/providers.dart, suivez le chargement de l’espace et l’enregistrement des changements.

### Action 3

Après un enregistrement, actualisez les données partagées. N’envoyez pas de mise à jour à un écran déjà fermé.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_06_Code.zip
```

project_reference/apps/flutter_app/lib/main.dart

project_reference/apps/flutter_app/lib/core/providers.dart

project_reference/apps/flutter_app/lib/core/models.dart

project_reference/apps/flutter_app/pubspec.yaml

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
import 'package:flutter/material.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

import 'app/app.dart';

void main() {
  WidgetsFlutterBinding.ensureInitialized();
  runApp(const ProviderScope(child: NexusApp()));
}
```

Bloc de référence 2

```
Create task  >  authorized POST  >  reload workspace
Dashboard and project board show the same saved task
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/74b72a9f358b05e969759ef456703b792c1c0c3c83b0afd9490d262c7ee63d76.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 06.1

Initialisez les liaisons Flutter avant les plugins et placez l’application dans ProviderScope.

![Schéma pédagogique du point de contrôle 06.1](images/7691747aff6eac77d78b7b8a94de3c08e538b8f5e671c7007e63dd0d126a3681.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 06.2

Séparez les contrôleurs Riverpod d’authentification et de chargement de l’espace.

![Schéma pédagogique du point de contrôle 06.2](images/cbafba14ee301a0b28944671ec4204ce4d76c793299e620b0e862ec34dffa92b.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 06.3

Les widgets observent AsyncValue ; les contrôleurs exécutent les requêtes. Aucun effet de bord dans build.

![Schéma pédagogique du point de contrôle 06.3](images/f9795098aae5ae06954503bc1d129eb29f4e31cf6895c7cc26b2a8f778772839.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 06.4

Après modification, rechargez ou actualisez les données du serveur pour garder tableau de bord, tâches et projets cohérents.

![Schéma pédagogique du point de contrôle 06.4](images/ae897d3132c2898e8fab4af03568d1c6b5becd62ad9997de0dc9585fd1999788.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 06.5

Annulez le travail inutile et vérifiez mounted lorsque l’opération peut durer plus longtemps que l’écran.

![Schéma pédagogique du point de contrôle 06.5](images/8c27a094205c070021d84fdf454b2964c13d7b2db68c13623c486661fda0b443.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Relier les données avec Riverpod

Suivez le démarrage Flutter et la mise à jour des données partagées via Riverpod.

### À réaliser

☐ Trouvez ProviderScope dans main.dart.

☐ Suivez WorkspaceController.createTask vers NexusApi.

☐ Comparez tableau de bord et tableau après sauvegarde confirmée.

## Si vous êtes bloqué

Cherchez createTask, updateTask et reload dans core/providers.dart.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Où placer normalement une modification par requête réseau ?

A. Dans un contrôleur ou dépôt applicatif

B. Dans la méthode build d’un widget

C. Dans la méthode paint d’un CustomPainter

Indice : Cherchez createTask, updateTask et reload dans core/providers.dart.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

build et paint servent au rendu ; les effets de bord appartiennent à la couche application ou données.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/6
