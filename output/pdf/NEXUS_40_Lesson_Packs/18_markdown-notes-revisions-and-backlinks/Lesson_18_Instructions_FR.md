Leçon 18 / 40 • Version française • Parcours principal

# Notes Markdown, révisions et liens entrants

Lisez les actions dans l’ordre. Gardez le PDF à côté de votre projet et vérifiez le résultat avant de continuer.

## Votre objectif

Sauvegardez des notes Markdown et distinguez les fonctions actuelles des révisions et backlinks à intégrer.

## Un seul dossier de travail

Commencez par 00_START_HERE/NEXUS_Student_Starter.zip dans le dossier principal. Extrayez-le une seule fois. Gardez START_NEXUS.py à côté de project_reference. Dans VS Code, ouvrez ce dossier puis Terminal > New Terminal.

Installez Python 3.12 et Flutter 3.32.8. Pour le démarrage, un seul terminal suffit ; aucune clé IA payante ni Docker ne sont nécessaires. Le lanceur prépare automatiquement l’environnement Python et les dépendances.

## Actions à suivre

### Action 1

Ouvrez le code des notes. Conservez le texte original en Markdown.

### Action 2

Créez et modifiez une note avec les contrôles d’enregistrement et de version existants.

### Action 3

Stockez les révisions avant de proposer Restaurer, et les liens avant d’annoncer des liens entrants fonctionnels.

## Fichiers de cette leçon

Utilisez le ZIP de code placé à côté de ce PDF. Les leçons 1 et 2 contiennent le démarrage complet. Les ZIP suivants sont des références sélectionnées, pas des applications indépendantes. Conservez les chemins et les imports. Ne remplacez jamais un fichier complet par un extrait.

```
Lesson_18_Code.zip
```

project_reference/services/api/main.py

project_reference/services/api/schemas.py

project_reference/apps/flutter_app/lib/features/knowledge/entries_page.dart

## Commandes et code à consulter

Les commandes de terminal se lancent dans le dossier indiqué. Le code Python ou Dart appartient aux fichiers correspondants. Les extraits sont des références partielles, pas des fichiers de remplacement. Les commandes et noms techniques restent inchangés.

Bloc de référence 1

```
@app.post("/api/v1/workspaces/{wid}/entries", status_code=201)
def create_entry(wid: str, data: EntryInput, r=Depends(repo)):
    r.require(wid)
    item = Entry(workspace_id=wid, **data.model_dump())
    r.db.add(item)
    r.db.flush()
    r.audit(wid, f"{data.kind}.created_by_user", item.id)
    r.db.commit()
    return serialize(item)


@app.patch("/api/v1/workspaces/{wid}/entries/{eid}")
def update_entry(wid: str, eid: str, data: EntryPatch, r=Depends(repo)):
    item = r.record(Entry, wid, eid)
    if data.kind != item.kind:
        raise HTTPException(422, "Entry kind cannot be changed")
    changed = r.db.execute(
        update(Entry)
```

## Résultat en images

Les captures originales sont conservées en anglais. Une capture de widget isolé montre un exemple pédagogique, pas une fonctionnalité intégrée complète. Comparez les éléments visibles avec votre propre résultat.

![Image 1 — Capture réelle de l’application](images/4565caf2de69c7d267d01a5ac6488af385a3e27e8ffd12dc708c20cf45754b13.png)

![Image 2 — Capture réelle de l’application](images/2b037cdccbd14074df30f606c501c37857f591cb0494003e90cf098282fd4bd0.png)

## Vérifications illustrées

Ces illustrations décrivent le résultat attendu ; elles ne constituent ni une capture de votre écran ni une preuve d’exécution. Les textes dans les images originales restent en anglais. La consigne traduite figure au-dessus de chaque image.

### Étape 18.1

Gardez Markdown comme source principale et validez titre, contenu et type.

![Schéma pédagogique du point de contrôle 18.1](images/746f79977d3b4059d5db665831f202fe1359df27d67f52f6c90e2bebc2bc4576.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 18.2

Réutilisez le dépôt existant de création et de mise à jour avec vérification de version.

![Schéma pédagogique du point de contrôle 18.2](images/931d07a286bac0d573eeed25b02821e00b562689b6ef14df973cbad1a6d3791a.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 18.3

Utilisez le composant Markdown fourni et conservez le texte complet pendant l’animation de l’aperçu.

![Schéma pédagogique du point de contrôle 18.3](images/707fc4300fb3546e70a16116677483c7a151240fdb0992432e5b0cbe13932362.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 18.4

Ajoutez entry_versions avant d’annoncer historique et restauration, et des liens persistants avant les liens retour.

![Schéma pédagogique du point de contrôle 18.4](images/0f9453b0650d5bdbfe55cdd2df6c16edde430ab6605ecc86ab24534ae54490ef.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

### Étape 18.5

Appliquez la portée de l’espace aux recherches, versions et résolution des liens.

![Schéma pédagogique du point de contrôle 18.5](images/10fdfe32f96b71f0779e3c19a2f1c6a4b989e863bfa5ff2c9799f64e91174550.png)

Autocontrôle : montrez ou expliquez ce résultat dans votre propre projet avant de cocher cette étape.

## Défi de fin de leçon

### Modifier Markdown sans perte silencieuse

Sauvegardez des notes Markdown et distinguez les fonctions actuelles des révisions et backlinks à intégrer.

### À réaliser

☐ Rechargez le Markdown modifié.

☐ Vérifiez que l’aperçu ne tronque pas le contenu enregistré.

☐ Vérifiez le conflit pour une modification périmée.

## Si vous êtes bloqué

Sauvegardez les cibles des liens avant de proposer les liens retour.

Vérifiez le dossier de travail, le nom du fichier et le message exact du terminal. Gardez le fichier complet avec ses imports. Notez l’erreur avant de réessayer. Ne marquez pas une étape comme réussie sans résultat réel.

## Question de vérification

Que faut-il avant d’annoncer un historique des notes ?

A. Des révisions persistées et une restauration fonctionnelle

B. Une animation de l’ancien texte

C. Une colonne numérique de version seulement

Indice : Sauvegardez les cibles des liens avant de proposer les liens retour.

Vos notes : ce que vous avez essayé, le résultat observé et ce qu’il reste à corriger.

## Réponse — à lire après votre essai

Bonne réponse : A

Un compteur de version ne constitue pas un historique complet des anciens contenus.

## Terminez seulement lorsque

☐ Vous avez réalisé le défi et vérifié le résultat réel.

☐ Vous comprenez les vérifications et la réponse au quiz.

☐ Vous avez noté les erreurs restantes et le travail non terminé.

La progression est une autoévaluation. Ce document ne vérifie pas votre ordinateur et ne lance aucun test. Les résultats historiques du guide ne sont pas de nouvelles mesures sur votre machine.

Leçon sur le site : https://nexus-build-academy.vercel.app/#/lesson/18
