Leçon 07 / 40 • Version française • Parcours principal

# Thèmes, écrans adaptatifs et états de l’interface

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Vérifiez les thèmes et une interface adaptative avec des états utiles de chargement, d’erreur et de succès.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Repérez les couleurs, espacements et tailles de texte dans le thème partagé.

### Action 2

Redimensionnez le navigateur du bureau au téléphone et vérifiez l’adaptation.

### Action 3

Vérifiez chargement, liste vide, erreur et succès. Prévoyez Réessayer et la navigation au clavier.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_07_Code.zip
```

project_reference/apps/flutter_app/lib/app/theme.dart

project_reference/apps/flutter_app/lib/app/shell.dart

code_examples/flutter/lib/motion_widgets.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
LayoutBuilder(
  builder: (context, box) {
    final wide = box.maxWidth >= 1100;
    return Row(children: [
      if (wide) const SizedBox(width: 224, child: Text('Navigation')),
      Expanded(child: activeWorkspace),
      if (wide && contextOpen)
        const SizedBox(width: 276, child: Text('Context')),
    ]);
  },
)
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/74b72a9f358b05e969759ef456703b792c1c0c3c83b0afd9490d262c7ee63d76.png)

![Image 2 — Capture réelle de l’application](images/aa5febfbb8c8ec21063c48e91aae38b13ce1d30d256e0523bc4925b34c75a761.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 07.1

Définissez une fois les couleurs, espacements et styles de texte ; assurez la lisibilité des thèmes clair et sombre.

![Schéma pédagogique du point de contrôle 07.1](images/7ac2cc89d83693b10a1665ef1ab735c42cbd4e0a342d285ec7417ef69378e2a7.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 07.2

Adaptez la disposition à l’espace disponible : trois panneaux sur grand écran, parcours ciblés sur mobile.

![Schéma pédagogique du point de contrôle 07.2](images/dc8c42689135725a7b850559878fba4781c5f9260ed89d786425d50d94127730.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 07.3

Prévoyez les états chargement, vide, erreur, hors ligne et données ou succès confirmés.

![Schéma pédagogique du point de contrôle 07.3](images/bf95f33784e6c2528cb573f655a6232b7aa3275739bb43ef4bb5d0e81420dc6f.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 07.4

Utilisez les vrais indicateurs asynchrones. Ne montrez pas de chargement animé sur un contenu statique déjà prêt.

![Schéma pédagogique du point de contrôle 07.4](images/9da67bd613fdaf6427ac62fafe3fbde56c06ea859beb6de06440d7c98fe3b328.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 07.5

Ajoutez une nouvelle tentative aux erreurs et gardez les libellés accessibles et le focus clavier utilisables.

![Schéma pédagogique du point de contrôle 07.5](images/19139204766297468caa404923103ab988bfc722924409861dfa7e7c4e8f6a47.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Vérifier trois tailles d’écran

Vérifiez les thèmes et une interface adaptative avec des états utiles de chargement, d’erreur et de succès.

### À réaliser

☐ Vérifiez l’absence de débordement à 320px.

☐ Augmentez le texte et vérifiez les actions du formulaire.

☐ Comparez la lisibilité des deux thèmes.

## Si vous êtes bloqué

Testez aussi les états erreur, vide et chargement.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Qu’est-ce qui doit déterminer la disposition adaptative des panneaux ?

A. Uniquement le nom de l’appareil

B. Le nombre de lignes en base

C. Les contraintes de contenu disponibles

Indice : Testez aussi les états erreur, vide et chargement.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Les contraintes LayoutBuilder représentent l’espace réel restant après les panneaux et le redimensionnement du navigateur.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/7
