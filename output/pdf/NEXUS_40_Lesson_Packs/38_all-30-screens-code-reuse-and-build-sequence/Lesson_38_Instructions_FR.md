Leçon 38 / 40 • Version française • Leçon de référence

# Les 30 écrans : réutilisation et ordre de construction

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Planifiez les écrans comme des fonctionnalités complètes avec stockage, permissions et tests.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Choisissez une prochaine fonctionnalité dans la liste des écrans et réutilisez dossiers et dépôts existants.

### Action 2

Implémentez stockage et services avant moniteurs ou graphiques.

### Action 3

Signalez les écrans inachevés. Testez chargement, vide, erreur, succès, clavier et mobile.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_38_Code.zip
```

project_reference/docs/ROADMAP.md

project_reference/docs/PROGRESS.md

project_reference/docs/ARCHITECTURE.md

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
LessonState(
  loading: loading,
  empty: records.isEmpty,
  error: failureMessage,
  retry: reload,
  child: ListView.builder(
    itemCount: records.length,
    itemBuilder: (context, i) => ListTile(
      title: Text(records[i].title),
      onTap: () => openRecord(records[i].id),
    ),
  ),
)
```

Bloc de référence 2

```
Existing / partial screens: backed by real records and controls
BUILD NEXT screens: not completed services
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 38.1

Réutilisez les dossiers par fonctionnalité et les mêmes dépôts authentifiés entre écrans.

![Schéma pédagogique du point de contrôle 38.1](images/e8d7e182aa2e3b1a058abaab3d6c187f8cfc8f114116399a2ac48cf46ab76e50.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 38.2

Implémentez domaine, services et persistance avant les écrans de graphiques ou de surveillance décoratifs.

![Schéma pédagogique du point de contrôle 38.2](images/e577edd01b99db3f8c5f2c2f416d4bcdc401f7b7eeaf131099e3b323e9c3fd0a.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 38.3

Utilisez LessonState pour les états, RunTimeline pour les événements réels et les composants de mouvement accessibles existants.

![Schéma pédagogique du point de contrôle 38.3](images/65d5f2d5d83982a4f477a2520c2b7c8d97b902d5e88455519d64aaf0dfa8e7df.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 38.4

Cachez les écrans BUILD NEXT ou indiquez leur indisponibilité tant que leur action principale ne fonctionne pas.

![Schéma pédagogique du point de contrôle 38.4](images/69d75767391227a8ca59fd0bbddd51851eb395a52561dc423e824ba7a29ca89c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 38.5

Vérifiez tous les états, propriété, clavier, petit écran, grand texte et mouvement réduit pour chaque écran.

![Schéma pédagogique du point de contrôle 38.5](images/d3526792f52c5ccba1ca87ba08d0e50e47f7cdf87cd5dc9f1c8b3c5e1e9b464b.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Vérifier la carte complète des écrans

Planifiez les écrans comme des fonctionnalités complètes avec stockage, permissions et tests.

### À réaliser

☐ Identifiez les écrans tâches, notes et assistant existants.

☐ Identifiez les futurs services voix, agents et workflows.

☐ Rédigez un plan d’acceptation de fonctionnalité complète.

## Si vous êtes bloqué

Conservez les étiquettes BUILD NEXT dans votre bilan de fonctionnalités.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Créer une route d’écran termine-t-il une fonctionnalité ?

A. Seulement si tous les boutons sont visibles

B. Non, il faut aussi logique, stockage, permissions et tests

C. Oui, avec un design soigné

Indice : Conservez les étiquettes BUILD NEXT dans votre bilan de fonctionnalités.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

Une interface complète dépend d’une vraie logique et d’états honnêtes d’erreur et de permission.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/38
