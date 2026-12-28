# Raptor Catalog — Raptor Hub

Schémas et métadonnées des applications RAPTOR. Schemas and metadata for RAPTOR applications.

- raptor-catalog / library / development
- Prérequis — Node.js 22 pour les contrôles
- Source — catalog.json
- Le numéro de révision du catalogue est indépendant de la version logicielle. Préserver les données de confiance.

Profil de découverte 1.0 provisoire. La version se lit dans raptor.json (null si non définie). Utiliser les sources dans un dossier dédié. Avant mise à jour, sauvegarder les données et le code précédent séparément. Restaurer cette copie pour revenir en arrière. Retirer uniquement les fichiers du programme après sauvegarde. Aucun paquet, lancement automatique, réparation ou désinstallation via le Hub.

Run node scripts/check-discovery.mjs from the repository root. Discovery only. Preserve user data before replacing source files.
