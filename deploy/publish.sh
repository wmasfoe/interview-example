#!/usr/bin/env bash
set -euo pipefail

: "${VPS_HOST:?Set the production VPS_HOST variable}"
: "${VPS_KNOWN_HOSTS:?Set the production VPS_KNOWN_HOSTS variable}"
: "${VPS_SSH_KEY:?Set the production VPS_SSH_KEY secret}"

if [[ ! $VPS_HOST =~ ^[a-zA-Z0-9][a-zA-Z0-9.-]*$ || ! $VPS_USER =~ ^[a-z_][a-z0-9_-]*$ || $VPS_USER == root || ! $VPS_PORT =~ ^[0-9]{1,5}$ ]] ||
  (( 10#$VPS_PORT < 1 || 10#$VPS_PORT > 65535 )); then
  printf 'Invalid VPS_HOST, non-root VPS_USER, or VPS_PORT.\n' >&2
  exit 1
fi
release="$GITHUB_SHA-$GITHUB_RUN_ID-$GITHUB_RUN_ATTEMPT"
if [[ ! $release =~ ^[0-9a-f]{40}-[0-9]+-[0-9]+$ ]]; then
  printf 'Invalid GitHub release identifier.\n' >&2
  exit 1
fi

for path in index.html products/lq-ro/index.html 404.html robots.txt sitemap.xml; do
  test -s "dist/$path"
done
sitemap_url=$(sed -n 's/^Sitemap: //p' dist/robots.txt)
if [[ ! $sitemap_url =~ ^https://[a-zA-Z0-9][a-zA-Z0-9.-]*/sitemap\.xml$ ]]; then
  printf 'The production build must declare its HTTPS sitemap in dist/robots.txt.\n' >&2
  exit 1
fi
site_url=${sitemap_url%/sitemap.xml}
mkdir -p dist/.well-known
printf '%s\n' "$release" > dist/.well-known/release.txt

ssh_dir=$(mktemp -d)
trap 'rm -rf -- "$ssh_dir"' EXIT
(umask 077; printf '%s\n' "$VPS_SSH_KEY" > "$ssh_dir/key")
printf '%s\n' "$VPS_KNOWN_HOSTS" > "$ssh_dir/known_hosts"
unset VPS_SSH_KEY

ssh_options=(
  -F /dev/null -p "$VPS_PORT" -i "$ssh_dir/key"
  -o BatchMode=yes -o IdentitiesOnly=yes -o ConnectTimeout=10
  -o StrictHostKeyChecking=yes -o "UserKnownHostsFile=$ssh_dir/known_hosts"
)
target="$VPS_USER@$VPS_HOST"
site_root=/srv/interview-example
release_dir="$site_root/releases/$release"

ssh "${ssh_options[@]}" "$target" "umask 022 && mkdir -- '$release_dir'"
printf -v rsync_ssh '%q ' ssh "${ssh_options[@]}"
rsync -rlt --chmod=D755,F644 -e "$rsync_ssh" -- dist/ "$target:$release_dir/"

printf -v activate 'bash -s -- %q %q %q true' "$site_root" "$release" "$site_url"
ssh "${ssh_options[@]}" "$target" "$activate" < deploy/activate.sh
