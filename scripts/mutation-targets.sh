#!/usr/bin/env bash
# Comma-separated logic files a PR must leave without surviving mutants: every changed
# source file plus the source file behind every changed test (tests/X.test.ts → src/**/X.ts).
# What only paints the screens, styles them or boots the app stays out.
set -euo pipefail
base="$1"
# A deleted test counts too: removing it can leave its source with surviving mutants.
git diff --name-only --diff-filter=AMRD "$base"...HEAD -- src tests |
  while read -r f; do
    case "$f" in
      tests/*.test.ts) find src -name "$(basename "$f" .test.ts).ts" ;;
      *) [ -f "$f" ] && echo "$f" ;;
    esac
  done |
  grep -E '^src/.*\.ts$' |
  grep -vE '\.d\.ts$|^src/main\.ts$|^src/domain/ports\.ts$|^src/adapters/locales/|^src/ui/(dom|deps|footer|studios|swipe|start-screen|match-screen|results-screen)\.ts$' |
  sort -u | paste -sd, -
