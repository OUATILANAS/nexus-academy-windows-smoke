Leçon 35 / 40 • Version française • Parcours principal

# Tests Python des algorithmes enseignés

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Exécutez les tests Python et relevez leurs vrais résultats et limites.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Exécutez les tests Python avec les commandes de la leçon.

### Action 2

Lisez les échecs avant de modifier le code. Testez réussites et refus attendus.

### Action 3

Simulez les appels payants. Notez les vrais résultats ; ces tests ne remplacent pas un audit de sécurité complet.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_35_Code.zip
```

code_examples/python/test_lessons.py

code_examples/python/test_oauth_token.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Pour les commandes Python avancées : après le premier lancement, ouvrez un terminal dans project_reference et activez l’environnement ci-dessous. Les commandes python -m utilisent ensuite les outils de cet environnement.

macOS / Linux — project_reference

```
source .venv/bin/activate
```

Windows PowerShell — project_reference

```
.venv\Scripts\Activate.ps1
```

Résultat attendu : le terminal affiche (.venv) ; python --version indique Python 3.12.

Bloc de référence 1

```
.venv/bin/python -m unittest discover -s ../code_examples/python -v
```

Bloc de référence 2

```
.venv\Scripts\python.exe -m unittest discover -s ../code_examples/python -v
```

Bloc de référence 3

```
import unittest

import httpx
from oauth_token import exchange


class TokenTests(unittest.IsolatedAsyncioTestCase):
    async def test_mock_exchange(self):
        def handler(request):
            self.assertIn(b"code_verifier=verifier", request.content)
            return httpx.Response(200, json={"access_token": "TEST_ONLY"})

        async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as client:
            result = await exchange(
                client,
                endpoint="https://provider.test/token",
                approved_host="provider.test",
                code="TEST_CODE",
```

Bloc de référence 4

```
Ran 34 tests
OK
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 35.1

Lancez les tests de domaine avec Python 3.12 ; utilisez l’environnement .venv existant pour les tests nécessitant httpx.

![Schéma pédagogique du point de contrôle 35.1](images/89be54024d948970b2c1796d5debd84b77dfc6885609acaefa24391e059d8351.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 35.2

Vérifiez succès et échecs de permissions, conflits et budgets.

![Schéma pédagogique du point de contrôle 35.2](images/6b4fc2402aaf397299cfb00b93d42ac62411014eb5977d1584ab0d2f93c000fb.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 35.3

Simulez les appels réseau et cloud dans les tests et identifiez les données de test.

![Schéma pédagogique du point de contrôle 35.3](images/d90ff4008195ceddb141b6ccde0a15761938b901fe86c0f6310f63480092617a.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 35.4

Ajoutez des tests d’intégration dépôt et API avant d’intégrer une leçon à l’application réelle.

![Schéma pédagogique du point de contrôle 35.4](images/a5bfd19845995e0edde28f4335556b78eb510c6adbd1f656f177d12061112725.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 35.5

Notez commandes, résultats et échecs non résolus. Ne prétendez pas avoir réalisé un audit de sécurité complet.

![Schéma pédagogique du point de contrôle 35.5](images/1e723c7cf9bc88fb0c253f3702094a9090d40968b7d7a4725cee1cb39cf4f674.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Exécuter les tests Python

Exécutez les tests Python et relevez leurs vrais résultats et limites.

### À réaliser

☐ Lancez tests domaine et OAuth simulé.

☐ Identifiez au moins un refus d’autorisation testé.

☐ Distinguez tests réussis et sécurité de production.

## Si vous êtes bloqué

Utilisez l’environnement .venv créé par le lanceur pour disposer de httpx.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Les tests HTTP simulés vérifient-ils la connexion réelle du fournisseur ?

A. Seulement avec une réponse 200

B. Non, ils vérifient le comportement attendu du protocole

C. Oui, y compris la facturation

Indice : Utilisez l’environnement .venv créé par le lanceur pour disposer de httpx.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

MockTransport évite comptes réels et coûts ; il vérifie seulement le comportement de l’implémentation.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/35
