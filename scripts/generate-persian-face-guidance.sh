#!/usr/bin/env bash
set -euo pipefail

# Build-time helper only. The site serves the resulting MP3 files and does not
# require eSpeak or FFmpeg at runtime.
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="$ROOT/public/audio/face-finder/fa"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

synth() {
  local name="$1" text="$2"
  espeak -v fa -s 150 -p 49 -a 165 -g 2 -w "$TMP/$name.wav" "$text"
  ffmpeg -y -i "$TMP/$name.wav" -ac 1 -ar 22050 \
    -af "highpass=f=85,lowpass=f=9500,loudnorm=I=-18:TP=-1.5:LRA=7" \
    -codec:a libmp3lame -b:a 64k "$OUT/$name.mp3" >/dev/null 2>&1
}

synth front 'مستقیم به دوربین نگاه کن و سرت را ثابت نگه دار.'
synth turn-left 'سرت را آرام به سمت چپ بچرخان.'
synth turn-right 'سرت را آرام به سمت راست بچرخان.'
synth look-up 'سر و چانه‌ات را کمی بالا بیاور.'
synth look-down 'سر و چانه‌ات را کمی پایین بیاور.'
synth position-face 'تمام صورتت را داخل قاب و وسط آن قرار بده.'
synth move-closer 'کمی به دوربین نزدیک‌تر شو.'
synth move-back 'کمی از دوربین فاصله بگیر.'

echo "Generated Persian Smart Finder audio files in $OUT"
