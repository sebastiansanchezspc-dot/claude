# RagIDLE propio — kit de publicación

Kit para publicar nuestro propio servidor de **RagIDLE**
([djowww/ragnarok-old-times-idle](https://github.com/djowww/ragnarok-old-times-idle), GPL v3),
un RPG idle de navegador estilo Ragnarok Online Pre-Renewal: caza automática, 40 clases,
38 mapas, cartas, refinamiento, MVPs, progreso offline, chat, ranking y panel de admin.

> ⚠️ **Riesgo legal asumido.** El código es libre (GPL v3), pero los gráficos, mapas y música
> salen del cliente de Ragnarok, que es propiedad de Gravity. Gravity puede mandar avisos
> DMCA al hosting o al dominio. Mantén un respaldo de la base de datos (`respaldo.sh`) para
> poder mudarte de servidor rápido si pasa.
>
> **GPL v3:** si modificamos el código y lo publicamos, también hay que publicar nuestro código
> modificado (por ejemplo, en un fork en GitHub).

## Qué necesitas

1. **Un VPS Linux** (Ubuntu 22.04/24.04 o Debian 12) con **mínimo 2 vCPU, 4 GB de RAM y
   40 GB de disco**. Son 6 contenedores: juego, MariaDB, Hercules, roBrowser, proxy WebSocket
   y servicio de recursos. Ojo: el sitio no se puede alojar en Vercel ni en GitHub Pages,
   porque necesita servidores corriendo todo el tiempo.
2. **Un dominio** (por ejemplo `miro.com` o `jugar.miro.com`), con un registro **A**
   apuntando al IP del VPS.
3. **Los archivos del cliente de Ragnarok**: `data.grf` (y si los tienes, `rdata.grf` y las
   carpetas `data/`, `BGM/`, `System/`). Salen de una instalación del cliente de RO
   compatible con `PACKETVER=20141022`. Sin estos archivos el portal abre, pero la aventura
   no carga mapas ni sprites.

## Instalación (una sola vez)

En tu computador, sube este kit al VPS:

```bash
scp -r ragidle root@IP_DEL_VPS:/root/
```

En el VPS:

```bash
ssh root@IP_DEL_VPS
cd /root/ragidle
sudo bash instalar.sh tudominio.com
```

El script hace todo esto:
- instala Docker, Caddy (que pone el HTTPS solo) y un firewall;
- baja el juego a `/opt/ragidle`, en una versión fija;
- genera un `.env` con contraseñas aleatorias y una clave de administrador;
- construye y levanta los contenedores (la primera vez tarda entre 10 y 20 minutos);
- configura el dominio con HTTPS.

## Cargar los gráficos del cliente

Desde tu computador:

```bash
scp data.grf root@IP_DEL_VPS:/opt/ragidle/client-data/
```

En el VPS, crea `/opt/ragidle/client-data/DATA.INI`:

```ini
[Data]
0=data.grf
```

Si tienes más GRF, agrégalos como `1=rdata.grf`, etc. Luego reinicia:

```bash
cd /opt/ragidle
docker compose restart asset-service
sleep 15
docker compose restart idle-game
```

Comprueba que funcione: `curl http://127.0.0.1:8080/api/health` tiene que responder OK.
Después abre `https://tudominio.com`, crea una cuenta y juega.

## Administración

- **Clave de admin:** `sudo grep ADMIN_TOKEN /opt/ragidle/.env`. En el juego, entra en
  *Livro do aventureiro → Administração*. Desde ahí puedes dar niveles, zeny, ítems y
  cambiar la clase.
- **Restringir el admin a tu cuenta:** agrega `RAGIDLE_ADMIN_ACCOUNT_ID=<tu id>` al `.env` y
  ejecuta `docker compose up -d --force-recreate idle-game`.
- **Noticias del portal:** se editan en `/opt/ragidle/idle/content/news.json` y se aplican con
  `docker compose up --build -d idle-game`.
- **Ver logs:** `cd /opt/ragidle && docker compose logs -f idle-game`.
- **Respaldo diario:**
  `echo '0 4 * * * root bash /root/ragidle/respaldo.sh' | sudo tee /etc/cron.d/ragidle-respaldo`.
  Los respaldos quedan en `/opt/ragidle-respaldos/`. Copia alguno fuera del VPS de vez en cuando.
- **Actualizar el juego:** `sudo bash actualizar.sh main`. Antes de actualizar hace un respaldo.

## Problemas comunes

| Síntoma | Qué revisar |
|---|---|
| Pantalla negra o carga trabada en 100 % | `client-data/` tiene `DATA.INI` y el GRF; revisar `docker compose logs asset-service` |
| El dominio no abre o no hay HTTPS | Que el registro A apunte al VPS; revisar `journalctl -u caddy -n 50` |
| "O idle não conecta" | `curl http://127.0.0.1:3339/api/health`; revisar `docker compose logs idle-game database` |
| El cliente clásico (`/ro/`) no conecta | `docker compose logs websocket-proxy hercules`; `WS_ALLOWED_ORIGINS` debe ser `https://tudominio.com` |

## Lo que sigue

1. Hacer un fork del repo original para personalizarlo (nombre, noticias, balance, textos en
   español) y apuntar `REPO_URL` de `instalar.sh` al fork.
2. Traducir la interfaz, que hoy está en portugués.
3. Poner Cloudflare delante del dominio, como protección anti-DDoS y para ocultar el IP del VPS.
