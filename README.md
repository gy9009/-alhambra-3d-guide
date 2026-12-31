# Alhambra 3D Guide

Source snapshot from the existing ChatGPT Site (site version 17, source commit f31d4d10c6748eff971cde24509df22e92de667c).

## Local preview

From this directory:

```sh
python3 -m http.server 8000 --directory dist
```

Open http://localhost:8000.

No npm install or build step is needed. Main files:
- dist/index.html — UI, styles, interactions
- dist/model.js — 3D architecture and geometry
- dist/data.js — landmarks and guide data
- dist/gallery.js — photos and gallery metadata
- dist/i18n.js — language switching and translations
- dist/photos/ — existing image assets

## GitHub handoff

Target: https://github.com/gy9009/-alhambra-3d-guide

This is a clean source export, not a Git checkout. Credentials, Git history and ChatGPT-specific deployment identity are intentionally excluded. Check the remote's current state before pushing; do not force-push. Review image-source notices and redistribution permissions before pushing publicly. Do not remove photo attribution. The original live site is not automatically updated by pushes to GitHub.

If deploying independently, publish the dist directory and update the canonical and social preview URLs in dist/index.html to the new host.
