Leçon 03 / 40 • Version française • Parcours principal

# Modèles de données et migrations

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Comprenez les relations de données, les versions et les migrations sans élargir les droits d’accès.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez models.py. Repérez les champs reliant tâches, projets et espaces de travail.

### Action 2

Repérez le champ version qui protège les modifications récentes. Après une modification du schéma, créez et vérifiez une migration.

### Action 3

Testez les migrations sur une base vide. Chaque requête doit rester limitée à l’espace autorisé.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_03_Code.zip
```

project_reference/services/api/models.py

project_reference/services/api/database.py

project_reference/alembic.ini

project_reference/infrastructure/database/env.py

project_reference/infrastructure/database/versions/afbf4e04e4db_initial_workspace_foundation.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
class Project(Base):
    __tablename__ = "projects"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uid)
    workspace_id: Mapped[str] = mapped_column(
        ForeignKey("workspaces.id", ondelete="CASCADE"), index=True
    )
    title: Mapped[str] = mapped_column(String(160))
    description: Mapped[str] = mapped_column(Text, default="")
    color: Mapped[str] = mapped_column(String(20), default="mint")


class Task(Base):
    __tablename__ = "tasks"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=uid)
    workspace_id: Mapped[str] = mapped_column(
        ForeignKey("workspaces.id", ondelete="CASCADE"), index=True
    )
    project_id: Mapped[str | None] = mapped_column(
```

Bloc de référence 2

```
No new upgrade operations detected.
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 03.1

Gardez les identifiants UUID en texte. Définissez les clés étrangères d’espace, les index et les contraintes avant l’interface.

![Schéma pédagogique du point de contrôle 03.1](images/b5d3dad2c48231b6e338f9669e8d0f6317b5ee769e982e8d71d9c49ca8ff677e.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 03.2

Ajoutez un numéro de version aux données modifiables et un schéma typé à chaque modification.

![Schéma pédagogique du point de contrôle 03.2](images/d5a1ecf5bdf12730a17eab421345d6a8550a888eee5c4f074c6d246caf71e2f1.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 03.3

Pour chaque changement de schéma, créez et relisez une migration Alembic. Testez une base neuve et une mise à niveau représentative.

![Schéma pédagogique du point de contrôle 03.3](images/660d0e435b96a06d87c2dc3d542d9c499456fc85a569e10079a5e849c7a9d5f6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 03.4

Exécutez les migrations par un seul acteur à chaque publication. N’appelez pas create_all au démarrage en production.

![Schéma pédagogique du point de contrôle 03.4](images/73f4a25dcf22e70fc8a0401ba846f5154142768fc3dc9cb2e733915844351a86.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 03.5

Cherchez les clés étrangères uniquement dans l’espace autorisé. Un identifiant choisi dans l’interface ne donne aucun droit.

![Schéma pédagogique du point de contrôle 03.5](images/75b590fa5dd6a5df05903f0ab9c5b0f8633f8c9e437752f1f7a1e901b2fbf48f.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Suivre une tâche jusqu’à sa sauvegarde

Comprenez les relations de données, les versions et les migrations sans élargir les droits d’accès.

### À réaliser

☐ Trouvez les clés étrangères d’espace dans models.py.

☐ Testez les migrations sur une base jetable.

☐ Expliquez le refus d’une version attendue périmée.

## Si vous êtes bloqué

Lisez la route de modification de tâche et sa mise à jour SQL conditionnelle.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Quel résultat doit produire une modification périmée ?

A. Un conflit 409 nécessitant une résolution

B. Un écrasement silencieux

C. Une deuxième tâche en double

Indice : Lisez la route de modification de tâche et sa mise à jour SQL conditionnelle.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

Les versions empêchent une ancienne modification d’écraser silencieusement une donnée plus récente.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/3
