#!/bin/sh
# 把照片縮到適合網站的大小，寫進 images/。
# 長邊最多 2000px。寬度超過 1600、800 時，另外寫出較小的檔。
# 每種尺寸各有 JPEG 與 WebP。相機裡的位置等資訊會去掉。
#
# 用法： ./scripts/compress-photos.sh 照片.jpg [更多照片...]

set -eu

root=$(CDPATH= cd -- "$(dirname "$0")/.." && pwd)
out="$root/images"
mkdir -p "$out"

if command -v magick >/dev/null 2>&1; then
  USE_MAGICK=1
elif command -v convert >/dev/null 2>&1; then
  USE_MAGICK=0
else
  echo "需要 ImageMagick（指令 magick 或 convert）。" >&2
  echo "https://imagemagick.org/" >&2
  exit 1
fi

im_convert() {
  if [ "$USE_MAGICK" -eq 1 ]; then
    magick "$@"
  else
    convert "$@"
  fi
}

file_dim() {
  # $1 檔案  $2 格式，%w 或 %h
  if [ "$USE_MAGICK" -eq 1 ]; then
    magick identify -format "$2" "$1"
  else
    identify -format "$2" "$1"
  fi
}

if [ "$#" -eq 0 ]; then
  echo "用法： ./scripts/compress-photos.sh 照片.jpg [更多照片...]" >&2
  exit 1
fi

for input in "$@"; do
  if [ ! -f "$input" ]; then
    echo "找不到檔案： $input" >&2
    exit 1
  fi

  input_dir=$(CDPATH= cd -- "$(dirname "$input")" && pwd)
  input_real="$input_dir/$(basename "$input")"
  case $input_real in
    "$out"/*)
      echo "請不要直接壓縮 images/ 裡的成品： $input" >&2
      exit 1
      ;;
  esac

  stem=$(basename "$input")
  stem=${stem%.*}
  stem=$(printf '%s' "$stem" | tr ' ' '-')
  case $stem in
    ""|.*)
      echo "無法使用這個檔名： $input" >&2
      exit 1
      ;;
  esac
  case $stem in
    *\"*|*\\*)
      echo "檔名不要用引號或反斜線： $input" >&2
      exit 1
      ;;
  esac

  # 先轉正、去掉 EXIF，再縮圖。手機直拍才不會躺平。
  tmp=$(mktemp "${TMPDIR:-/tmp}/maki-e.XXXXXX")
  work_jpg="$tmp.jpg"
  mv "$tmp" "$work_jpg"
  if ! im_convert "$input" -auto-orient -strip "$work_jpg"; then
    rm -f "$work_jpg"
    exit 1
  fi

  full="$out/$stem"
  im_convert "$work_jpg" -resize "2000x2000>" -interlace Plane -quality 82 "$full.jpg"
  im_convert "$work_jpg" -resize "2000x2000>" -quality 80 "$full.webp"
  full_w=$(file_dim "$full.jpg" '%w')
  full_h=$(file_dim "$full.jpg" '%h')

  jpg_set="images/$stem.jpg ${full_w}w"
  webp_set="images/$stem.webp ${full_w}w"

  for width in 1600 800; do
    if [ "$full_w" -gt "$width" ]; then
      variant="$out/$stem-${width}w"
      im_convert "$work_jpg" -resize "${width}x>" -interlace Plane -quality 82 "$variant.jpg"
      im_convert "$work_jpg" -resize "${width}x>" -quality 80 "$variant.webp"
      actual=$(file_dim "$variant.jpg" '%w')
      jpg_set="images/$stem-${width}w.jpg ${actual}w, $jpg_set"
      webp_set="images/$stem-${width}w.webp ${actual}w, $webp_set"
    fi
  done

  rm -f "$work_jpg"

  echo ""
  echo "$stem  (${full_w} x ${full_h})"
  for file in "$full.jpg" "$full.webp" "$out/$stem"-*.jpg "$out/$stem"-*.webp; do
    if [ -f "$file" ]; then
      bytes=$(wc -c < "$file" | tr -d ' ')
      echo "  $(basename "$file")  ${bytes} bytes"
    fi
  done
  echo ""
  echo "貼到 data/works.json 的 images 裡："
  cat <<EOF
{
  "src": "images/$stem.jpg",
  "webp": "images/$stem.webp",
  "width": $full_w,
  "height": $full_h,
  "srcset": {
    "jpg": "$jpg_set",
    "webp": "$webp_set"
  },
  "alt": {
    "ja": "",
    "en": "",
    "zh-Hant": ""
  }
}
EOF
done
