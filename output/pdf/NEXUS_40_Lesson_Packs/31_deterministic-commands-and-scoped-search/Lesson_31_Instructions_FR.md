Leçon 31 / 40 • Version française • Parcours principal

# Commandes déterministes et recherche ciblée

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Séparez recherche et modification, avec validation et aperçu des commandes.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Séparez la recherche des actions qui modifient les données.

### Action 2

Transformez la commande en prévisualisation modifiable, puis validez-la.

### Action 3

Demandez l’approbation des changements importants. Annulez les recherches périmées et gardez le clavier fonctionnel.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_31_Code.zip
```

code_examples/python/experience.py

project_reference/services/api/main.py

project_reference/apps/flutter_app/lib/app/shell.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
def parse_command(text: str) -> dict | None:
    match = re.fullmatch(r"create task:\s*(.{1,240})", text.strip(), re.I)
    if match:
        title = match.group(1).strip()
        if title:
            return {"action": "task.create", "title": title, "requires_preview": True}
    return None
```

Bloc de référence 2

```
{"action":"task.create","title":"Read","requires_preview":true}
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/d0700dab7dcbe105c0b74e85e3fe75859d5a8a41335b8823038c77927545663d.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 31.1

Séparez la recherche littérale des commandes qui modifient les données.

![Schéma pédagogique du point de contrôle 31.1](images/fa89d89b6a3232ce3b6b361c2f29794e7916c2c3fcaf6c5f6776bbea4278bd3e.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 31.2

Analysez une syntaxe déterministe en proposition typée avec aperçu modifiable.

![Schéma pédagogique du point de contrôle 31.2](images/c71e72ea12782a161c1d18a6fe00572da4456f032e40f59d46ceda1755beb4a1.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 31.3

Validez les propositions de l’IA avec les mêmes schémas et permissions.

![Schéma pédagogique du point de contrôle 31.3](images/79dd4def0745484716a9997292334e392f3a959bc0a270cb51b9e49a1510f9a7.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 31.4

Passez les opérations importantes par approbation ; ne lancez pas une commande simplement parce que le modèle l’a produite.

![Schéma pédagogique du point de contrôle 31.4](images/3e9c717f90d9bc173e233717ee81b3142223f18b1c7f634a87e98f6a7d26ffc6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 31.5

Annulez les recherches périmées et conservez focus et navigation clavier dans la palette.

![Schéma pédagogique du point de contrôle 31.5](images/a8c041e0fb4209da446759db006e1907961d3b6b4107261367406af6b8b6730d.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Prévisualiser avant d’exécuter

Séparez recherche et modification, avec validation et aperçu des commandes.

### À réaliser

☐ Acceptez la syntaxe déterministe documentée.

☐ Refusez le texte destructeur non pris en charge.

☐ Identifiez dépôt et politique utilisés après confirmation.

## Si vous êtes bloqué

La recherche et la navigation existantes sont distinctes de l’exécution de nouvelles actions.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

L’interprétation IA doit-elle appliquer directement une action importante ?

A. Oui, si le JSON est valide

B. Seulement après l’animation

C. Non, valider et prévisualiser via les règles habituelles

Indice : La recherche et la navigation existantes sont distinctes de l’exécution de nouvelles actions.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Même typée, une sortie reste une proposition non fiable nécessitant permissions et approbation.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/31
