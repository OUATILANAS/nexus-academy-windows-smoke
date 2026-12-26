Leçon 11 / 40 • Version française • Atelier d’extension facultatif

# Transition d’une carte projet vers son espace

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Testez une transition Hero locale vers un projet, sans confondre l’exemple avec un service distant complet.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez project_transition.dart et lancez l’exemple Flutter isolé.

### Action 2

Repérez les balises Hero correspondantes sur la carte et sa destination.

### Action 3

Ouvrez un projet puis revenez. Conservez le défilement et le focus ; testez la réduction des animations.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_11_Code.zip
```

code_examples/flutter/lib/project_transition.dart

code_examples/flutter/test/lessons_test.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
import 'package:flutter/material.dart';
import 'motion_widgets.dart';

class ProjectLesson extends StatelessWidget {
  const ProjectLesson({super.key});
  @override
  Widget build(BuildContext context) => Card(
    child: ListTile(
      title: Hero(
        tag: 'lesson-project',
        child: Material(
          color: Colors.transparent,
          child: Text(
            'Demo launch',
            style: Theme.of(context).textTheme.titleLarge,
          ),
        ),
      ),
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Widget pédagogique isolé](images/3a585760787a9864a4709c883291e61536aeddae8f3d8055b02414db43a5d3be.png)

![Image 2 — Widget pédagogique isolé](images/d5af359518f39b54d77ee6d0ac6f7bdfd2d71010b2550c3dc309643023dfb87a.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 11.1

Créez une vraie page de projet liée au même identifiant et au même dépôt de données.

![Schéma pédagogique du point de contrôle 11.1](images/49b1056d5c57c10ef12d561541f31e6a7cc83c06e6361d291e12a8c78a9e940f.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 11.2

Utilisez un Hero unique pour le titre ou la carte correspondante des deux écrans.

![Schéma pédagogique du point de contrôle 11.2](images/56a05e64af92334019596be55d0987d22058bf68d836d8588f19d8cf3ad50e4d.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 11.3

Conservez filtres et défilement lors de la navigation. Respectez le mouvement réduit dans les deux sens.

![Schéma pédagogique du point de contrôle 11.3](images/018ab3ac37439d486a83f02e6492eea6aa7854a3637d30fe3ef4f1cdc652dae5.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 11.4

Prévoyez un fondu de secours pour liens directs, éléments absents, sources invisibles et redimensionnement.

![Schéma pédagogique du point de contrôle 11.4](images/4f79e5a57a41c92be39f117389313478fe5888e44611fb88cbf152cdc38fdd28.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 11.5

Gardez l’activation clavier et restaurez le focus ; la transition ne doit pas retarder la requête.

![Schéma pédagogique du point de contrôle 11.5](images/6020a2e174ac0d6a1c8cf2b3599d3d208addf5b491173227b672209333d306e2.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Naviguer avec la même identité de projet

Testez une transition Hero locale vers un projet, sans confondre l’exemple avec un service distant complet.

### À réaliser

☐ Lancez le test Hero aller-retour.

☐ Identifiez le tag Hero partagé et unique.

☐ Décrivez le secours pour projet absent ou lien direct.

## Si vous êtes bloqué

Conservez l’historique et utilisez un fondu si la source a disparu.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

L’exemple de projet fournit-il un service de détails prêt pour la production ?

A. Oui, grâce au widget Hero

B. Non, il montre le fonctionnement local des routes

C. Oui, avec des données distantes persistées

Indice : Conservez l’historique et utilisez un fondu si la source a disparu.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

L’exemple isolé utilise un contenu de démonstration. Un vrai détail exige dépôt, identifiant, permissions et erreurs.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/11
