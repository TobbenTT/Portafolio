# Portafolio · David Cabezas

Next.js 16 + TypeScript, salida `standalone` en Docker, servido desde la VPS `2.24.99.205` detrás del Caddy compartido (`frd-caddy`).

- Contenido: [lib/content.ts](lib/content.ts) (textos, proyectos, cifras).
- Nube de partículas de la portada: [lib/hero-scene.ts](lib/hero-scene.ts).
- Estilos y animaciones: [app/globals.css](app/globals.css).

## Desarrollo

```bash
npm install
npm run dev          # http://localhost:3000
npm run lint && npm run typecheck && npm run build
```

## Publicar

Desde Git Bash, con Docker Desktop abierto y la llave `~/.ssh/id_ed25519`:

```bash
bash deploy/deploy.sh
```

Construye la imagen en el PC, la envía a `/opt/portafolio` y, si la versión nueva no queda sana, vuelve sola a la anterior.

## Dominio

`https://tobben.site` (DNS en Hostinger: `A @` y `A www` → `2.24.99.205`). `www` redirige a la dirección principal. `portafolio.demos.tobben.site` sigue activo pero sin indexar.

### Ojo con el Caddyfile de la VPS

`/opt/funeraria/caddy/Caddyfile` está montado como archivo suelto y **el contenedor ve una copia vieja** (otro inode). Por eso `caddy reload --config /etc/caddy/Caddyfile` recarga una versión desactualizada y bota sitios. Hasta reiniciar `frd-caddy` (lo que vuelve a enlazar el archivo), recargar así:

```bash
cp -p /opt/funeraria/caddy/Caddyfile /opt/funeraria/caddy/Caddyfile.bak-$(date +%Y%m%d-%H%M%S)
# editar /opt/funeraria/caddy/Caddyfile
docker cp /opt/funeraria/caddy/Caddyfile frd-caddy:/tmp/Caddyfile.actual
docker exec frd-caddy caddy validate --config /tmp/Caddyfile.actual --adapter caddyfile \
  && docker exec frd-caddy caddy reload --config /tmp/Caddyfile.actual --adapter caddyfile
```
