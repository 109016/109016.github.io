#!/usr/bin/env python3
"""把任意图片替换进 LumiMMD 未签名 IPA 的桌面图标。

用法：
    python3 tools/replace_icon.py <自定义图片.png|jpg> <输入.ipa> [输出.ipa]

说明：
- iOS 不允许已安装 App 在运行时把任意图片设为桌面图标，因此在自签场景下用本脚本
  替换 IPA 里的 AppIcon 资源，再用 Sideloadly / 爱思助手签名安装即可真正换上自己的图标。
- 输入图片会中心裁成正方形、补上 #E0F9FF 底色（不透明），缩放到包内每个图标尺寸。
- 默认只替换主图标 AppIcon*；传 --all 会连四季备用图标一起换成这张图。
"""
import argparse
import io
import re
import sys
import zipfile
from pathlib import Path
from PIL import Image, ImageOps

BG = (0xE0, 0xF9, 0xFF)
ICON_RE = re.compile(r"Payload/[^/]+\.app/((?:AppIcon|Icon(?:Spring|Summer|Autumn|Winter))[^/]*\.png)$")


def make_icon(src: Image.Image, size: int) -> bytes:
    w, h = src.size
    side = min(w, h)
    square = src.crop(((w - side) // 2, (h - side) // 2, (w - side) // 2 + side, (h - side) // 2 + side))
    square = ImageOps.fit(square.convert("RGB"), (size, size), Image.LANCZOS)
    buf = io.BytesIO()
    square.save(buf, format="PNG", optimize=True)
    return buf.getvalue()


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("image", help="自定义图标图片（PNG / JPG / WebP）")
    ap.add_argument("ipa", help="输入 IPA")
    ap.add_argument("output", nargs="?", help="输出 IPA（默认 <输入名>-custom.ipa）")
    ap.add_argument("--all", action="store_true", help="连四季备用图标一起替换")
    args = ap.parse_args()

    src = Image.open(args.image)
    inp = Path(args.ipa)
    out = Path(args.output) if args.output else inp.with_name(inp.stem + "-custom.ipa")

    replaced = []
    with zipfile.ZipFile(inp, "r") as zin, zipfile.ZipFile(out, "w", compression=zipfile.ZIP_DEFLATED) as zout:
        for info in zin.infolist():
            data = zin.read(info.filename)
            m = ICON_RE.match(info.filename)
            if m and (args.all or m.group(1).startswith("AppIcon")):
                # 从文件名解析尺寸：AppIcon60x60@2x.png → 120；AppIcon1024.png → 1024
                dims = re.findall(r"(\d+)x(\d+)", m.group(1))
                base = int(dims[0][0]) if dims else 1024
                scale = 2 if "@2x" in m.group(1) else (3 if "@3x" in m.group(1) else 1)
                size = base * scale
                if size > 1024:
                    size = 1024
                data = make_icon(src, size)
                replaced.append((m.group(1), size))
            zout.writestr(info, data)

    print(f"已替换 {len(replaced)} 个图标文件 → {out}")
    for name, size in replaced:
        print(f"  {name} ({size}x{size})")
    if not replaced:
        print("警告：未在 IPA 中找到 AppIcon 资源", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
