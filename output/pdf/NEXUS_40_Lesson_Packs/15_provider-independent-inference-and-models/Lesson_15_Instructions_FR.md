Leçon 15 / 40 • Version française • Parcours principal

# Modèles et fournisseurs d’IA interchangeables

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Comparez les fournisseurs derrière une interface commune, sans exposer les clés ni basculer silencieusement vers le cloud.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Comparez l’interface commune de providers.py et le fournisseur de démonstration.

### Action 2

Testez avec le fournisseur de démonstration sans clé payante.

### Action 3

Conservez les clés sur le serveur. Laissez choisir local ou cloud, sans bascule cachée vers le cloud.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_15_Code.zip
```

project_reference/services/ai_engine/providers.py

project_reference/services/api/tests/test_providers.py

project_reference/.env.example

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
class AIProvider(Protocol):
    async def stream(self, messages: list[dict], context: dict) -> AsyncIterator[str]: ...


class DemoProvider:
    async def stream(self, messages, context):
        tasks = [t for t in context.get("tasks", []) if t["status"] != "done"]
        prompt = messages[-1]["content"].lower()
        if any(word in prompt for word in ["plan", "today", "priorit", "task", "day"]):
            lines = [
                "### A little clarity for your day",
                "",
                (
                    "Start with one meaningful outcome. Here is an example plan b"
                    "ased on your open tasks:"
                ),
                "",
            ]
```

Bloc de référence 2

```
Demo: simulated, no API key required
Cloud: disabled by default
Catalog: configuration metadata, never provider keys
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/2baeec325673da5d7208422525cb847ddbad6dd48ef793a5a065b1739dbedfbc.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 15.1

Gardez un protocole asynchrone commun et un fournisseur de démonstration déterministe pour les tests sans clé.

![Schéma pédagogique du point de contrôle 15.1](images/28efbc804696d346e1c0d5a376b775fa36866ac48afc94d4a51cdf25fa8bcf9f.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 15.2

Normalisez les flux des adaptateurs et exigez les marqueurs de fin de chaque fournisseur.

![Schéma pédagogique du point de contrôle 15.2](images/e540168795defe1a7eede21404f31c79d05307609d21751f71284ce3152fa1b9.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 15.3

Exposez un catalogue sans secrets et une liste de modèles autorisés. Séparez configuration et connexion vérifiée.

![Schéma pédagogique du point de contrôle 15.3](images/4d800955f2af276a4a62183bfec1110a2b25e23b9b9d53fbab44972daa45a45c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 15.4

Rendez explicite le choix local ou cloud ; n’envoyez jamais silencieusement un contexte local vers le cloud.

![Schéma pédagogique du point de contrôle 15.4](images/4fae8947d65f83aec5f42de56102c1a5cbf6e9df0aad803dcbbff0d98eaab3ab.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 15.5

Ajoutez les capacités et des interfaces séparées pour embeddings, STT et TTS lorsque ces modules seront intégrés.

![Schéma pédagogique du point de contrôle 15.5](images/9c48eb36fc81ce5baf0f10a47da0f10825ec55a6082adaec17e3e8b1cf908f31.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Garder le choix du fournisseur explicite

Comparez les fournisseurs derrière une interface commune, sans exposer les clés ni basculer silencieusement vers le cloud.

### À réaliser

☐ Trouvez Demo déterministe et Ollama facultatif.

☐ Vérifiez l’absence de clés dans le catalogue.

☐ Gardez l’inférence cloud désactivée.

## Si vous êtes bloqué

Un document local ne doit jamais basculer silencieusement vers le cloud.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Une entrée configurée dans le catalogue prouve-t-elle la connexion ?

A. Non, configuration et connexion réelle diffèrent

B. Oui, si une étiquette s’affiche

C. Oui, pour toute URL HTTPS

Indice : Un document local ne doit jamais basculer silencieusement vers le cloud.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

Seule une requête réelle volontaire prouve qu’un fournisseur et un modèle sont utilisables.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/15
