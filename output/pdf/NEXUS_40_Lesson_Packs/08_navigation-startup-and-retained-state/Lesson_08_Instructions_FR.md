Leçon 08 / 40 • Version française • Parcours principal

# Navigation, démarrage et conservation de l’état

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Conservez les brouillons et l’historique de navigation tout en restaurant la session sans blocage.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez app.dart et suivez la restauration de session et le choix de la première page.

### Action 2

Saisissez un brouillon, changez de page et revenez : le texte doit rester.

### Action 3

Testez Retour, liens directs et redimensionnement. Les écrans cachés ne doivent ni s’animer ni prendre le focus.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_08_Code.zip
```

project_reference/apps/flutter_app/lib/app/app.dart

project_reference/apps/flutter_app/lib/features/onboarding/startup_intro.dart

project_reference/apps/flutter_app/lib/app/shell.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
class NexusApp extends ConsumerWidget {
  const NexusApp({super.key});
  @override
  Widget build(BuildContext context, WidgetRef ref) => MaterialApp.router(
    title: 'Nexus AI',
    builder: (context, child) => MotionHost(child: StartupIntro(child: child!)),
    debugShowCheckedModeBanner: false,
    theme: nexusTheme(Brightness.light),
    darkTheme: nexusTheme(Brightness.dark),
    themeMode: ref.watch(themeProvider),
    routerConfig: ref.watch(routerProvider),
    localizationsDelegates: GlobalMaterialLocalizations.delegates,
    supportedLocales: const [Locale('en')],
  );
}

class SessionGate extends ConsumerWidget {
  final String path;
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/4565caf2de69c7d267d01a5ac6488af385a3e27e8ffd12dc708c20cf45754b13.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 08.1

Restaurez la session indépendamment de l’introduction facultative et ignorable.

![Schéma pédagogique du point de contrôle 08.1](images/7f74bee97427f77b173bf50bf238eb44aeadd68623630abd73458fae1151e6e3.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 08.2

Protégez la destination selon la vraie session, pas selon un indicateur stocké dans les préférences.

![Schéma pédagogique du point de contrôle 08.2](images/e4c72fe5bb0d8536faa1bcbbd5e25c122a419dc720d77e228937c3eac6da8bfe.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 08.3

Gardez les écrans et brouillons visités montés ; désactivez horloges, focus et Hero lorsqu’ils sont inactifs.

![Schéma pédagogique du point de contrôle 08.3](images/5bddab7d284f51a5c345f67c7463ea9060d9d0f0d71d811e2d2e1d67dcb21ecb.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 08.4

Utilisez les clés de page GoRouter et des étiquettes Hero uniques.

![Schéma pédagogique du point de contrôle 08.4](images/3bad0aaf6d4ba6bc1561fef61c70d6fc79b8630a72b2c1a61159a72a5a8caa03.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 08.5

Testez liens directs et retour pendant le streaming, la saisie et le redimensionnement.

![Schéma pédagogique du point de contrôle 08.5](images/b275cbe9e6e263a2ff353ee915f2accb660ca2431bf4043b3007bd2474fa49b3.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Garder un brouillon pendant la navigation

Conservez les brouillons et l’historique de navigation tout en restaurant la session sans blocage.

### À réaliser

☐ Gardez un brouillon lors du changement d’onglet.

☐ Testez le retour depuis Core space.

☐ Vérifiez l’arrêt des horloges des écrans inactifs.

## Si vous êtes bloqué

Examinez SessionGate, StartupIntro et la structure conservée.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

L’animation de démarrage doit-elle bloquer la restauration de session ?

A. Seulement sur ordinateur

B. Non, la restauration doit être indépendante

C. Oui, jusqu’à la convergence de toutes les particules

Indice : Examinez SessionGate, StartupIntro et la structure conservée.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : B

L’introduction est facultative. L’authentification ne doit pas l’attendre.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/8
