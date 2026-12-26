Leçon 26 / 40 • Version française • Atelier d’extension facultatif

# Exécution de workflows validés

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Validez les dépendances avant d’exécuter les nœuds d’un workflow et enregistrez leurs résultats.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Donnez aux nœuds des identifiants stables et des entrées/sorties typées.

### Action 2

Refusez dépendances manquantes, doublons et cycles. Attendez la fin des dépendances avant d’exécuter un nœud.

### Action 3

Sauvegardez sorties et états. Ajoutez approbations, annulation, limites de tentatives et budgets avant la production.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_26_Code.zip
```

code_examples/python/workflows.py

code_examples/python/test_lessons.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
"Tutorial synchronous DAG interpreter; not a scheduler or durable worker."

from collections.abc import Callable
from dataclasses import dataclass


@dataclass(frozen=True)
class Node:
    id: str
    kind: str
    dependencies: tuple[str, ...] = ()


def order(nodes: list[Node]) -> list[Node]:
    by_id = {n.id: n for n in nodes}
    if len(by_id) != len(nodes) or len(nodes) > 100:
        raise ValueError("Duplicate nodes or graph too large")
    if any(d not in by_id for n in nodes for d in n.dependencies):
```

Bloc de référence 2

```
outputs['b'] == 4
events[-1]['state'] == 'succeeded'
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 26.1

Définissez les nœuds avec identifiants stables, configuration typée et ports d’entrée et sortie.

![Schéma pédagogique du point de contrôle 26.1](images/63332194c785715dca1d3f26f649394242147c635cbc256549ca0eb8beec7d6b.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 26.2

Refusez doublons, dépendances absentes, cycles et types inconnus avant l’envoi.

![Schéma pédagogique du point de contrôle 26.2](images/622480f5a1b1f15fab42f96f21de343c673d8388b6346c2043f9373aa19701b5.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 26.3

Exécutez les nœuds prêts dans l’ordre topologique et enregistrez les vrais événements de succès et d’échec.

![Schéma pédagogique du point de contrôle 26.3](images/df71ccb075a89f0926d7b5838150c92a4258a3d2bbab5b0056a619987f90d4eb.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 26.4

Sauvegardez sorties et clés d’idempotence ; exigez approbation pour les nœuds à effets importants.

![Schéma pédagogique du point de contrôle 26.4](images/9665097b9efb1decb36b817f64884962a418cb5c3b8eeef89fa56b37a27cee44.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 26.5

Ajoutez attentes persistantes, boucles bornées, nouvelles tentatives, annulation et budgets par exécution.

![Schéma pédagogique du point de contrôle 26.5](images/612e3861ef8e841367c01e8398a1cef81118be6d9560935c915d5776060f292b.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Valider le workflow avant exécution

Validez les dépendances avant d’exécuter les nœuds d’un workflow et enregistrez leurs résultats.

### À réaliser

☐ Vérifiez la sortie réelle d’un gestionnaire suivant.

☐ Refusez les nœuds absents ou inconnus.

☐ Expliquez l’absence de doublon lors d’une nouvelle livraison.

## Si vous êtes bloqué

L’exemple DAG synchrone n’est ni une file, ni un planificateur, ni un système de reprise.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Où exécuter un workflow planifié ?

A. Seulement lorsque le canevas est visible

B. Sur le backend indépendamment du navigateur

C. Dans un rappel d’animation mobile uniquement

Indice : L’exemple DAG synchrone n’est ni une file, ni un planificateur, ni un système de reprise.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

La planification durable ne peut pas dépendre d’un appareil ou d’une application laissés éveillés.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/26
