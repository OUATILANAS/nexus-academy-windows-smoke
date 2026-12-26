Leçon 27 / 40 • Version française • Atelier d’extension facultatif

# Canevas de workflows et déplacement des nœuds

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Déplacez les nœuds dans les coordonnées du graphe et sauvegardez leur position au bon moment.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Séparez les positions des nœuds du zoom et du déplacement de la vue.

### Action 2

Déplacez un nœud, actualisez les connexions et sauvegardez sa position après relâchement.

### Action 3

Validez les connexions côté service. Ajoutez le clavier et utilisez uniquement de vrais événements d’exécution.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_27_Code.zip
```

code_examples/flutter/lib/workflow_canvas.dart

code_examples/flutter/test/lessons_test.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
import 'package:flutter/material.dart';

class WorkflowLesson extends StatefulWidget {
  const WorkflowLesson({super.key});
  @override
  State<WorkflowLesson> createState() => _WorkflowLessonState();
}

class _WorkflowLessonState extends State<WorkflowLesson> {
  final positions = <String, Offset>{
    'trigger': const Offset(40, 70),
    'summary': const Offset(300, 70),
  };
  final transform = TransformationController();
  Offset? dragStart;
  @override
  void dispose() {
    transform.dispose();
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Widget pédagogique isolé](images/8afcbdb6ec6f38903bd3a974eb67ac6e03c38e00cad56564a2db6e13522fb588.png)

![Image 2 — Widget pédagogique isolé](images/1fe0f2355917a57a5de90084478fc9e618f82313d376e2048c997ff2baddba15.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 27.1

Séparez les coordonnées du graphe de celles de la vue avec TransformationController.

![Schéma pédagogique du point de contrôle 27.1](images/057da7216c4a0f58cf0ece5df4330b2b133af98385320a602b2757f70cc3b72c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 27.2

Donnez un identifiant stable à chaque nœud et conservez sa position dans l’éditeur.

![Schéma pédagogique du point de contrôle 27.2](images/9554696e3b6d98cc32a436a53a66f5c81d0013ca041d74a2a7826ef296b85319.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 27.3

Utilisez les déplacements locaux du glisser, redessinez les courbes et sauvegardez la position au dépôt ou après temporisation.

![Schéma pédagogique du point de contrôle 27.3](images/a81af3bb0530ef349cc18aac2474361e43e2fa9e1a36762364fda2b53665bf33.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 27.4

Validez les ports dans le service de workflow, pas seulement dans le dessin.

![Schéma pédagogique du point de contrôle 27.4](images/7747c897a53443df8f9200b6dd6e6e687f4c91d00edcd7557069c85ae3f5aa0c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 27.5

Ajoutez navigation et déplacement clavier, panneau de configuration, mini-carte et événements réels d’exécution.

![Schéma pédagogique du point de contrôle 27.5](images/9fdf2d36b46ef0639e523ab3d0a404b62466d4eb0834e3f3bc08cb409fb75f9e.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Garder les nœuds et leurs liens ensemble

Déplacez les nœuds dans les coordonnées du graphe et sauvegardez leur position au bon moment.

### À réaliser

☐ Lancez le test de glisser temporisé.

☐ Expliquez coordonnées locales et transformation de vue.

☐ Identifiez où sauvegarder la position au dépôt.

## Si vous êtes bloqué

Ajoutez une alternative clavier et de vrais événements avant un studio de production.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Le glissement doit-il écrire sur le serveur à chaque image ?

A. Non, enregistrer au relâchement ou avec un délai borné

B. Oui, pour plus de fluidité

C. Seulement avec un zoom élevé

Indice : Ajoutez une alternative clavier et de vrais événements avant un studio de production.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

Les gestes d’édition doivent rester locaux ; sauvegardez efficacement les changements volontaires.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/27
