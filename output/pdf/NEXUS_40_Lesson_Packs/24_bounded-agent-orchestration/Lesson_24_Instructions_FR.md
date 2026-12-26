Leçon 24 / 40 • Version française • Atelier d’extension facultatif

# Orchestration d’agents avec limites

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Limitez temps, étapes, accès et budget des agents, et testez l’annulation.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Définissez outils, accès, nombre d’étapes, durée et budget de l’agent.

### Action 2

Utilisez seulement les outils de lecture fournis ; enregistrez les états réels de l’exécution.

### Action 3

Testez annulation et limites. Les sous-agents partagent le budget du parent et ne peuvent déléguer sans fin.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_24_Code.zip
```

code_examples/python/agents.py

code_examples/python/test_lessons.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
"""Tutorial bounded read-only agent; deterministic demo model in tests."""

import time
from collections.abc import Callable
from dataclasses import dataclass


@dataclass(frozen=True)
class AgentLimits:
    max_steps: int = 4
    timeout_seconds: float = 5


def run_agent(
    prompt: str,
    model: Callable,
    tools: dict[str, Callable],
    allowed: set[str],
```

Bloc de référence 2

```
Allowed read-only tool  >  tool_result  >  succeeded
Unknown tool  >  PermissionError
Repeated actions beyond limit  >  step budget exhausted
Cancellation before dispatch  >  cancelled
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 24.1

Configurez identité, modèle, outils, connaissances, mémoire, nombre d’étapes, délai et limites de jetons et coût.

![Schéma pédagogique du point de contrôle 24.1](images/2dbc5853fadeb1f9170a02542c3e35c45bbc404aa09c097b61a836a6f694b9d6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 24.2

Réservez le budget, chargez le contexte autorisé et demandez une action typée.

![Schéma pédagogique du point de contrôle 24.2](images/858976f79fb20558c29610a2dde5e1de91f69c36fc11e53bb67860dbad1ffca5.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 24.3

N’exécutez que les outils de lecture autorisés du tutoriel. Les écritures réelles passent par l’approbation.

![Schéma pédagogique du point de contrôle 24.3](images/0d18948117e5ef33abfc817c7c7fbec28a5ef452d80ecb14fc36fda9d8829aa0.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 24.4

Vérifiez annulation et délai entre les étapes ; sauvegardez chaque transition et résultat pour la reprise.

![Schéma pédagogique du point de contrôle 24.4](images/0a6009f6c3b04cffbbab54d3518a6ab6780948304f3f5c8ef354a3ce0f00821f.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 24.5

Prélevez les budgets des sous-agents sur celui du parent et limitez profondeur et cycles de délégation.

![Schéma pédagogique du point de contrôle 24.5](images/7a3bacf3a70b2f15c40dfeeefdcb6841d173a490acaf1531a9571c4927f0d8f5.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Arrêter une boucle d’agent incontrôlée

Limitez temps, étapes, accès et budget des agents, et testez l’annulation.

### À réaliser

☐ Vérifiez le succès d’un outil autorisé.

☐ Refusez un outil interdit.

☐ Testez épuisement des étapes et annulation.

## Si vous êtes bloqué

Une liste d’événements en mémoire n’est pas un moteur d’orchestration durable.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Cette boucle pédagogique synchrone peut-elle interrompre un outil bloquant ?

A. Non, la production exige des limites de temps ou de processus réelles

B. Oui, après toute sortie texte

C. Oui, car elle vérifie l’heure entre les étapes

Indice : Une liste d’événements en mémoire n’est pas un moteur d’orchestration durable.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

Les vérifications entre étapes ne peuvent pas interrompre un appel bloquant déjà lancé.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/24
