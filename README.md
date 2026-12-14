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

`https://tobben.site/portafolio/tobben`. La portada de `tobben.site` es TobbenCorp, y su bloque de Caddy manda esta ruta al contenedor `portafolio` (DNS en Hostinger: `A @` y `A www` → `2.24.99.205`). `www` redirige a la dirección principal. `portafolio.demos.tobben.site` redirige aquí.

### Ojo con el Caddyfile de la VPS

`/opt/funeraria/caddy/Caddyfile` está montado en `frd-caddy` como archivo suelto. Si se reemplaza el archivo en vez de editarlo en el mismo lugar (`scp`, `sed -i`, algunos editores), el contenedor sigue viendo la versión anterior y una recarga **bota sitios**. Para editarlo:

```bash
F=/opt/funeraria/caddy/Caddyfile
cp -p $F $F.bak-$(date +%Y%m%d-%H%M%S)
# editar escribiendo en el mismo archivo (cat >> $F, python open(p,"w"), nano)
docker exec frd-caddy sh -c 'cat /etc/caddy/Caddyfile' | cmp - $F   # debe salir sin diferencias
docker exec frd-caddy caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile \
  && docker exec frd-caddy caddy reload --config /etc/caddy/Caddyfile --adapter caddyfile
```

Si `cmp` muestra diferencias, `docker restart frd-caddy` vuelve a enlazar el archivo (corta todos los sitios uno o dos segundos). Después de recargar, comprobar con curl **todos** los dominios, no solo el que se cambió.
