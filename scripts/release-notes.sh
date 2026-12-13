#!/bin/sh
# Prints the notes of a release: the commit subjects since the previous tag, grouped by their
# Conventional Commits type. GitHub's own generated notes list pull requests, which the
# commits here do not go through.
set -eu

tag=$1
version=${tag#v}
repository=${GITHUB_REPOSITORY:-lafke/ui}
previous=$(git describe --tags --abbrev=0 --match 'v*' "$tag^" 2>/dev/null || true)
range=${previous:+$previous..}$tag
# A bare @name would notify that user, so it is shown as code.
log=$(git log --no-merges --reverse --format='%s (%h)' "$range" |
  grep -v '^chore: release ' | sed 's/@[A-Za-z0-9_./-]*/`&`/g' || true)

# section <title> <types, as a regular expression>
section() {
  lines=$(printf '%s\n' "$log" | sed -nE "s/^($2): /- /p")
  if [ -n "$lines" ]; then
    printf '## %s\n\n%s\n\n' "$1" "$lines"
  fi
}

for package in tokens ui; do
  printf -- '- [`@lafke/%s@%s`](https://www.npmjs.com/package/@lafke/%s/v/%s)\n' \
    "$package" "$version" "$package" "$version"
done
printf '\n'
section "Breaking changes" '[a-z]+!'
section "Features" 'feat'
section "Fixes" 'fix'
section "Performance" 'perf'
section "Changes" 'refactor|style'
section "Documentation" 'docs'
section "Maintenance" 'build|chore|ci|test'
if [ -n "$previous" ]; then
  echo "**Full changelog**: https://github.com/$repository/compare/$previous...$tag"
fi
