#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
npm run build
if [[ ! -f dist/sitemap-index.xml ]]; then
  echo "Set SITE_URL and BASE_PATH in .env before deploying." >&2
  exit 1
fi

stage="$(mktemp -d)"
trap 'git worktree remove --force "$stage" >/dev/null 2>&1 || rmdir "$stage"' EXIT

if git ls-remote --exit-code --heads origin gh-pages >/dev/null; then
  git fetch origin gh-pages
  git worktree add --detach "$stage" FETCH_HEAD
  git -C "$stage" rm -r --ignore-unmatch --quiet .
else
  status=$?
  if [[ "$status" -ne 2 ]]; then
    exit "$status"
  fi
  git worktree add --orphan -b gh-pages "$stage"
fi

cp -a dist/. "$stage/"
git -C "$stage" add --all
if ! git -C "$stage" diff --cached --quiet; then
  git -C "$stage" commit -m "Publish portfolio"
fi
git -C "$stage" push origin HEAD:refs/heads/gh-pages
