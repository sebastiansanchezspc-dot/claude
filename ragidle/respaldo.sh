#!/usr/bin/env bash
# Respaldo de la base de datos (cuentas y progreso). Uso: sudo bash respaldo.sh
# Para hacerlo diario:  echo '0 4 * * * root bash /ruta/a/respaldo.sh' > /etc/cron.d/ragidle-respaldo
set -euo pipefail
DIR="/opt/ragidle"
DEST="/opt/ragidle-respaldos"
mkdir -p "$DEST"
cd "$DIR"
ARCHIVO="$DEST/ragidle-$(date +%F-%H%M).sql.gz"
docker compose exec -T database sh -c 'mariadb-dump -uroot -p"$MARIADB_ROOT_PASSWORD" --all-databases --single-transaction' | gzip > "$ARCHIVO"
# Guarda los últimos 14 respaldos
ls -1t "$DEST"/ragidle-*.sql.gz | tail -n +15 | xargs -r rm --
echo "Respaldo: $ARCHIVO"
