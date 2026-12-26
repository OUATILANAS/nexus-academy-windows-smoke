Leçon 25 / 40 • Version française • Atelier d’extension facultatif

# Éditeur d’agents et suivi d’exécution

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Validez les définitions d’agents et affichez les événements réellement persistés.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Validez les champs du modèle, des permissions et du budget.

### Action 2

Enregistrez une version fixe de l’agent avant le lancement. Affichez les événements réellement persistés.

### Action 3

Montrez des états clairs. Reliez Annuler et Approuver à de vraies actions, et n’animez que les délégations réelles.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_25_Code.zip
```

code_examples/flutter/lib/event_views.dart

code_examples/python/agents.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
import 'package:flutter/material.dart';

class RunEvent {
  const RunEvent(this.sequence, this.label, this.state);
  final int sequence;
  final String label, state;
}

class RunTimeline extends StatelessWidget {
  const RunTimeline({super.key, required this.events});
  final List<RunEvent> events;
  @override
  Widget build(BuildContext context) => ListView.builder(
    itemCount: events.length,
    itemBuilder: (_, i) => ListTile(
      title: Text(events[i].label),
      subtitle: Text('${events[i].sequence} - ${events[i].state}'),
    ),
```

Bloc de référence 2

```
1 · queued
2 · running
3 · succeeded
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Widget pédagogique isolé](images/9fb783c96260de0af9bc89dc30f703aa20e3e039894a9d4c5de906485dd31406.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 25.1

Créez un formulaire typé et validez permissions, modèle et budget.

![Schéma pédagogique du point de contrôle 25.1](images/51da225257ecb744e5f4ef8c41c4fee35286765a4ad05574b1f87f08af5d2f0e.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 25.2

Sauvegardez des versions immuables de la définition avant de créer une exécution.

![Schéma pédagogique du point de contrôle 25.2](images/a68c1a6fc299a8d3f45a47d8d91b6d6ee56b1b659703b158e7604a725b785f5a.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 25.3

Chargez les événements réels persistants après un curseur autorisé et retirez les doublons à la reconnexion.

![Schéma pédagogique du point de contrôle 25.3](images/dc7331c4565843b883d4846f3a999b89babb68c55410ee1ee386cf1b68068162.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 25.4

Utilisez texte et chronologie pour attente, exécution, attente d’approbation, annulation, échec et succès.

![Schéma pédagogique du point de contrôle 25.4](images/9a4090e485644ba7e3416e32d566784ff179c0f0967af4169013bb8da7eb65f6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 25.5

Animez les communications uniquement à partir de vraies délégations et proposez de vraies actions d’annulation et d’approbation.

![Schéma pédagogique du point de contrôle 25.5](images/addcc50032b21516a72cad57bbd656a4682f7bad23012fdbeef60c72cb9722a9.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Afficher seulement les événements réels

Validez les définitions d’agents et affichez les événements réellement persistés.

### À réaliser

☐ Identifiez séquence et état terminal.

☐ Étiquetez les données de test.

☐ Décrivez l’API réelle pour approuver et annuler.

## Si vous êtes bloqué

RunTimeline est une vue ; créez séparément le stockage et l’abonnement aux événements.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Qu’est-ce qui doit animer une communication d’agent ?

A. Un minuteur aléatoire

B. Deux icônes d’agents affichées

C. Un événement réel et durable de délégation ou d’exécution

Indice : RunTimeline est une vue ; créez séparément le stockage et l’abonnement aux événements.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Les visuels doivent refléter de vrais événements, pas décorer une exécution inexistante.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/25
