Leçon 34 / 40 • Version française • Parcours principal

# Confidentialité, export et suppression du compte

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Exportez les données possédées et supprimez le compte avec les protections prévues.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Exportez tous les enregistrements possédés, sans secrets.

### Action 2

Exigez confirmation et mot de passe avant la suppression du compte.

### Action 3

Supprimez aussi les données liées et les tâches en arrière-plan. Expliquez séparément la conservation des sauvegardes.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_34_Code.zip
```

project_reference/services/api/main.py

project_reference/services/api/schemas.py

project_reference/apps/flutter_app/lib/features/settings/settings_page.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
@app.get("/api/v1/workspaces/{wid}/export")
def export(wid: str, r=Depends(repo)):
    workspace = r.require(wid)
    data = {"workspace": serialize(workspace)}
    # Export is complete, unlike the bounded UI snapshot. Never silently truncate user data.
    for model, name in [
        (Project, "projects"),
        (Task, "tasks"),
        (Entry, "entries"),
        (Conversation, "conversations"),
        (Audit, "audit_events"),
    ]:
        data[name] = [
            serialize(item)
            for item in r.db.scalars(select(model).where(model.workspace_id == wid))
        ]
    data["messages"] = [
        serialize(m)
```

Bloc de référence 2

```
Export: complete owned collections, format_version 1
Deletion: explicit confirmation + password where required
Foreign workspace export: denied
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/ac216837823ccead97d179357773015e22076718d425d1703d85dfbaa52404b6.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 34.1

Exportez toutes les collections du propriétaire, pas seulement l’aperçu limité du tableau de bord.

![Schéma pédagogique du point de contrôle 34.1](images/d88c99357aaee088cd6077fc41e60b0c03d5f5930f4453e8682f7e014192c2c3.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 34.2

Ajoutez format, version et provenance ; n’exportez jamais les secrets d’intégration stockés.

![Schéma pédagogique du point de contrôle 34.2](images/71032c779a317d7f88bea1d4a7a624c62068ad11a594cdbe8f4e130ad612b239.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 34.3

Authentifiez la suppression et exigez la confirmation littérale et le mot de passe si nécessaire.

![Schéma pédagogique du point de contrôle 34.3](images/58ee9329f234c666639ae3fdf97e75c45abe5019e31a5e03ec968fcf7dc5ed99.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 34.4

Supprimez en transaction et annulez les tâches ; incluez objets, vecteurs et caches lorsque ces modules sont intégrés.

![Schéma pédagogique du point de contrôle 34.4](images/eeb9f7e3b522ce7d69a379785f85a0259bbe2f4ab85793dc26ccd3895b56e547.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 34.5

Documentez séparément la rétention des sauvegardes et fournisseurs ; gardez uniquement l’audit autorisé.

![Schéma pédagogique du point de contrôle 34.5](images/ab4094010d62147c2c4c9cbd14c119d22efad35981680cad0b4c26a88dcb91c0.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Exporter complètement et supprimer volontairement

Exportez les données possédées et supprimez le compte avec les protections prévues.

### À réaliser

☐ Expliquez pourquoi l’export ne doit pas utiliser un aperçu limité.

☐ Identifiez la confirmation littérale de suppression.

☐ Distinguez rétention des sauvegardes et suppression active.

## Si vous êtes bloqué

Ne supprimez pas un compte contenant du travail nécessaire au cours.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

La suppression des données actives prouve-t-elle celle des sauvegardes ?

A. Oui, les cascades retirent toutes les sauvegardes

B. Seulement après actualisation du navigateur

C. Non, la conservation des sauvegardes dépend de l’opérateur

Indice : Ne supprimez pas un compte contenant du travail nécessaire au cours.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Décrivez la vraie portée de suppression et de rétention, y compris futurs objets, vecteurs et fournisseurs.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/34
