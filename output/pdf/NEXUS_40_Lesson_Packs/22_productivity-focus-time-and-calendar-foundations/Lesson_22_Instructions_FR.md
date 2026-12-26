Leçon 22 / 40 • Version française • Atelier d’extension facultatif

# Productivité, concentration et calendrier

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Distinguez échéances, événements et durée de concentration, avec approbation des changements importants.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Séparez dates d’échéance, horaires du calendrier et fuseaux horaires.

### Action 2

Calculez la concentration depuis les heures enregistrées de début, pause et fin, pas depuis les images d’animation.

### Action 3

Prévisualisez les changements importants avant validation. Exécutez les répétitions sur le serveur sans doublons.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_22_Code.zip
```

code_examples/python/experience.py

project_reference/apps/flutter_app/lib/features/productivity/tasks_page.dart

project_reference/apps/flutter_app/lib/features/productivity/projects_page.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
def elapsed_seconds(start: datetime, end: datetime) -> int:
    if start.tzinfo is None or end.tzinfo is None or end < start:
        raise ValueError("Ordered timezone-aware instants required")
    return int(
        (end.astimezone(timezone.utc) - start.astimezone(timezone.utc)).total_seconds()
    )
```

Bloc de référence 2

```
elapsed_seconds(start, start + timedelta(minutes=25)) == 1500
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 22.1

Séparez les échéances sans heure des instants planifiés avec fuseau horaire.

![Schéma pédagogique du point de contrôle 22.1](images/cd4328aafb79732d831811c3acb444b55c912bbbd356a9de7395971638f56602.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 22.2

Calculez la concentration à partir des heures enregistrées de début, fin et pause, pas des images d’animation.

![Schéma pédagogique du point de contrôle 22.2](images/a3e787ae61d0d87b6350987b36c294ad462c4078793a497553c2b3c2de0aa2a4.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 22.3

Validez dépendances, cycles de sous-tâches et versions attendues.

![Schéma pédagogique du point de contrôle 22.3](images/c1087e6bf70146d5213e5d9c0abe4b4091ad65518aac04a1049b303df50f8320.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 22.4

Avant une modification importante ou externe du calendrier, affichez les différences et demandez approbation.

![Schéma pédagogique du point de contrôle 22.4](images/650ed0cd2a54935696171fb16540090a0e31ad377b0d81d8e956a9cb9e8481e2.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 22.5

Exécutez les récurrences au serveur avec clés anti-doublon et règles explicites de fuseau et d’heure d’été.

![Schéma pédagogique du point de contrôle 22.5](images/3735a655bc267ca65500ad2de98a79183ea68793020ab76ff18e629ef278f2b7.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Mesurer correctement le temps de concentration

Distinguez échéances, événements et durée de concentration, avec approbation des changements importants.

### À réaliser

☐ Lancez le test elapsed_seconds.

☐ Refusez instants sans fuseau ou inversés.

☐ Distinguez date limite et événement planifié.

## Si vous êtes bloqué

Approbation calendrier, heure d’été et récurrence exigent encore des modèles persistants dédiés.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Pourquoi ne pas utiliser les ticks d’animation comme temps de référence ?

A. Les ticks sont toujours durables

B. Le contrôleur d’animation conserve le temps en base

C. La suspension et la planification peuvent perdre des ticks

Indice : Approbation calendrier, heure d’été et récurrence exigent encore des modèles persistants dédiés.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Les horodatages persistants permettent de reprendre le minuteur après suspension ou redémarrage.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/22
