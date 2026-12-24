#!/bin/sh
set -e
cd "$(dirname "$0")"

rm -rf dist
mkdir -p dist/chrome dist/firefox
cp -R src/. dist/chrome
cp -R src/. dist/firefox
rm dist/chrome/manifest.firefox.json
mv dist/firefox/manifest.firefox.json dist/firefox/manifest.json

for browser in chrome firefox; do
    (cd "dist/$browser" && zip -qr "../$browser.zip" . -x '*.DS_Store')
done
echo "Created dist/chrome.zip and dist/firefox.zip"
