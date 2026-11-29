#!/usr/bin/env bash
# Actualiza el juego a otra versión del proyecto original, conservando la base de datos.
# Uso: sudo bash actualizar.sh <commit-o-tag>     (ej: sudo bash actualizar.sh main)
set -euo pipefail
REF="${1:?Indica el commit o tag, ej: main}"
DIR="/opt/ragidle"
bash "$(dirname "$0")/respaldo.sh"
git -C "$DIR" fetch --quiet origin
git -C "$DIR" checkout --quiet "origin/$REF" 2>/dev/null || git -C "$DIR" checkout --quiet "$REF"
cd "$DIR"
docker compose up --build -d
docker compose ps
