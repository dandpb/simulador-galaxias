#!/usr/bin/env bash
set -euo pipefail
root="$(cd "$(dirname "$0")" && pwd)"
stage="$(mktemp -d)"
trap 'rm -rf -- "$stage"' EXIT
if [[ -z "${BLOOD_WASM_LD:-}" ]] && ! command -v wasm-ld >/dev/null; then
    cd "$stage"
    apt-get download lld-19
    dpkg-deb -x lld-19*.deb .
    export BLOOD_WASM_LD="$stage/usr/lib/llvm-19/bin/wasm-ld"
fi
mkdir "$stage/code"
cd "$stage/code"
cp "$root"/*.blood .
blood check --offline
blood lint
BLOOD_NO_VERDICT_CACHE=1 blood test --offline --engine native --seeds 1024
blood build --release --offline --target wasm32-unknown-unknown --emit cdylib -o disco.wasm
node "$root/test.mjs" "$PWD/disco.wasm"
node "$root/empacotar.mjs" "$PWD/disco.wasm" "$root/disco.html"
