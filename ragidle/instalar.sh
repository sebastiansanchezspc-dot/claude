#!/usr/bin/env bash
# Instala RagIDLE (djowww/ragnarok-old-times-idle) en un VPS Ubuntu/Debian con HTTPS.
# Uso (como root):  sudo bash instalar.sh tudominio.com
set -euo pipefail

DOMINIO="${1:-}"
if [[ -z "$DOMINIO" ]]; then
  echo "Uso: sudo bash instalar.sh tudominio.com" >&2
  exit 1
fi
[[ $EUID -eq 0 ]] || { echo "Ejecuta como root (sudo)." >&2; exit 1; }

# Versión fija del proyecto original (v1.0, oct-2026). Cámbiala para actualizar.
REPO_URL="https://github.com/djowww/ragnarok-old-times-idle.git"
REPO_REF="${REPO_REF:-d5bfe57a7ae87dad799ebedae6b9ee316d30845e}"
DIR="/opt/ragidle"
KIT_DIR="$(cd "$(dirname "$0")" && pwd)"

echo "==> 1/6 Paquetes base, Docker y Caddy"
apt-get update -y
PAQ_FW="ufw"; [[ -f /etc/iptables/rules.v4 ]] && PAQ_FW=""
apt-get install -y ca-certificates curl git openssl $PAQ_FW debian-keyring debian-archive-keyring apt-transport-https gnupg
if ! command -v docker >/dev/null; then
  curl -fsSL https://get.docker.com | sh
fi
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -y && apt-get install -y caddy
fi

echo "==> 2/6 Firewall (solo SSH, HTTP y HTTPS)"
if [[ -f /etc/iptables/rules.v4 ]]; then
  # Imágenes de Oracle Cloud: traen iptables propio (no usar ufw). Abrimos 80 y 443.
  for p in 80 443; do
    iptables -C INPUT -p tcp --dport "$p" -m state --state NEW -j ACCEPT 2>/dev/null \
      || iptables -I INPUT 5 -p tcp --dport "$p" -m state --state NEW -j ACCEPT
  done
  netfilter-persistent save >/dev/null 2>&1 || iptables-save > /etc/iptables/rules.v4
else
  ufw allow OpenSSH >/dev/null; ufw allow 80/tcp >/dev/null; ufw allow 443/tcp >/dev/null
  ufw --force enable >/dev/null
fi

echo "==> 3/6 Código del juego en $DIR"
if [[ ! -d "$DIR/.git" ]]; then
  git clone "$REPO_URL" "$DIR"
fi
git -C "$DIR" fetch --quiet origin
git -C "$DIR" checkout --quiet "$REPO_REF"
mkdir -p "$DIR/client-data"

echo "==> 4/6 Archivo .env con contraseñas aleatorias"
if [[ ! -f "$DIR/.env" ]]; then
  cp "$DIR/.env.example" "$DIR/.env"
  ADMIN_TOKEN="$(openssl rand -base64 32 | tr -d '\n')"
  sed -i \
    -e "s|^DB_PASSWORD=.*|DB_PASSWORD=$(openssl rand -hex 24)|" \
    -e "s|^DB_ROOT_PASSWORD=.*|DB_ROOT_PASSWORD=$(openssl rand -hex 24)|" \
    -e "s|^PUBLIC_ORIGIN=.*|PUBLIC_ORIGIN=https://$DOMINIO|" \
    -e "s|^RAGIDLE_ALLOWED_ORIGINS=.*|RAGIDLE_ALLOWED_ORIGINS=https://$DOMINIO|" \
    -e "s|^WS_ALLOWED_ORIGINS=.*|WS_ALLOWED_ORIGINS=https://$DOMINIO|" \
    "$DIR/.env"
  echo "RAGIDLE_ADMIN_TOKEN=$ADMIN_TOKEN" >> "$DIR/.env"
  chmod 600 "$DIR/.env"
  echo "    Clave de administrador guardada en $DIR/.env (RAGIDLE_ADMIN_TOKEN)."
else
  echo "    $DIR/.env ya existe, no se toca."
fi

echo "==> 5/6 Construyendo y levantando los contenedores (tarda varios minutos)"
cd "$DIR"
docker compose up --build -d

# El proxy (Caddy) llega a los contenedores a través del gateway de la red de Docker.
# Se registra ese IP como proxy de confianza para que los límites de login vean el IP real.
GW="$(docker network inspect "$(basename "$DIR")_ragnarok_local" -f '{{(index .IPAM.Config 0).Gateway}}' 2>/dev/null || true)"
if [[ -n "$GW" ]]; then
  sed -i "s|^RAGIDLE_TRUSTED_PROXY_ADDRESSES=.*|RAGIDLE_TRUSTED_PROXY_ADDRESSES=$GW|" .env
  docker compose up -d --force-recreate idle-game
fi

echo "==> 6/6 HTTPS con Caddy para $DOMINIO"
sed "s|__DOMINIO__|$DOMINIO|g" "$KIT_DIR/Caddyfile" > /etc/caddy/Caddyfile
systemctl reload caddy || systemctl restart caddy

cat <<EOF

Listo. Abre https://$DOMINIO

Falta un paso: copiar los archivos del cliente de Ragnarok a $DIR/client-data/
(data.grf + DATA.INI). Después ejecuta:
  cd $DIR && docker compose restart asset-service && sleep 15 && docker compose restart idle-game

Panel admin: en el juego, Livro do aventureiro -> Administração, con la clave
RAGIDLE_ADMIN_TOKEN que está en $DIR/.env  (ver: sudo grep ADMIN_TOKEN $DIR/.env)
EOF
