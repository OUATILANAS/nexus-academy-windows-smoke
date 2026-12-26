Leçon 14 / 40 • Version française • Parcours principal

# Réponses en streaming et annulation

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Comprenez le streaming et sauvegardez uniquement les réponses dont l’achèvement est confirmé.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Dans la fonction chat de main.py, repérez les contrôles d’accès à la conversation et au modèle.

### Action 2

Suivez le flux de texte jusqu’au client Flutter.

### Action 3

Interrompez une réponse. Le texte incomplet doit être marqué non enregistré ; seule une réponse terminée est sauvegardée.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_14_Code.zip
```

project_reference/services/api/main.py

project_reference/apps/flutter_app/lib/core/api.dart

project_reference/apps/flutter_app/lib/features/assistant/assistant_page.dart

project_reference/apps/flutter_app/test/stream_test.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
@app.post("/api/v1/workspaces/{wid}/conversations/{cid}/stream")
def chat(
    wid: str,
    cid: str,
    data: ChatInput,
    request: Request,
    user=Depends(current_user),
    r=Depends(repo),
):
    conversation = r.record(Conversation, wid, cid)
    if user.demo and data.provider not in {"demo", "ollama"}:
        raise HTTPException(403, "Cloud inference is unavailable in demo accounts")
    try:
        provider = ProviderRegistry(settings).resolve(data.provider, data.model)
    except ValueError as exc:
        raise HTTPException(422, str(exc)) from None
    limiter.check((user.id, "chat"), limit=12)
    if data.provider == "demo" and not settings.demo_enabled:
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/2baeec325673da5d7208422525cb847ddbad6dd48ef793a5a065b1739dbedfbc.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 14.1

Autorisez l’espace et la conversation puis validez le modèle avant d’enregistrer le message utilisateur.

![Schéma pédagogique du point de contrôle 14.1](images/ee013a11d52b1a344f13e96b4b9572af9bd7602b42ec0d1f1723af733efe3e70.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 14.2

Chargez un historique limité puis envoyez au fournisseur choisi et diffusez les fragments JSON par SSE.

![Schéma pédagogique du point de contrôle 14.2](images/8510dbdd5fb41de5956389e5e53c6e5ccc5b959495575dc29ca8b4fc56334c80.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 14.3

Détectez déconnexion et annulation. Sauvegardez la réponse uniquement après le signal complet du protocole fournisseur.

![Schéma pédagogique du point de contrôle 14.3](images/8569dcc880ebe87f3d5e1e30610b914bf36686b99f811ebcca7d8f846e8dfd1f.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 14.4

Enregistrez la réponse dans une nouvelle transaction courte ; ne gardez pas une connexion DB pendant l’inférence.

![Schéma pédagogique du point de contrôle 14.4](images/3ca8251b367252a877c4d74c5a6e145bbc4db26c3da82c5b5d5662cb88a18a73.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 14.5

Analysez UTF-8 et SSE progressivement et indiquez qu’une réponse interrompue n’est pas sauvegardée.

![Schéma pédagogique du point de contrôle 14.5](images/c6504549130c3e906eaf6a34d8561fe99a845824a0709a8bd6837f352f406726.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Annuler honnêtement une réponse diffusée

Comprenez le streaming et sauvegardez uniquement les réponses dont l’achèvement est confirmé.

### À réaliser

☐ Rechargez une réponse complète sauvegardée.

☐ Annulez une seconde requête et vérifiez la mention non sauvegardée.

☐ Lisez le test des frontières UTF-8.

## Si vous êtes bloqué

Comparez les événements SSE delta, done et error.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

La fin du flux prouve-t-elle à elle seule la réussite du modèle ?

A. Seulement si le dernier caractère est une ponctuation

B. Non, il faut le signal de fin prévu par le fournisseur

C. Oui, toute déconnexion signifie la fin

Indice : Comparez les événements SSE delta, done et error.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

Une réponse interrompue ne doit pas être enregistrée comme terminée.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/14
