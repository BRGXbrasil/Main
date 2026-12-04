#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT
ref=147d15fa2ebefa2d4f9798c6e4a026fabcd95cdf
fetch_asset() {
  local name="$1" expected="$2" actual
  gh api -H 'Accept: application/vnd.github.raw+json' "repos/BRGXbrasil/site/contents/assets/${name}?ref=${ref}" > "$tmp/$name"
  actual="$(git hash-object "$tmp/$name")"
  [[ "$actual" == "$expected" ]] || { echo "Integridade inválida: $name" >&2; exit 1; }
  echo "OK: $name"
}
fetch_asset 'diego-planejamento-mesa.jpg' '5f9966d9c2637a9a4bd4060989d212f192350cb7'
fetch_asset 'diego-plano-acao-mesa.jpg' '8b0d94e456638fc83510b93bb87ce01b7b65add7'
fetch_asset 'logo-studio-w.png' '5e6472b130efca85849c5f8e34b9809dd342c8b2'
fetch_asset 'logo-the-art-salon.png' '65b794e771ce7c2b84ca7fcb8f2f567a573948bc'
fetch_asset 'logo-spa-d.png' 'd4ff5125b66f40ed6315960ad884dbdfbc87a4b2'
fetch_asset 'revista-viva-sa-studio-w-2014.jpg' '6d564c7926291fce62dc32f3885391cd5d75df73'
fetch_asset 'video-inauguracao-studio-w-poster.jpg' '2c19f03a626a652b25907d7627ccc588042ca794'
fetch_asset 'video-inauguracao-studio-w.mp4' 'e0fc0237621bda027fa11be9c9ce8816e17559e8'
mkdir -p public/assets
cp "$tmp/diego-planejamento-mesa.jpg" "public/assets/diego-planejamento-mesa.jpg"
cp "$tmp/diego-plano-acao-mesa.jpg" "public/assets/diego-plano-acao-mesa.jpg"
cp "$tmp/logo-studio-w.png" "public/assets/logo-studio-w.png"
cp "$tmp/logo-the-art-salon.png" "public/assets/logo-the-art-salon.png"
cp "$tmp/logo-spa-d.png" "public/assets/logo-spa-d.png"
cp "$tmp/revista-viva-sa-studio-w-2014.jpg" "public/assets/revista-viva-sa-studio-w-2014.jpg"
cp "$tmp/video-inauguracao-studio-w-poster.jpg" "public/assets/video-inauguracao-studio-w-poster.jpg"
cp "$tmp/video-inauguracao-studio-w.mp4" "public/assets/video-inauguracao-studio-w.mp4"
echo "Acervo institucional conferido e preparado."
