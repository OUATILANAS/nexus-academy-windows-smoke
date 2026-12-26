Leçon 04 / 40 • Version française • Parcours principal

# Authentification, renouvellement et révocation

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Vérifiez le cycle de connexion, renouvellement et révocation, en protégeant les secrets.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez security.py. Vérifiez que les mots de passe sont stockés sous forme de hachages.

### Action 2

Suivez la connexion, le renouvellement et la déconnexion. Le renouvellement remplace l’ancien secret ; la déconnexion bloque les requêtes suivantes.

### Action 3

Lisez les règles des cookies et sessions dans le guide. Ne journalisez jamais mots de passe ou jetons.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_04_Code.zip
```

project_reference/services/api/security.py

project_reference/services/api/config.py

project_reference/services/api/schemas.py

project_reference/services/api/tests/test_api.py

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
def create_session(db: DB, user: User, response: Response, family=None):
    raw = secrets.token_urlsafe(48)
    session = Session(
        user_id=user.id, refresh_hash=digest(raw), expires=time.time() + 86400 * 30
    )
    if family:
        session.family = family
    db.add(session)
    db.flush()
    token = jwt.encode(
        {
            "sub": user.id,
            "sid": session.id,
            "exp": int(time.time()) + 900,
            "iat": int(time.time()),
            "iss": "nexus-ai",
            "aud": "nexus-client",
        },
```

Bloc de référence 2

```
Authenticated request: 200
Expired or revoked session: 401
Replayed refresh token: rejected; token family revoked
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/fb1ecd6abf30a82f8c55f3c498bae89d9edd64aea11e8da7af6dab7988e25848.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 04.1

Hachez les mots de passe avec Argon2id et validez-les à l’inscription et à la connexion. Ne les stockez jamais en clair.

![Schéma pédagogique du point de contrôle 04.1](images/7e14c425148f209d6c23349933512c9bd57f1ef86fc3ca78aa9a044e2a03c3c8.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 04.2

Créez une session révocable et un JWT d’accès court. Conservez uniquement le hachage du secret de renouvellement opaque.

![Schéma pédagogique du point de contrôle 04.2](images/8008e10c640148f8ceb0fe86dcd34ed2a1db66a12eb555058b0deeabf586b27d.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 04.3

Consommez et renouvelez le secret de façon atomique ; révoquez sa famille en cas de réutilisation. Sérialisez les renouvellements côté client.

![Schéma pédagogique du point de contrôle 04.3](images/d6b34d3ecd7e27a201c7133c3a9915545ef8b41b3068328c6aa021c2983ad450.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 04.4

Sur le web, utilisez un cookie HttpOnly, Secure en HTTPS de production et des origines autorisées. Sur les plateformes natives, utilisez le stockage sécurisé.

![Schéma pédagogique du point de contrôle 04.4](images/5ed9169c97d1d8b254146ac4d89ae39c3248ed6dfd555280826a7c00a43a9603.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 04.5

Vérifiez la révocation de session à chaque requête authentifiée. Ne journalisez jamais les secrets.

![Schéma pédagogique du point de contrôle 04.5](images/993be9d97e26f4bb1de5c695ee1e1b46683e32ebc8214e99dd98d52f00154e3f.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Suivre la rotation du renouvellement

Vérifiez le cycle de connexion, renouvellement et révocation, en protégeant les secrets.

### À réaliser

☐ Trouvez la vérification Argon2.

☐ Identifiez le renouvellement haché et le JWT de 15 minutes.

☐ Lancez les tests de régression d’authentification fournis.

## Si vous êtes bloqué

Lisez create_session, current_user et rotate ensemble.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Où conserver le secret de renouvellement dans un navigateur ?

A. Dans l’URL

B. Dans SharedPreferences accessible aux scripts web

C. Dans un cookie HttpOnly, Secure en HTTPS de production

Indice : Lisez create_session, current_user et rotate ensemble.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : C

Sur le web, les attributs du cookie et le contrôle Origin protègent le renouvellement. Le stockage natif suit une voie sécurisée distincte.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/4
