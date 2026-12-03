#!/usr/bin/env bash
set -euo pipefail

site_root=$1
release=$2
site_url=$3
indexable=$4
cd "$site_root"

exec 9>.deploy.lock
flock -n 9

next="releases/$release"
staged_link=".current-$release"
test -s "$next/index.html"
test "$(cat "$next/.well-known/release.txt")" = "$release"

previous=''
if [[ -L current ]]; then
  previous=$(readlink current)
  test -d current
elif [[ -e current ]]; then
  printf 'Expected current to be a symbolic link.\n' >&2
  exit 1
fi

replace_current() {
  ln -s -- "$1" "$staged_link" && mv -Tf -- "$staged_link" current
}

finish() {
  local status=$?
  trap - EXIT

  if (( status != 0 )) && [[ -L current && $(readlink current) == "$next" ]]; then
    if [[ -n $previous ]]; then
      if replace_current "$previous"; then
        printf 'Restored %s.\n' "$previous" >&2
      else
        printf 'Rollback failed. Restore current to %s manually.\n' "$previous" >&2
      fi
    elif rm -- current; then
      printf 'Removed the failed first release from service.\n' >&2
    else
      printf 'Rollback failed. Remove the current link manually.\n' >&2
    fi
  fi

  rm -f -- "$staged_link"
  exit "$status"
}

trap finish EXIT
trap 'exit 130' INT
trap 'exit 143' HUP TERM
replace_current "$next"

http=(curl --silent --show-error --max-time 10)
require_status() {
  local path=$1 expected=$2 actual
  actual=$("${http[@]}" --output /dev/null --write-out '%{http_code}' "$site_url$path")
  if [[ $actual != "$expected" ]]; then
    printf '%s returned HTTP %s, expected %s.\n' "$path" "$actual" "$expected" >&2
    return 1
  fi
}

if [[ $("${http[@]}" --fail "$site_url/.well-known/release.txt?release=$release") != "$release" ]]; then
  printf 'The public HTTPS endpoint did not return release %s.\n' "$release" >&2
  exit 1
fi
require_status / 200
require_status /products/lq-ro/ 200
require_status /robots.txt 200
require_status "/deployment-check-not-found-$release/" 404
if [[ $indexable == true ]]; then
  require_status /sitemap.xml 200
  grep -Fxq "Sitemap: $site_url/sitemap.xml" <<< "$("${http[@]}" --fail "$site_url/robots.txt")"
fi

printf 'Deployed %s to %s.\n' "$release" "$site_url"
