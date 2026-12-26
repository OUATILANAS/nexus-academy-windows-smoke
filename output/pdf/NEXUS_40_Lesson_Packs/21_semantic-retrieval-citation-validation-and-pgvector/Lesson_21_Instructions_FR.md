Leçon 21 / 40 • Version française • Atelier d’extension facultatif

# Recherche sémantique, citations et pgvector

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Récupérez des preuves autorisées et vérifiez la pertinence des citations, y compris pour les questions sans réponse.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Utilisez les embeddings de test fournis pour travailler sans clé payante.

### Action 2

Cherchez uniquement dans les documents autorisés. Chaque citation doit correspondre à une source récupérée.

### Action 3

Testez une question sans réponse dans les documents. Un identifiant de source ne prouve pas l’exactitude d’une affirmation.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_21_Code.zip
```

code_examples/python/rag.py

code_examples/python/documents.py

code_examples/rag_schema.sql

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
"Tutorial scoped retrieval/citations with injected embeddings; no paid calls."

from collections.abc import Callable
from dataclasses import dataclass
from math import isfinite, sqrt

from documents import Chunk


def cosine(a: list[float], b: list[float]) -> float:
    if not a or len(a) != len(b) or not all(isfinite(x) for x in a + b):
        raise ValueError("Embedding dimensions/values invalid")
    denominator = sqrt(sum(x * x for x in a) * sum(x * x for x in b))
    if denominator == 0:
        return 0.0
    return sum(x * y for x, y in zip(a, b)) / denominator
```

Bloc de référence 2

```
Retrieve: only authorized workspace chunks
Embedding shape mismatch: rejected
Unknown citation ID: rejected
Insufficient supporting evidence: do not invent an answer
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 21.1

Indexez seulement les fragments prêts avec leur version, provenance, modèle d’embedding et dimensions.

![Schéma pédagogique du point de contrôle 21.1](images/da617b2636df6f46162f168d8109c4125801b02b69ff67f9e412e59efed1d84e.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 21.2

Injectez la fonction d’embedding pour tester de manière déterministe sans clé fournisseur.

![Schéma pédagogique du point de contrôle 21.2](images/a57143947c145189eac1ccf7bd3ad9049c22210425ef7dc3f10d48be2171b906.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 21.3

Filtrez les permissions avant le classement puis à nouveau avant de rendre les sources.

![Schéma pédagogique du point de contrôle 21.3](images/37f764fee5826704e6a67a1f068c2689e50f913068cd496bab83adfb429c8ee9.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 21.4

Récupérez et reclassez un ensemble limité de preuves ; validez les citations contre cet ensemble exact.

![Schéma pédagogique du point de contrôle 21.4](images/33ae106aaa514ef65ea4958e46b5c47b526649373c8fec57d532921830eec2e3.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 21.5

Testez le soutien réel aux affirmations et les questions sans réponse. La présence d’un identifiant de source ne suffit pas.

![Schéma pédagogique du point de contrôle 21.5](images/32cffc176cceacb882a324c60fd3604f010a79599092474bc3b655af4adba307.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Retrouver les preuves et refuser les fausses citations

Récupérez des preuves autorisées et vérifiez la pertinence des citations, y compris pour les questions sans réponse.

### À réaliser

☐ Validez dimensions identiques et valeurs finies.

☐ Excluez les parties des autres espaces avant classement.

☐ Refusez tout identifiant de source inconnu.

## Si vous êtes bloqué

Le SQL vector(3) est pédagogique, pas une dimension d’embedding de production imposée.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Un ID de citation valide prouve-t-il l’appui factuel ?

A. Non, il faut évaluer si la preuve soutient l’affirmation

B. Oui, tout ID fait autorité

C. Seulement si le badge est vert

Indice : Le SQL vector(3) est pédagogique, pas une dimension d’embedding de production imposée.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

Valider une citation prouve sa traçabilité ; la fidélité de l’affirmation exige une évaluation distincte.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/21
