# Corriger WinError 193 sans perdre votre travail

1. Fermez le terminal NEXUS qui affiche l'erreur.
2. Extrayez ce petit ZIP dans un dossier temporaire.
3. Copiez uniquement START_NEXUS.py dans votre dossier de leçon existant, à côté de START_WINDOWS.bat et project_reference.
4. Acceptez le remplacement de l'ancien START_NEXUS.py.
5. Double-cliquez à nouveau sur START_WINDOWS.bat.

Ne remplacez pas project_reference. Ne supprimez pas .env, nexus.db ou vos fichiers.

Le nouveau lanceur choisit explicitement flutter.bat sur Windows et utilise cmd.exe pour le lancer. Le fichier flutter sans extension est le script Unix et ne doit pas être exécuté comme une application Windows.

Si Flutter manque : téléchargez le SDK **Windows 3.32.8** depuis https://docs.flutter.dev/install/archive, extrayez-le dans C:\src\flutter et ajoutez C:\src\flutter\bin au PATH utilisateur. Ne téléchargez pas le SDK macOS ou Linux pour un PC Windows. Fermez puis rouvrez le terminal après modification du PATH.

Si une autre erreur apparaît, conservez le message complet et l'étape affichée. Ne désactivez pas la sécurité Windows et ne supprimez pas la base de données.
