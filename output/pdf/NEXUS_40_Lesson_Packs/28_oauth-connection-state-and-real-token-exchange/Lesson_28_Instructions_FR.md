Leçon 28 / 40 • Version française • Atelier d’extension facultatif

# OAuth : connexion et échange réel de jetons

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Vérifiez les étapes OAuth réelles et ne confirmez une connexion qu’après un appel autorisé réussi.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Expliquez les permissions avant de demander la connexion d’un compte.

### Action 2

Créez et validez les valeurs uniques state et PKCE sur le serveur avant l’échange du code.

### Action 3

Chiffrez les jetons. Affichez Connecté seulement après un vrai appel réussi ; gérez expiration et révocation.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_28_Code.zip
```

code_examples/python/integrations.py

code_examples/python/oauth_token.py

code_examples/python/test_oauth_token.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
"""Tutorial OAuth PKCE/state validation; does not authorize a connection."""

import base64
import hashlib
import hmac
import secrets
from dataclasses import dataclass
from urllib.parse import urlencode, urlparse


@dataclass
class PendingOAuth:
    state: str
    verifier: str
    expires_at: float
    used: bool = False
```

Bloc de référence 2

```
Correct unused state + code + unexpired request  >  accepted once
Wrong state / reused / expired request  >  rejected
Token endpoint outside configured host  >  denied
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 28.1

Expliquez les portées et demandez volontairement l’autorisation externe.

![Schéma pédagogique du point de contrôle 28.1](images/8ec3405773fdd05be6b217a8551bdbd54fa1c10ab4f162c8946f32dd3ef89cd0.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 28.2

Créez state aléatoire et PKCE ; liez l’attente côté serveur à l’utilisateur, la session et l’expiration.

![Schéma pédagogique du point de contrôle 28.2](images/c617b7ff896e3dc409e26da2c14706afd52d293369bc7d8918f5e3ef14b3f3de.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 28.3

Validez le callback une seule fois puis échangez le code sur le point HTTPS fixe et approuvé.

![Schéma pédagogique du point de contrôle 28.3](images/96f114432c21ac05a1b9b7f3bc26fd918efa52100e0b08616062b8f14a6237f2.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 28.4

Chiffrez les secrets côté serveur, sérialisez le renouvellement et vérifiez un vrai appel API avant d’afficher Connected.

![Schéma pédagogique du point de contrôle 28.4](images/ed13a0d9b0ced376d0a92e3f655ec1c44b72b0f18ac84c4cfcac4ce296058723.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 28.5

Gérez révocation, perte de portée, rejeu des webhooks et curseurs de synchronisation avec audit.

![Schéma pédagogique du point de contrôle 28.5](images/9e70680d0d7d2bf87a690a8f6fa5342b258015625b79fd6b45d6160e48ac0e48.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Valider OAuth sans connecter de compte

Vérifiez les étapes OAuth réelles et ne confirmez une connexion qu’après un appel autorisé réussi.

### À réaliser

☐ Refusez state incorrect et callback réutilisé.

☐ Refusez un hôte de jeton non autorisé.

☐ Vérifiez code_verifier dans l’échange simulé.

## Si vous êtes bloqué

L’autorisation externe est facultative et intentionnelle ; ce défi ne nécessite aucun compte.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Quand une intégration peut-elle afficher « Connecté » ?

A. Quand son logo apparaît

B. Dès qu’un champ d’identifiants est rempli

C. Après authentification réelle et vérification API autorisée

Indice : L’autorisation externe est facultative et intentionnelle ; ce défi ne nécessite aucun compte.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Un formulaire ou transport simulé n’est pas une connexion externe authentifiée.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/28
