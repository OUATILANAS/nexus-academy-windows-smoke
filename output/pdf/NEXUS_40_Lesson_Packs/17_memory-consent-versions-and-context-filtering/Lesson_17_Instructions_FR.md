Leçon 17 / 40 • Version française • Atelier d’extension facultatif

# Mémoire : consentement, versions et filtrage

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Appliquez consentement, version et expiration avant d’inclure une mémoire dans le contexte.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Repérez les règles de consentement, d’expiration, d’activation et de version dans l’exemple mémoire.

### Action 2

Excluez les mémoires désactivées, expirées ou non autorisées avant de construire le contexte de l’IA.

### Action 3

Montrez les mémoires utilisées. Une suppression doit aussi les retirer des index et des futurs contextes.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_17_Code.zip
```

code_examples/python/memory.py

project_reference/apps/flutter_app/lib/features/knowledge/entries_page.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
"Tutorial: explicit consent/version/retrieval rules; no automatic extraction."

from dataclasses import dataclass, replace


@dataclass(frozen=True)
class Memory:
    id: str
    workspace: str
    text: str
    version: int = 1
    enabled: bool = True
    expires_at: float | None = None
    sensitive: bool = False


def revise(memory: Memory, workspace: str, expected: int, text: str) -> Memory:
    if memory.workspace != workspace:
```

Bloc de référence 2

```
Active owned memory: included
Disabled / expired / foreign memory: excluded
Sensitive memory without consent: excluded
Stale version edit: conflict
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/b5a0b4b7dfcd9742c8177f17206b5f7e8e0ddd3e0b96842bd705158f0737feb1.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 17.1

Sauvegardez chaque mémoire avec provenance, portée, activation, expiration, sensibilité et consentement.

![Schéma pédagogique du point de contrôle 17.1](images/7bb56b18ee46d17a4eb46f28ae94e4e578a0983f5883fc39d5fa28c73031a4b1.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 17.2

Gardez des versions immuables et exigez la version attendue lors des modifications.

![Schéma pédagogique du point de contrôle 17.2](images/e3e91cf9ca3be5a3340c940fb1d234c0e2dc251b6891a510d99315d69026e53f.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 17.3

Filtrez espace, activation, expiration et consentement sensible avant classement et construction du contexte.

![Schéma pédagogique du point de contrôle 17.3](images/071db9f63c0faf6fb5b70abe8124ca2c962e4b1a84ce20ce10547539cf1b97d6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 17.4

Montrez les mémoires utilisées et refusez l’extraction automatique silencieuse de données sensibles.

![Schéma pédagogique du point de contrôle 17.4](images/103beded9a1b291c786023875050d16498156194d7c897af6e5949d59b6f7d7d.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 17.5

Désactivation et suppression doivent retirer les usages dans l’index, le cache et le contexte, pas seulement cacher la ligne.

![Schéma pédagogique du point de contrôle 17.5](images/815a6fe3ff2e027bdf44227eae8762af7013e6b38fafc7538fe14174c515c575.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Garder la mémoire sous contrôle utilisateur

Appliquez consentement, version et expiration avant d’inclure une mémoire dans le contexte.

### À réaliser

☐ Excluez les mémoires désactivées ou expirées.

☐ Excluez les autres espaces et données sensibles non approuvées.

☐ Refusez une modification avec version ancienne.

## Si vous êtes bloqué

Cette politique isolée n’implémente ni extraction automatique ni index sémantique persistant.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Une mémoire désactivée doit-elle rester dans le contexte suivant ?

A. Seulement dans une consigne plus longue

B. Non, l’exclure de la recherche et du contexte dérivé

C. Oui, si sa pertinence est élevée

Indice : Cette politique isolée n’implémente ni extraction automatique ni index sémantique persistant.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

Désactiver une mémoire doit arrêter son usage dans le contexte et les index, pas seulement la cacher.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/17
