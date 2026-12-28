# Répertoire local du Hub

Installer les dépendances du validateur dans Raptor-Catalog avec `npm ci --ignore-scripts`. Le script applique le schéma 1.0 à chaque projet avant de produire les fiches.

Créer dans le dossier parent un fichier privé `raptor-local.json` contenant un tableau JSON des dossiers autorisés, par exemple `["Raptor-Bot","Raptor-Hub","Raptor-Catalog"]`. Garder cette liste et les fiches locales hors de Git. La compilation publique utilise uniquement public-directory.json.

Pour tester le répertoire privé, utiliser `dotnet test Raptor-Hub/tests/Tests.csproj -c Local -p:LocalDirectory=true`. Ne jamais distribuer cette compilation.

Depuis le dossier parent contenant les dix dépôts, exécuter `node Raptor-Catalog/scripts/discovery.mjs` pour contrôler les manifestes et comparer les huit fiches à la ressource du Hub. Avec `--write`, la commande remplace uniquement Raptor-Hub/discovery.json. Examiner le diff et recompiler le Hub après modification.

Le script lit une liste explicite de dossiers locaux. Pour ajouter un projet, vérifier son identité et son manifeste, puis adapter la liste et les tests du Hub. La version peut rester nulle en l’absence de version déclarée. Seuls les champs de présentation sont exportés. Ce contrôle ne valide ni une release ni sa provenance.

Le catalogue des paquets signés conserve son propre schéma et sa révision. La présence d'une fiche ne donne aucun droit de téléchargement ou d'exécution.
