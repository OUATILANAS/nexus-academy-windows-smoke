Leçon 30 / 40 • Version française • Atelier d’extension facultatif

# Voix et traitement multimodal

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Utilisez des données audio réelles, des permissions explicites et une alternative textuelle.

Atelier facultatif : cet exemple n’est pas une fonctionnalité de production terminée. Commencez par les leçons 1 et 2. Intégrez réellement stockage, permissions et services, puis testez-les avant d’annoncer leur fonctionnement.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Demandez l’accès au microphone uniquement après une action de l’utilisateur.

### Action 2

Animez les niveaux audio capturés réellement. Transcrivez le son autorisé en appliquant les permissions habituelles.

### Action 3

Proposez le texte comme alternative. Arrêtez capture et lecture lors d’une interruption ou selon les règles de la plateforme.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_30_Code.zip
```

code_examples/python/experience.py

code_examples/flutter/lib/event_views.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
def rms(samples: list[float]) -> float:
    if not samples:
        return 0.0
    if not all(isfinite(x) and -1 <= x <= 1 for x in samples):
        raise ValueError("Expected normalized finite audio")
    return sqrt(sum(x * x for x in samples) / len(samples))
```

Bloc de référence 2

```
rms([1.0, -1.0]) == 1.0
rms([]) == 0.0
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Widget pédagogique isolé](images/273fa489201764fb28a75b73696e5c405d4d9bd49a3a284a0bd2d674e3361dba.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 30.1

Demandez micro, caméra ou fichiers après une action explicite et montrez un indicateur actif clair.

![Schéma pédagogique du point de contrôle 30.1](images/ab5e8a17373566292c1032c85ef7df22820e2aafcdc671a668b714b429d28d68.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 30.2

Capturez des échantillons normalisés via un adaptateur revu et calculez un affichage RMS ou FFT borné.

![Schéma pédagogique du point de contrôle 30.2](images/4d2a5cd43e9c0a860ea305379beb206e809e047413090fb202b087769a3aefd1.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 30.3

Diffusez vers une session STT autorisée avec limites de taille, régulation du flux et annulation.

![Schéma pédagogique du point de contrôle 30.3](images/88ce934579e384c2e7a32fa9b62170550f1b453d99b815a87e1e5a029253e868.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 30.4

Faites passer la transcription finale par les règles normales de conversation et outils ; animez la parole selon le vrai TTS.

![Schéma pédagogique du point de contrôle 30.4](images/82e5829ebdd8aface57b738aded377381a7db1961bf9b24b39a6ce6a7f814555.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 30.5

Fournissez une alternative texte et arrêtez capture et lecture lors d’interruption ou d’arrière-plan selon la plateforme.

![Schéma pédagogique du point de contrôle 30.5](images/8d3d7baa0b903f26ca6e53284c1fbfd7a0694c41581f0927cd2876ddb838bccc.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Rendre l’arrêt du micro véridique

Utilisez des données audio réelles, des permissions explicites et une alternative textuelle.

### À réaliser

☐ Refusez échantillons invalides ou non finis.

☐ Vérifiez que Microphone off ignore l’amplitude fournie.

☐ Expliquez quand demander une vraie permission.

## Si vous êtes bloqué

Cet exemple ne capture, ne transcrit et ne synthétise aucun audio.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Quand les effets d’écoute peuvent-ils être opérationnels ?

A. Pendant la capture réelle du microphone

B. Dès que la sphère devient cyan

C. Quand des amplitudes aléatoires existent

Indice : Cet exemple ne capture, ne transcrit et ne synthétise aucun audio.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

L’indicateur d’enregistrement reflète la capture réelle avec consentement et arrêt visible.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/30
