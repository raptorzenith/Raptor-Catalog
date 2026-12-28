# Raptor Catalog

## Catalogue signé · Révision 2

Smart Folder et Onde sont sur le canal Stable. Raptor Luncher et Raptor ToolBox sont sur Alpha. Seuls les exécutables portables vérifiés figurent ici. Les fiches de découverte ne donnent aucun droit d’installation.

Pour une nouvelle version, contrôler le dépôt et la release, télécharger l’exécutable, vérifier le nom, les octets et le SHA-256, puis mettre à jour le fichier apps correspondant et catalog.json. Augmenter revision, conserver UTF-8 sans BOM et les fins de ligne LF. Après revue, lancer `pwsh -File scripts/sign-windows.ps1` avec le compte Windows de publication, puis `npm test`. Publier ensemble l’index, sa signature et les fiches. Ne jamais utiliser `-Initialize` pour une mise à jour.

The Windows publisher uses a non-exportable per-user CNG P-256 key. Only the public key and signature belong in Git. Losing the Windows key requires issuing a new trusted Hub build before switching keys.

[Actualiser les fiches du Hub](docs/DISCOVERY.md) · [Schéma des paquets](schemas/catalog.schema.json) · [Manifestes 1.0](schemas/raptor.schema.json)

Schemas and metadata for RAPTOR applications.

Schémas et métadonnées des applications RAPTOR.

Node.js 22 pour les contrôles. Le numéro de révision du catalogue est indépendant de la version logicielle. Préserver les données de confiance.


## Raptor Hub

Schemas and metadata for RAPTOR applications. [Découverte uniquement / Discovery only](docs/RAPTOR_HUB.md).
