Leçon 32 / 40 • Version française • Atelier d’extension facultatif

# Analyses historiques et progression

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Construisez les analyses depuis des événements enregistrés et indiquez les estimations et les données absentes.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Enregistrez les vrais événements de tâche, concentration et usage après succès.

### Action 2

Choisissez un espace et une période. Ignorez les doublons et expliquez les mesures.

### Action 3

Utilisez des résultats réels avec un tableau accessible. Signalez les valeurs absentes ou estimées.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_32_Code.zip
```

code_examples/python/experience.py

project_reference/apps/flutter_app/lib/shared/motion/components.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
@dataclass(frozen=True)
class TaskEvent:
    workspace: str
    task: str
    status: str
    at: datetime


def completions(
    events: list[TaskEvent], workspace: str, start: datetime, end: datetime
) -> dict[str, int]:
    if (
        start.tzinfo is None
        or end.tzinfo is None
        or end <= start
        or any(e.at.tzinfo is None for e in events)
    ):
        raise ValueError("Ordered timezone-aware range required")
```

Bloc de référence 2

```
{"2026-01-01":1}
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 32.1

Enregistrez les vrais événements de statut, concentration, exécution et usage au commit.

![Schéma pédagogique du point de contrôle 32.1](images/def4f85236c5c3bb0ebe99b222b3dcfcc637699ef280cbd2984e25c27a1ed7fe.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 32.2

Choisissez plage et fuseau explicites dans un espace ; distinguez événements de fin, tâches uniques et état terminé actuel.

![Schéma pédagogique du point de contrôle 32.2](images/8ee0c4a936d270cf6e8e2b0d6dff15f28a35fc560f0a1c68c401eda0e2aadf8c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 32.3

Dédupliquez par identifiant stable et documentez le sens des agrégations.

![Schéma pédagogique du point de contrôle 32.3](images/d352e0e2622bc15d0ceeb4ca8612817d688d51f85e64c91f19e27254d53414a7.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 32.4

Animez uniquement de vraies valeurs agrégées et fournissez un tableau accessible.

![Schéma pédagogique du point de contrôle 32.4](images/38ddb1d67bde0fd3775383980c8096f813ed6137af7a49cfe232be9e0fad30ad.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 32.5

Utilisez le registre des coûts connus ou estimés ; signalez les données indisponibles au lieu d’inventer une tendance.

![Schéma pédagogique du point de contrôle 32.5](images/dc656aa8a691197542227ab09eb064d19082ec59112a61b0ec480537c790115a.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Produire un rapport de productivité honnête

Construisez les analyses depuis des événements enregistrés et indiquez les estimations et les données absentes.

### À réaliser

☐ Excluez les événements des autres espaces.

☐ Dédupliquez les identifiants répétés.

☐ Distinguez transitions et tâches uniques terminées.

## Si vous êtes bloqué

L’exemple regroupe par dates UTC ; la production exige un fuseau explicite et des identifiants stables.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

La photographie actuelle du tableau de bord prouve-t-elle une tendance passée ?

A. Seulement avec beaucoup d’exemples

B. Non, il faut des événements historiques stockés

C. Oui, en dessinant une courbe

Indice : L’exemple regroupe par dates UTC ; la production exige un fuseau explicite et des identifiants stables.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

Un graphique ne peut pas reconstruire des événements jamais enregistrés.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/32
