#!/usr/bin/env bash
# Construye la imagen en este PC y la publica en la VPS (así la VPS, que atiende
# otros sitios, no carga con la compilación). Desde la raíz del proyecto, en Git Bash:
#   bash deploy/deploy.sh
# Si la versión nueva no queda sana, vuelve sola a la anterior.
set -euo pipefail
cd "$(dirname "$0")/.."

VPS="${VPS:-root@2.24.99.205}"
SSH_KEY="${SSH_KEY:-$HOME/.ssh/id_ed25519}"
REMOTE_DIR=/opt/portafolio
IMAGE=portafolio-app
SSH_OPTS=(-i "$SSH_KEY" -o IdentitiesOnly=yes -o BatchMode=yes)

echo "[deploy] construyendo imagen"
docker build --platform linux/amd64 -t "$IMAGE:latest" .

echo "[deploy] guardando la versión actual como :previous y enviando la nueva"
ssh "${SSH_OPTS[@]}" "$VPS" "docker image inspect $IMAGE:latest >/dev/null 2>&1 && docker tag $IMAGE:latest $IMAGE:previous || true"
docker save "$IMAGE:latest" | gzip | ssh "${SSH_OPTS[@]}" "$VPS" "gunzip | docker load"

echo "[deploy] levantando el stack"
ssh "${SSH_OPTS[@]}" "$VPS" "mkdir -p $REMOTE_DIR"
scp "${SSH_OPTS[@]}" docker-compose.yml "$VPS:$REMOTE_DIR/docker-compose.yml"
ssh "${SSH_OPTS[@]}" "$VPS" "IMAGE=$IMAGE REMOTE_DIR=$REMOTE_DIR bash -s" <<'REMOTE'
set -euo pipefail
cd "$REMOTE_DIR"
sed -i 's/\r$//' docker-compose.yml
docker compose up -d --remove-orphans

sano() {
  for _ in $(seq 1 30); do
    estado=$(docker inspect -f '{{.State.Health.Status}}' "$(docker compose ps -q portafolio)" 2>/dev/null || echo "sin contenedor")
    [ "$estado" = "healthy" ] && return 0
    sleep 2
  done
  return 1
}

if sano; then
  echo "[deploy] contenedor sano"
  docker image prune -f >/dev/null
elif docker image inspect "$IMAGE:previous" >/dev/null 2>&1; then
  echo "[deploy] la versión nueva no responde: vuelvo a la anterior" >&2
  docker compose logs --tail 40 portafolio >&2 || true
  docker tag "$IMAGE:previous" "$IMAGE:latest"
  docker compose up -d --force-recreate
  exit 1
else
  echo "[deploy] la versión nueva no responde y no hay anterior a la que volver" >&2
  docker compose logs --tail 40 portafolio >&2 || true
  exit 1
fi
REMOTE

echo "[deploy] listo"
