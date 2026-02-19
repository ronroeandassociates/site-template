#!/usr/bin/env bash

set -e

cd platform/*-web

rm -rf .next out
npm install
npm run build

echo "Build complete."
