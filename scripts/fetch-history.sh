#!/usr/bin/env bash
# Vercel clones only the last ten commits, and git then dates every older file by the oldest of
# those. Docusaurus writes that date into the piece of a page, so each release would rename pieces
# that did not change, and a page that is still open would ask for pieces that are gone.
set -euo pipefail

if [[ "$(git rev-parse --is-shallow-repository)" == true ]]; then
  git fetch --quiet --unshallow --no-tags \
    "https://github.com/${VERCEL_GIT_REPO_OWNER:?}/${VERCEL_GIT_REPO_SLUG:?}.git" \
    "${VERCEL_GIT_COMMIT_SHA:?}"
fi

echo "fetch-history: dates come from $(git rev-list --count HEAD) commits"
