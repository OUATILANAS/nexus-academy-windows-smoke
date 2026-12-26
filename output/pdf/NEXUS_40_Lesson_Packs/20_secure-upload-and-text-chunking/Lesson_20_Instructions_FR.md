Leçon 20 / 40 • Version française • Atelier d’extension facultatif

# Téléversement sécurisé et découpage du texte

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Validez les fichiers avant l’analyse et conservez la provenance lors du découpage des documents.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Vérifiez permissions, taille et type réel du fichier avant son analyse.

### Action 2

Analysez dans un worker limité. Conservez pages et positions lors du découpage.

### Action 3

Affichez le traitement et Réessayer. La suppression doit retirer le fichier original et ses données dérivées.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_20_Code.zip
```

code_examples/python/documents.py

code_examples/python/test_lessons.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
"Tutorial TXT ingestion only; other formats require sandboxed real parsers."

import hashlib
import re
from dataclasses import dataclass


@dataclass(frozen=True)
class Chunk:
    id: str
    workspace: str
    version: str
    start: int
    end: int
    text: str


def ingest_txt(
```

Bloc de référence 2

```
UTF-8 TXT  >  chunks with immutable version and offsets
source[chunk.start:chunk.end] == chunk.text
Binary / invalid UTF-8 / invalid overlap  >  rejected
```

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 20.1

Autorisez le dépôt et imposez les limites de taille, fichier et espace avant l’analyse.

![Schéma pédagogique du point de contrôle 20.1](images/029b08c2749bd34a2ac032f7c6cf6982b3cb22b909c1cb33e7cdeaf9b4a836b6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 20.2

Vérifiez le type réel et stockez en quarantaine avec des clés générées par le serveur.

![Schéma pédagogique du point de contrôle 20.2](images/c00886903b99af2a46c2d166a8f4afd0181eeb21d9bf8e6a2b72a214e7e79c23.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 20.3

Exécutez analyseurs et OCR avec peu de privilèges, ressources limitées et accès réseau sortant restreint.

![Schéma pédagogique du point de contrôle 20.3](images/61bd20e945d6d14d3cf60f0c132db806007a3051b07933a6ec8d895702a1a8b1.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 20.4

Gardez les positions du texte et les pages sources ; créez des identifiants de fragments déterministes par version immuable.

![Schéma pédagogique du point de contrôle 20.4](images/c290134dd5d5c74941de3d49201dbe2a9252da8d3c5b64e3db683a268e72dbc0.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 20.5

Montrez les étapes de traitement et la nouvelle tentative ; supprimez aussi les données dérivées lors de l’effacement.

![Schéma pédagogique du point de contrôle 20.5](images/db160be2574fbb9866b7bcd07e24d96a4c2450fc09cdc6b5cdc3d9e9a69c790c.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Découper un vrai fichier TXT en sécurité

Validez les fichiers avant l’analyse et conservez la provenance lors du découpage des documents.

### À réaliser

☐ Refusez fichier binaire ou UTF-8 invalide.

☐ Gardez le chevauchement inférieur à la taille du fragment.

☐ Comparez chaque fragment à sa plage dans la source.

## Si vous êtes bloqué

Incluez l’identifiant immuable de version dans l’identité des fragments.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

L’exemple TXT analyse-t-il aussi PDF, DOCX et OCR ?

A. Oui, si le contenu semble lisible

B. Non, il faut des analyseurs isolés propres à chaque format

C. Oui, en renommant les extensions

Indice : Incluez l’identifiant immuable de version dans l’identité des fragments.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

Cet exemple se limite au TXT. Les autres formats exigent analyseurs réels, quarantaine et limites de ressources.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/20
