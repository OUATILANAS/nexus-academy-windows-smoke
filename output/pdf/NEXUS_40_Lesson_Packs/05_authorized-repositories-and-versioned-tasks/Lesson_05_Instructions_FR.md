Leçon 05 / 40 • Version française • Parcours principal

# Accès autorisés et versions des tâches

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Vérifiez la propriété des espaces et le rejet des mises à jour périmées avant de confirmer une tâche.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez repository.py et trouvez la vérification du propriétaire de l’espace.

### Action 2

Suivez une mise à jour de tâche. Son projet doit appartenir au même espace ; une version périmée doit produire une erreur 409.

### Action 3

Terminez une tâche dans l’application. Affichez son nouvel état après confirmation du serveur. Comparez les captures avant et après.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_05_Code.zip
```

project_reference/services/api/repository.py

project_reference/services/api/main.py

project_reference/services/api/schemas.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
from fastapi import HTTPException
from sqlalchemy import select

from .models import Audit, Workspace


class WorkspaceRepository:
    def __init__(self, db, owner_id):
        self.db = db
        self.owner_id = owner_id

    def require(self, workspace_id):
        workspace = self.db.scalar(
            select(Workspace).where(
                Workspace.id == workspace_id, Workspace.owner_id == self.owner_id
            )
        )
        if workspace is None:
```

Bloc de référence 2

```
{"status":"done","version":2}
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/a6270cdde90919ad39b86ba09951d9c23d9036047d0f478252eed2f8ca9b9ab1.png)

![Image 2 — Capture réelle de l’application](images/591782f99c34532fb95b6827d34fc7f11c9d9be0ec5348e3e251ffa0655d5ee9.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 05.1

Récupérez l’utilisateur authentifié avec la dépendance existante.

![Schéma pédagogique du point de contrôle 05.1](images/04676ddd631ba51915733aa9224fa85ec8967a08d84f5fe609af0379dbd6c8bc.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 05.2

Vérifiez la propriété de l’espace avant toute ressource. Retournez le même 404 pour une donnée absente ou appartenant à autrui.

![Schéma pédagogique du point de contrôle 05.2](images/614dab846791a2c1f79f9eefe32bd497b92e99624462ea8908dc2b7af1d30809.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 05.3

Validez les champs de la tâche et vérifiez que son projet éventuel appartient au même espace.

![Schéma pédagogique du point de contrôle 05.3](images/860c820e7f3f1fc575bb7b7cc1f16ecfc2d639233e53b9f48886eb39783cf473.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 05.4

Comparez la version lors de la mise à jour. Retournez 409 si un autre client a déjà modifié la tâche.

![Schéma pédagogique du point de contrôle 05.4](images/4d7eb468a7fe4ac93eb502c9ae3a486d6fd0c7dca3e7d6a8574ee7b584919663.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 05.5

Après validation de la transaction seulement, mettez à jour l’audit et les données partagées du client.

![Schéma pédagogique du point de contrôle 05.5](images/a415c560c42f3ec6d86a130e7f7c03dd0db21a72c3c10bc26cb8b5a51a515bae.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Prouver l’isolation des espaces

Vérifiez la propriété des espaces et le rejet des mises à jour périmées avant de confirmer une tâche.

### À réaliser

☐ Trouvez require et record dans le dépôt.

☐ Identifiez le contrôle du projet entre espaces.

☐ Vérifiez qu’une écriture périmée ne change pas l’état enregistré.

## Si vous êtes bloqué

Utilisez deux comptes jetables pour tester l’isolation.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

L’ID d’espace choisi par le client donne-t-il une autorisation ?

A. Seulement si c’est un UUID

B. Non, le serveur doit vérifier la propriété

C. Oui, car l’interface ne montre que les espaces possédés

Indice : Utilisez deux comptes jetables pour tester l’isolation.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

Un identifiant valide n’accorde aucun droit. Le serveur doit limiter chaque ressource à l’espace autorisé.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/5
