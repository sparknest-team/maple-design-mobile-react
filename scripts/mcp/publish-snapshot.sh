#!/usr/bin/env bash
# Run after the UI package's release tag and GitHub Release exist.
set -euo pipefail
version=${1:-$(node -p 'JSON.parse(require("node:fs").readFileSync("./packages/ui/package.json", "utf8")).version')}
tag="@maple-design/ui-react@$version"
asset="$version.json.gz"
stage=$(mktemp -d)
trap 'rm -rf "$stage"' EXIT

# Fetch the authoritative tag even in a shallow checkout. Never substitute main.
git fetch --no-tags origin "refs/tags/$tag"
git archive FETCH_HEAD packages/ui/package.json packages/ui/src packages/ui/docs packages/resolver | tar -x -C "$stage"
node scripts/mcp/build-snapshot.mjs "$stage/packages/ui" "$stage" "$version"
existing=$(gh release view "$tag" --json assets --jq '.assets[].name')
if grep -Fxq "$asset" <<< "$existing"; then
  echo "Snapshot already published for $tag"
else
  gh release upload "$tag" "$stage/$asset"
fi
