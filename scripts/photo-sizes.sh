#!/usr/bin/env bash
# Rigenera src/data/photo-sizes.ts leggendo le dimensioni reali dei file.
# Le gallerie giustificate hanno bisogno delle proporzioni prima che le
# immagini siano caricate, altrimenti la riga non sa quanto è alta.
# Da rilanciare quando si aggiungono o sostituiscono foto in public/images.
set -euo pipefail
cd "$(dirname "$0")/.."

out=src/data/photo-sizes.ts
# Si scrive su un temporaneo e si sposta al volo: scrivendo direttamente sul
# file, il watcher di Vite lo legge a metà e piazza un overlay di errore di
# sintassi che resta appiccicato finché non lo si chiude a mano.
tmp=$(mktemp "${out}.XXXXXX")
trap 'rm -f "$tmp"' EXIT

{
  echo "// Generato da scripts/photo-sizes.sh — non modificare a mano."
  echo ""
  echo "export type PhotoSize = { width: number; height: number }"
  echo ""
  echo "export const photoSizes: Record<string, PhotoSize> = {"
  for file in public/images/*.jpg; do
    name=$(basename "$file")
    dimensions=$(file -b "$file" | grep -oE '[0-9]+x[0-9]+' | tail -1)
    echo "  '$name': { width: ${dimensions%x*}, height: ${dimensions#*x} },"
  done
  echo "}"
} > "$tmp"

mv "$tmp" "$out"
trap - EXIT

echo "$out: $(grep -c "^  '" "$out") immagini"
