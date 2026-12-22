#!/usr/bin/env bash
# Convertit un projet Figma Make (dossier sources/<nom>) en une page HTML autonome : visuels/<nom>.html
# Usage : ./outils/convertir.sh <nom>        Prérequis : Node.js 22+ et pnpm
set -euo pipefail
nom="${1:?Usage : ./outils/convertir.sh <nom>}"
racine="$(cd "$(dirname "$0")/.." && pwd)"
source="$racine/sources/$nom"
[ -f "$source/vite.config.ts" ] || { echo "Projet Figma introuvable : $source" >&2; exit 1; }

# On travaille sur une copie pour laisser l'export Figma intact.
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
cp -R "$source/." "$tmp/"
cd "$tmp"
pnpm install --no-frozen-lockfile
pnpm add -D vite-plugin-singlefile@2.3.4

cat > vite.autonome.config.ts <<'CONFIG'
import { defineConfig, mergeConfig } from 'vite'
import { viteSingleFile } from 'vite-plugin-singlefile'
import figma from './vite.config'
export default defineConfig((env) =>
  mergeConfig((figma as any)(env), { base: './', plugins: [viteSingleFile()] }),
)
CONFIG
pnpm exec vite build -c vite.autonome.config.ts

mkdir -p "$racine/visuels"
node - "$racine/visuels/$nom.html" <<'JS'
const fs = require('fs')
let html = fs.readFileSync('dist/index.html', 'utf8')
// Icône intégrée à la page, et vrai titre pour les aperçus de lien.
if (fs.existsSync('dist/favicon.png')) {
  const icone = fs.readFileSync('dist/favicon.png').toString('base64')
  html = html.replace('href="./favicon.png"', () => `href="data:image/png;base64,${icone}"`)
}
const titre = (html.match(/<title>(.*?)<\/title>/) || [])[1]
if (titre) html = html.replace('content="Figma Make App"', () => `content="${titre.replace(/"/g, '&quot;')}"`)
fs.writeFileSync(process.argv[2], html)
JS
echo "Page créée : visuels/$nom.html"
