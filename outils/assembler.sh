#!/usr/bin/env bash
# Prépare le site à publier : la lettre va dans /villette/, et les anciennes
# adresses (à la racine) continuent de marcher.
# Usage : bash outils/assembler.sh [dossier de sortie, vide ou absent]
set -euo pipefail
cd "$(dirname "$0")/.."
sortie="${1:-_site}"
if [ -e "$sortie" ] && [ -n "$(ls -A "$sortie")" ]; then
  echo "Le dossier $sortie n'est pas vide." >&2
  exit 1
fi

mkdir -p "$sortie/villette"
cp -- *.html *.png *.js manifest.webmanifest "$sortie/villette/"
cp -r lettres "$sortie/villette/"
touch "$sortie/.nojekyll"

# Les images des lettres déjà envoyées et les textes des lettres restent aussi
# à leur ancienne place.
cp -- *.png "$sortie/"
cp -r lettres "$sortie/"

# Chaque ancienne page renvoie vers la nouvelle, sans perdre la fin de l'adresse
# (#n12, ?13-s...).
for page in *.html; do
  cible="villette/$page"
  if [ "$page" = index.html ]; then cible="villette/"; fi
  cat > "$sortie/$page" <<HTML
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Le rendez-vous de la Villette</title>
<script>location.replace("$cible"+location.search+location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=$cible"></noscript>
</head>
<body style="font:18px/1.5 sans-serif;padding:24px">
<p>La page a changé d'adresse. <a href="$cible">Ouvrir Le rendez-vous de la Villette</a></p>
</body>
</html>
HTML
done
