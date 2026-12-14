#!/usr/bin/env bash
# Installs the terminal version of DiplomaChecker (Linux) from the newest release: finds the files, downloads every
# part of a big archive, checks its SHA-256 sum and unpacks it. The archive is never stored: the parts go straight
# into tar, so no extra disk space is needed.
#
#   curl -fsSL https://pdf-diploma-checker.github.io/diploma-checker-download/install-cli.sh | bash -s -- cli-gpu
#
# Variants: cli (no AI), cli-cpu (AI on the processor), cli-gpu (AI on an NVIDIA card). Without one, cli-gpu is
# chosen when nvidia-smi is there, otherwise cli.
# Installs into ~/.local/share/DiplomaChecker-cli (DIPLOMACHECKER_DIR changes the folder) and links the program as
# ~/.local/bin/diplomachecker-cli. Run it again to update. To remove the program: diplomachecker-cli --uninstall
set -euo pipefail

API="${DIPLOMACHECKER_RELEASE_API:-https://api.github.com/repos/PDF-Diploma-Checker/diploma-checker-download/releases/latest}"
PARENT="${DIPLOMACHECKER_DIR:-$HOME/.local/share}"
APP="DiplomaChecker-cli"
VARIANT="${1:-}"

say() { printf '%s\n' "$*"; }
die() { printf 'Error: %s\n' "$*" >&2; exit 1; }

for tool in curl tar sha256sum mkfifo; do
  command -v "$tool" >/dev/null 2>&1 || die "$tool is needed"
done
[ "$(uname -s)" = "Linux" ] || die "this script is for Linux; on Windows use install-cli.ps1"

if [ -z "$VARIANT" ]; then
  if command -v nvidia-smi >/dev/null 2>&1; then VARIANT="cli-gpu"; else VARIANT="cli"; fi
  say "Variant: $VARIANT (choose another one with: bash -s -- cli|cli-cpu|cli-gpu)"
fi
case "$VARIANT" in cli|cli-cpu|cli-gpu) ;; *) die "unknown variant '$VARIANT' (cli, cli-cpu or cli-gpu)" ;; esac

release=$(curl -fsSL "$API") || die "could not read the newest release"
tag=$(printf '%s' "$release" | grep -o '"tag_name": *"[^"]*"' | head -1 | sed 's/.*"\([^"]*\)"$/\1/')
urls=$(printf '%s' "$release" | grep -o '"browser_download_url": *"[^"]*"' | sed 's/.*"\(http[^"]*\)"$/\1/')
archive="DiplomaChecker-linux-$VARIANT.tar.gz"

whole=$(printf '%s\n' "$urls" | grep -E "/$archive\$" || true)
parts=$(printf '%s\n' "$urls" | grep -E "/$archive\.[0-9]{3}\$" | sort || true)
sum_url=$(printf '%s\n' "$urls" | grep -E "/$archive\.sha256\$" || true)

if [ -n "$whole" ]; then
  sources=$whole
elif [ -n "$parts" ] && [ -n "$sum_url" ]; then
  sources=$parts          # the checksum is uploaded after the last part: with it every part is there
else
  die "the files of $VARIANT are not in ${tag:-the newest release} yet (a new release is built for a few hours). Try again later."
fi

count=$(printf '%s\n' "$sources" | wc -l)
say "Installing $APP ($VARIANT) from $tag: $count file(s). This can take a while."

mkdir -p "$PARENT"
stage=$(mktemp -d "$PARENT/.$APP.XXXXXX")
fifo=$(mktemp -u "$stage/sum.XXXXXX")
trap 'rm -rf -- "$stage"' EXIT

# shellcheck disable=SC2086
if [ -n "$sum_url" ]; then
  expected=$(curl -fsSL "$sum_url" | awk '{print $1}')
  mkfifo "$fifo"
  sha256sum < "$fifo" | awk '{print $1}' > "$stage/actual" &
  summer=$!
  curl -fL --progress-bar $sources | tee "$fifo" | tar -xz -C "$stage"
  wait "$summer"
  [ "$(cat "$stage/actual")" = "$expected" ] || die "the checksum does not match: the download is damaged. Run the command again."
  say "Checksum correct."
else
  curl -fL --progress-bar $sources | tar -xz -C "$stage"
fi

[ -x "$stage/$APP/$APP" ] || die "the archive does not hold $APP/$APP"
if [ -d "$PARENT/$APP" ]; then
  mv -- "$PARENT/$APP" "$stage/old"
fi
mv -- "$stage/$APP" "$PARENT/$APP"

mkdir -p "$HOME/.local/bin"
ln -sf "$PARENT/$APP/$APP" "$HOME/.local/bin/diplomachecker-cli"

say ""
say "Done. Run:  $HOME/.local/bin/diplomachecker-cli thesis.pdf"
case ":$PATH:" in *":$HOME/.local/bin:"*) ;; *) say "(add ~/.local/bin to PATH to run it as: diplomachecker-cli)" ;; esac
say "Needs Java 17 or newer for LanguageTool. Options: diplomachecker-cli --help"
