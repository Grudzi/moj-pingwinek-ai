#!/usr/bin/env bash
set -euo pipefail
rm -rf /tmp/pingwinek-build
mkdir -p /tmp/pingwinek-build
unzip -oq app.zip -d /tmp/pingwinek-build
cp -R /tmp/pingwinek-build/moj_pingwinek_ai/. .
npm install
