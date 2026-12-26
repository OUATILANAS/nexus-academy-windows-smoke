Leçon 37 / 40 • Version française • Parcours principal

# Docker, CI et configuration de production

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Comprenez les contrôles Docker, CI et sécurité à compléter avant une mise en production.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Utilisez des secrets forts côté serveur, jamais dans le frontend.

### Action 2

Démarrez la base et les migrations. Redis et MinIO nécessitent encore leur intégration au projet.

### Action 3

Avant production : contrôles de livraison, HTTPS, quotas partagés, budgets, surveillance et sauvegardes testées.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_37_Code.zip
```

project_reference/docker-compose.yml

project_reference/.github/workflows/ci.yml

project_reference/infrastructure/docker/api.Dockerfile

project_reference/docs/DEPLOYMENT.md

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
services:
  postgres:
    image: pgvector/pgvector:pg16
    environment:
      POSTGRES_DB: nexus
      POSTGRES_USER: nexus
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD:?Set POSTGRES_PASSWORD in .env}
    volumes:
    - postgres_data:/var/lib/postgresql/data
    - ./infrastructure/database/init.sql:/docker-entrypoint-initdb.d/001-vector.sql:ro
    healthcheck:
      test:
      - CMD-SHELL
      - pg_isready -U nexus
      interval: 5s
      timeout: 3s
      retries: 20
  redis:
```

Bloc de référence 2

```
build/web/index.html
build/web/main.dart.js
GET /health  >  {"status":"ok","version":"0.1.0","demo_enabled":true}
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/74b72a9f358b05e969759ef456703b792c1c0c3c83b0afd9490d262c7ee63d76.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 37.1

Fournissez des secrets forts via .env en local et un gestionnaire de secrets en déploiement.

![Schéma pédagogique du point de contrôle 37.1](images/2a50e11e02807c951b23cac9af91554d9420ce0ecfaa7fdbf48dbbb47347d471.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 37.2

Lancez PostgreSQL avec pgvector et un exécuteur de migrations explicite ; Redis et MinIO nécessitent encore leur intégration.

![Schéma pédagogique du point de contrôle 37.2](images/6df8893d04cb03b4d0f1735ab1f113f2e2bba769cd58c411523eb7e00efc0e18.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 37.3

Exigez formatage, analyse, tests, migrations et compilation avant publication.

![Schéma pédagogique du point de contrôle 37.3](images/af9a103ff8d8676b7cc0e287f3422d010b7cc84937811923c547e50f9d347bb6.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 37.4

Utilisez HTTPS de même origine pour web et API, cookies sécurisés, origines autorisées et SSE sans mise en tampon.

![Schéma pédagogique du point de contrôle 37.4](images/0b30dfb71d0cc5ae1c4b0fbe320c0cf943dd80d4ebadaf9032a3ad3493c8a1c9.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 37.5

Ajoutez quotas, budgets, observabilité et sauvegardes testées avant comptes sensibles ou inférence payante.

![Schéma pédagogique du point de contrôle 37.5](images/853ce0c8a611e305d8771828611228d9cb1fc97e51cd73ff176cfde7fb9f33eb.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Préparer une publication sans fausse promesse

Comprenez les contrôles Docker, CI et sécurité à compléter avant une mise en production.

### À réaliser

☐ Validez sans supprimer de volumes.

☐ Identifiez les changements demo, cloud et cookie sécurisé pour production.

☐ Notez les vérifications conteneur, CI et natives réellement exécutées.

## Si vous êtes bloqué

Docker n’est pas nécessaire au cours SQLite. N’utilisez jamais down -v pour un redémarrage habituel.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Un fichier YAML CI prouve-t-il que la CI hébergée a réussi ?

A. Oui, si l’indentation est valide

B. Seulement avec trois jobs

C. Non, il faut un résultat d’exécution réel

Indice : Docker n’est pas nécessaire au cours SQLite. N’utilisez jamais down -v pour un redémarrage habituel.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

La configuration est un plan ; la preuve d’exécution doit venir de l’environnement cible réel.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/37
