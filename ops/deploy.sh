#!/usr/bin/env bash

DOMAIN=$1
TIMESTAMP=$(date +%Y%m%d_%H%M%S)

TARGET="/var/www/$DOMAIN/releases/$TIMESTAMP"

mkdir -p "$TARGET"

cp -r platform/*-web/out/* "$TARGET"

ln -sfn "$TARGET" "/var/www/$DOMAIN/current"

echo "Deployment complete → $TARGET"
