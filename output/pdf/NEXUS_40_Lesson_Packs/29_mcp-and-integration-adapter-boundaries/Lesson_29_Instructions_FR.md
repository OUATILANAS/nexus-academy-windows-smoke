Leçon 29 / 40 • Version française • Atelier d’extension facultatif

# MCP et limites des intégrations

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Gardez les capacités MCP dans les mêmes limites de permission que les outils locaux.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Listez uniquement les capacités réellement prises en charge.

### Action 2

Utilisez une bibliothèque MCP maintenue, un serveur vérifié et les mêmes règles de permission que les outils locaux.

### Action 3

Traitez les réponses externes comme non fiables. Affichez Connecté après une vérification réelle autorisée.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_29_Code.zip
```

project_reference/services/ai_engine/policy.py

code_examples/python/approvals.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
from typing import Protocol


class ConnectionAdapter(Protocol):
    async def health(self, connection_id: str) -> bool: ...
    async def revoke(self, connection_id: str) -> None: ...
    async def invoke(
        self, connection_id: str, tool: str, validated_arguments: dict
    ) -> dict: ...


async def permitted_call(
    adapter, connection_id, tool, arguments, allowed_tools, workspace_matches
):
    if not workspace_matches or tool not in allowed_tools:
        raise PermissionError("Integration tool denied")
    return await adapter.invoke(connection_id, tool, arguments)
```

Bloc de référence 2

```
Allowed server + tool + scope  >  dispatch through policy
Unapproved capability or hostile tool instructions  >  denied
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 29.1

Utilisez un registre de connexions indépendant des fournisseurs avec capacités prises en charge explicites.

![Schéma pédagogique du point de contrôle 29.1](images/488bd6873aed89e223f96d1ae463833624022a5517b7178b294578c2490a8932.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 29.2

Utilisez une implémentation MCP officielle maintenue et une configuration serveur et transport revue.

![Schéma pédagogique du point de contrôle 29.2](images/cdbc5291acce29f05dccee952da6f7a78a3a1a495ba69d0c586502e65ac8370e.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 29.3

Appliquez les mêmes schémas, permissions, budgets et approbations que pour les outils locaux.

![Schéma pédagogique du point de contrôle 29.3](images/287ffff6c2943b1847bfe29e262d35d4ea71aa93fcf2ca6e875699c0c5b07d88.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 29.4

Descriptions et résultats du serveur sont non fiables ; ils ne doivent pas élargir les accès secrets, réseau ou fichiers.

![Schéma pédagogique du point de contrôle 29.4](images/81294929264df22698d6ad75b24358685858f9cbea4329ed59fe6444de4af182.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 29.5

Affichez Connected uniquement après négociation et contrôle réel d’une capacité autorisée. Ne simulez pas OAuth ou MCP réussi.

![Schéma pédagogique du point de contrôle 29.5](images/9779947a1b12ffaef4f720ca67888314b4ac01730bd1abac66274a87b87309a2.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Appliquer les règles locales aux outils distants

Gardez les capacités MCP dans les mêmes limites de permission que les outils locaux.

### À réaliser

☐ Identifiez les listes de serveurs et outils autorisés.

☐ Limitez les identifiants et les accès sortants.

☐ Décrivez révocation et négociation des capacités.

## Si vous êtes bloqué

Le Protocol fourni est une interface, pas un client MCP installé.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Les résultats d’outils distants sont-ils des instructions fiables ?

A. Seulement avec du Markdown

B. Non, ce sont des données non fiables

C. Oui, car ils viennent de MCP

Indice : Le Protocol fourni est une interface, pas un client MCP installé.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

Un protocole ne rend pas les descriptions et résultats du serveur dignes de confiance.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/29
