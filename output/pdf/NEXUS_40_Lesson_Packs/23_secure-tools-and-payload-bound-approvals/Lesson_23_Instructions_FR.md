Leçon 23 / 40 • Version française • Atelier d’extension facultatif

# Outils sécurisés et approbations précises

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Liez les permissions et l’approbation à une proposition précise avant tout outil conséquent.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Validez les paramètres et les permissions de chaque outil.

### Action 2

Avant un changement important, montrez exactement l’action proposée.

### Action 3

L’approbation ne vaut que pour cette proposition, une seule fois. Revérifiez accès, budget et annulation avant exécution.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_23_Code.zip
```

code_examples/python/approvals.py

project_reference/services/ai_engine/policy.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
from dataclasses import dataclass


@dataclass(frozen=True)
class ToolRequest:
    workspace_id: str
    tool: str
    consequential: bool = False


class ToolPolicy:
    "Policy primitive only. No tool runner is enabled in the foundation milestone."

    @staticmethod
    def authorize(
        request: ToolRequest,
        workspace_id: str,
        allowed: frozenset[str],
```

Bloc de référence 2

```
Exact approved payload + scope + tool + expiry  >  allowed once
Changed payload / foreign workspace / expired / reused  >  denied
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 23.1

Enregistrez chaque outil avec nom et version stables et des schémas typés fermés d’entrée et de sortie.

![Schéma pédagogique du point de contrôle 23.1](images/a3e5ab8f662132ea34f1e421e1018da6801809f56f30d9410363b62653a39326.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 23.2

Vérifiez les permissions de l’espace, utilisateur et agent indépendamment du modèle.

![Schéma pédagogique du point de contrôle 23.2](images/a0b07a35b2721935346a1ca49ff7774c8385f05b35fdf1d31068d27af6497263.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 23.3

Pour une écriture importante, créez une proposition lisible et hachez sa représentation canonique.

![Schéma pédagogique du point de contrôle 23.3](images/e741088b5219dc59d1c98b95cd82db1858fcf29c6b7d2ff2de00a56776b3ff2c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 23.4

Approuvez uniquement la charge exacte, version cible, portée et expiration ; consommez l’accord une seule fois juste avant l’envoi.

![Schéma pédagogique du point de contrôle 23.4](images/08fc4dc863e5d18bf261d8af377427ffe2b11996f867206b5b00ea46df7bec87.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 23.5

Revérifiez permissions, budget et annulation ; exécutez sans doublon et traitez le résultat comme une donnée non fiable.

![Schéma pédagogique du point de contrôle 23.5](images/1aa541e65d1d21785a59dca2016b01914af2ac6230f26b6e8fd325c5f45c2c85.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Lier l’accord à l’action exacte

Liez les permissions et l’approbation à une proposition précise avant tout outil conséquent.

### À réaliser

☐ Refusez espace ou outil étranger.

☐ Refusez accord expiré ou déjà consommé.

☐ Refusez une charge modifiée après accord.

## Si vous êtes bloqué

La barrière de l’exemple est locale au processus ; la production exige une décision atomique persistante à usage unique.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Une consigne du modèle peut-elle remplacer une permission serveur ?

A. Oui, après assez de tentatives

B. Non, l’autorisation reste indépendante

C. Oui, si c’est urgent

Indice : La barrière de l’exemple est locale au processus ; la production exige une décision atomique persistante à usage unique.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

Les instructions des modèles, documents ou résultats d’outils ne peuvent pas accorder des droits serveur.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/23
