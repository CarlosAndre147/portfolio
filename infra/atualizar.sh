#!/usr/bin/env bash
# Roda na VPS a cada 2 minutos: se o GitHub publicou uma imagem nova, põe no ar.
# Se ela não subir direito, volta a anterior e não tenta de novo até sair outra.
set -euo pipefail
cd "$(dirname "$0")"

imagem=ghcr.io/carlosandre147/portifolio:latest
recusada=estado/recusada
mkdir -p estado

docker compose pull --quiet site
nova=$(docker image inspect -f '{{.Id}}' "$imagem")
id=$(docker compose ps -aq site)
atual=$([ -z "$id" ] || docker inspect -f '{{.Image}}' "$id")

if [ "$nova" = "$atual" ] || [ "$nova" = "$(cat "$recusada" 2>/dev/null)" ]; then exit 0; fi

if docker compose up -d --wait --wait-timeout 90 site; then
    rm -f "$recusada"
    echo "no ar: $nova"
    if [ -n "$atual" ]; then docker rmi "$atual" > /dev/null || true; fi
    exit 0
fi

echo "a imagem $nova não subiu" >&2
echo "$nova" > "$recusada"
if [ -n "$atual" ]; then
    docker tag "$atual" "$imagem"
    docker compose up -d --wait --wait-timeout 90 site
fi
exit 1
