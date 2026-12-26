Leçon 19 / 40 • Version française • Parcours principal

# Graphe de connaissances et relations réelles

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Affichez des relations autorisées et réelles, avec navigation et alternatives accessibles.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Utilisez uniquement les données autorisées et les relations réellement stockées.

### Action 2

Testez déplacement, zoom et sélection ; séparez les positions du graphe de celles de l’écran.

### Action 3

Proposez une liste lisible et la réduction des animations. Arrêtez le mouvement une fois la disposition stabilisée.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_19_Code.zip
```

code_examples/flutter/lib/event_views.dart

project_reference/apps/flutter_app/lib/features/knowledge/knowledge_graph.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
class KnowledgeEdge {
  const KnowledgeEdge(this.from, this.to);
  final String from, to;
}

class RelationshipView extends StatelessWidget {
  const RelationshipView({super.key, required this.nodes, required this.edges});
  final Map<String, String> nodes;
  final List<KnowledgeEdge> edges;
  @override
  Widget build(BuildContext context) {
    final selected = Map.fromEntries(nodes.entries.take(100));
    final rows = (selected.length / 4).ceil();
    return Semantics(
      label: selected.values.join(', '),
      child: InteractiveViewer(
        minScale: .5,
        maxScale: 3,
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/cdee0ec19cae25f433d47a5dd928f3453aa7b569e6a4e76420138c5d0e35400b.png)

![Image 2 — Widget pédagogique isolé](images/14d5a357f44c004bf91dcde7c1539e883684ddff7b7e74f996d025961e5b3e91.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 19.1

Chargez des données autorisées et des liens persistants dont le sens et la provenance sont connus.

![Schéma pédagogique du point de contrôle 19.1](images/c3e1f862b9db1a3c7d5548b918799e7c1e5cda14771acbb62eeb30027299e195.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 19.2

Gardez les positions en coordonnées du graphe et limitez le voisinage chargé.

![Schéma pédagogique du point de contrôle 19.2](images/1e54587620c1e8f8b8094a8210ba9eb8bd3ce145cf3b786cadca6daaa1805a40.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 19.3

Dessinez uniquement les liens fournis entre nœuds existants ; ajoutez libellés, sémantique et liste alternative.

![Schéma pédagogique du point de contrôle 19.3](images/c55452b753c8e8dd305554ae996114ca1e8b6895332c7b1b09e7e5adfaa053d6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 19.4

Utilisez InteractiveViewer pour le zoom et déplacement bornés ; chargez sélection et expansion via les dépôts.

![Schéma pédagogique du point de contrôle 19.4](images/87889c2d4cb8fbb22089575999d955a1e0c6603b1b280a06528dca319e4b80bb.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 19.5

Animez seulement lorsque le graphe est actif et arrêtez la physique une fois stable ou en mouvement réduit.

![Schéma pédagogique du point de contrôle 19.5](images/cfcb0d93dcc71180a9694070192a99e6e4d63b28dc4e6b9328893b9f7e1aa04c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Expliquer chaque lien du graphe

Affichez des relations autorisées et réelles, avec navigation et alternatives accessibles.

### À réaliser

☐ Identifiez l’appartenance à l’espace dans le graphe actuel.

☐ Lancez le test de graphe fourni.

☐ Distinguez lien enregistré et suggestion inférée.

## Si vous êtes bloqué

Utilisez la liste accessible si le canevas est difficile à manipuler.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Que signifient les liens de la constellation actuelle ?

A. Une similarité sémantique vérifiée

B. La communication entre agents

C. L’appartenance à un espace de travail

Indice : Utilisez la liste accessible si le canevas est difficile à manipuler.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Le graphe actuel évite les liens sémantiques inventés. Tout futur lien exige sens et provenance persistants.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/19
