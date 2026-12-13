#!/bin/sh
# Publishes every package under packages/ to npm, skipping versions that already exist.
# Runs in the release workflow, where npm authenticates through GitHub OIDC (trusted
# publishing). No npm token is involved. `pnpm pack` rewrites the workspace: dependency
# ranges, which `npm publish` would not understand, and `npm publish` then uploads what was
# packed with the OIDC credentials.
set -eu

out=$(mktemp -d)
trap 'rm -rf "$out"' EXIT

for dir in packages/*/; do
  name=$(node -p "require('./${dir}package.json').name")
  version=$(node -p "require('./${dir}package.json').version")
  if npm view "${name}@${version}" version >/dev/null 2>&1; then
    echo "${name}@${version} is already published, skipping"
    continue
  fi
  echo "publishing ${name}@${version}"
  (cd "$dir" && pnpm pack --pack-destination "$out")
  tarball=$(ls "$out"/*.tgz | head -n 1)
  # npm only sends the README to the registry, which the package page shows, when it
  # publishes a directory. So publish the unpacked tarball.
  tar -xzf "$tarball" -C "$out"
  npm publish "$out/package" --access public
  rm -rf "$out/package" "$tarball"
done
