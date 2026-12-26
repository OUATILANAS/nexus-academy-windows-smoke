Leçon 33 / 40 • Version française • Atelier d’extension facultatif

# Mode hors ligne, conflits et idempotence

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Préservez les versions et présentez les conflits hors ligne au lieu d’écraser les modifications récentes.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Stockez les modifications en attente avec leur version serveur initiale.

### Action 2

Envoyez chaque modification avec une clé unique. Refusez les versions périmées et les clés réutilisées pour un autre contenu.

### Action 3

Laissez résoudre les conflits. Arrêtez la synchronisation après perte d’accès et séparez les caches par compte.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_33_Code.zip
```

code_examples/python/offline.py

code_examples/python/test_lessons.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
"""Tutorial idempotent compare-and-swap sync transaction in one process."""

import threading
from dataclasses import dataclass


@dataclass(frozen=True)
class Mutation:
    key: str
    workspace: str
    record: str
    version: int
    text: str


class SyncStore:
    def __init__(self):
        self.records: dict[tuple[str, str], tuple[int, str]] = {}
```

Bloc de référence 2

```
Apply key k, base version 0  >  version 1
Replay identical key/payload  >  version 1
Same key, changed payload  >  rejected
New key with stale base version  >  conflict
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 33.1

Définissez cache, version serveur, modifications en attente, curseur et marqueurs de suppression.

![Schéma pédagogique du point de contrôle 33.1](images/e951e83953dbe5ba8a8aa2355bb06fb485348b9791b25784d8072bd3b3f542ff.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 33.2

Envoyez une clé d’idempotence, la charge exacte et la version de base pour chaque modification locale.

![Schéma pédagogique du point de contrôle 33.2](images/124489ed8ae9b250162d8ee4836565018880ca24652deed7b06911e20ec79b71.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 33.3

Vérifiez l’espace et refusez atomiquement les versions périmées ou une clé réutilisée avec une autre charge.

![Schéma pédagogique du point de contrôle 33.3](images/b34162378352c8a7ae1f7490c5c7d079f366a41a730bfde28b8faa5cf00023ee.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 33.4

Récupérez les changements par pages et avancez le curseur seulement après commit local.

![Schéma pédagogique du point de contrôle 33.4](images/3020b5937c71a317ab701c5c60de25babb41c7be6419ba04a5db33c505386706.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 33.5

Montrez la résolution des conflits ; arrêtez la synchronisation si les droits sont perdus et séparez les caches par compte.

![Schéma pédagogique du point de contrôle 33.5](images/ade8b0f8f21c49f38fb3a97ebc9f1df3c8af073f776ee26e5043bc6dda31f314.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Résoudre un conflit hors ligne

Préservez les versions et présentez les conflits hors ligne au lieu d’écraser les modifications récentes.

### À réaliser

☐ Vérifiez l’idempotence d’une livraison identique.

☐ Refusez une clé réutilisée avec d’autres données.

☐ Refusez écritures anciennes ou d’un autre espace.

## Si vous êtes bloqué

Le stockage pédagogique est en mémoire ; ajoutez file d’envoi persistante, curseur, suppressions et séparation des comptes.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Un conflit hors ligne peut-il écraser silencieusement un texte serveur récent ?

A. Non, proposer fusion ou choix

B. Oui, si l’appareil est plus récent

C. Oui, après une nouvelle tentative réseau

Indice : Le stockage pédagogique est en mémoire ; ajoutez file d’envoi persistante, curseur, suppressions et séparation des comptes.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

La synchronisation doit préserver le travail et rendre la résolution explicite.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/33
