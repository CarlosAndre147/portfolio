#!/usr/bin/env bash
# Runs on the server every 2 minutes. If GitHub published a new image, puts it live.
# If it does not come up properly, brings the previous one back and waits for another.
set -euo pipefail
cd "$(dirname "$0")"

image=ghcr.io/carlosandre147/portfolio:latest
rejected=state/rejected
mkdir -p state

docker compose pull --quiet site
new=$(docker image inspect -f '{{.Id}}' "$image")
id=$(docker compose ps -aq site)
current=$([ -z "$id" ] || docker inspect -f '{{.Image}}' "$id")

if [ "$new" = "$current" ] || [ "$new" = "$(cat "$rejected" 2>/dev/null)" ]; then exit 0; fi

if docker compose up -d --wait --wait-timeout 90 site; then
    rm -f "$rejected"
    echo "live: $new"
    if [ -n "$current" ]; then docker rmi "$current" > /dev/null || true; fi
    exit 0
fi

echo "image $new did not come up" >&2
echo "$new" > "$rejected"
if [ -n "$current" ]; then
    docker tag "$current" "$image"
    docker compose up -d --wait --wait-timeout 90 site
fi
exit 1
