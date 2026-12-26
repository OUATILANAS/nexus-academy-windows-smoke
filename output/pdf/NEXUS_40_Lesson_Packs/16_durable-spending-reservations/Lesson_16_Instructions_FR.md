Leçon 16 / 40 • Version française • Atelier d’extension facultatif

# Réservations durables du budget

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Réservez le budget avant l’exécution et réconciliez les usages inconnus sans double facturation.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez budgets.py et repérez les coûts stockés en micro-unités entières.

### Action 2

Suivez un traitement : réservez son coût maximal, puis facturez une seule fois l’usage connu.

### Action 3

Testez doublons et délais dépassés. Un usage inconnu exige une vérification, pas une gratuité supposée.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_16_Code.zip
```

code_examples/python/budgets.py

code_examples/python/test_lessons.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
"Tutorial: atomic SQLite reservations, not provider billing reconciliation."

import sqlite3


def initialize(db: sqlite3.Connection) -> None:
    db.executescript("""
        CREATE TABLE IF NOT EXISTS wallet(
          owner TEXT PRIMARY KEY, available INTEGER NOT NULL CHECK(available>=0));
        CREATE TABLE IF NOT EXISTS reservation(
          run TEXT PRIMARY KEY, owner TEXT NOT NULL,
          amount INTEGER NOT NULL, actual INTEGER);
    """)


def reserve(db: sqlite3.Connection, owner: str, run: str, amount: int) -> bool:
    if amount <= 0:
        raise ValueError("Positive micro-unit reservation required")
```

Bloc de référence 2

```
Starting allowance: 100
Reserve 60  >  available 40
Settle actual 20  >  available 80
Repeat same settlement  >  available remains 80
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 16.1

Représentez l’argent en micro-unités entières, pas en nombres flottants.

![Schéma pédagogique du point de contrôle 16.1](images/2699d8403f90a6c7c6058438f2bb835d39491a40ffba74df72280688ad6c2f1a.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 16.2

Réservez le coût maximal autorisé avant l’envoi avec un identifiant d’exécution unique.

![Schéma pédagogique du point de contrôle 16.2](images/5f487d74101b01ae085b37bc47f385fafd06a9fafe63196d37421104a2c64578.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 16.3

Déduisez le budget de façon atomique et liez l’idempotence au propriétaire et au montant.

![Schéma pédagogique du point de contrôle 16.3](images/a594902800d47ab8208882e5901493c40096147913df14234a2b0398244b11d5.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 16.4

À la fin connue, comptabilisez l’usage réel une seule fois et restituez la réserve inutilisée.

![Schéma pédagogique du point de contrôle 16.4](images/fe1d061271fa6e58b881883dde775dcaffe536738c4eee4dc3a35b69d7530ae4.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 16.5

En cas de délai dépassé ou de coût inconnu, gardez un état à rapprocher. Une annulation n’est pas forcément gratuite.

![Schéma pédagogique du point de contrôle 16.5](images/ced402a4862292eae1f4a0f16ee37cb9aa57d7c910dbee977e0effac92704958.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Réserver avant de dépenser

Réservez le budget avant l’exécution et réconciliez les usages inconnus sans double facturation.

### À réaliser

☐ Vérifiez le refus si les fonds sont insuffisants.

☐ Vérifiez l’absence de double réservation identique.

☐ Vérifiez le rejet d’une comptabilisation contradictoire.

## Si vous êtes bloqué

L’exemple utilise des micro-unités entières et SQLite ; plusieurs workers exigent une vraie intégration transactionnelle.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Que faire si l’usage du fournisseur est incertain après un délai dépassé ?

A. Rembourser intégralement d’office

B. Réessayer sans limite

C. Réconcilier l’usage sans supposer un coût nul

Indice : L’exemple utilise des micro-unités entières et SQLite ; plusieurs workers exigent une vraie intégration transactionnelle.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Une requête annulée peut coûter de l’argent. La comptabilité durable doit gérer cette incertitude.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/16
