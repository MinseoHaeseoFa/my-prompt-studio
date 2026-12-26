#!/usr/bin/env python3
"""data/*.js 빌더의 실제 출력을 눈으로 확인하는 덤프 도구.

    python3 tools/dump_prompts.py                # 스타일별 첫 프리셋 4종
    python3 tools/dump_prompts.py calli postcard ko
    python3 tools/dump_prompts.py --list
"""
import argparse
import json
import pathlib
import sys

import quickjs

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
STYLE_FILES = [
    "linni.js", "hsh.js", "yuna.js", "zen.js", "mini.js",
    "wash.js", "poster.js", "calli.js", "wool.js", "papercut.js", "motion.js",
    "paperdiorama.js", "minidiorama.js", "vignette.js",
    "uidash.js",
]


def load():
    prelude = "globalThis.window = globalThis; window.MPS = window.MPS || {};\n"
    src = [prelude, (DATA / "registry.js").read_text(encoding="utf-8"), (DATA / "custom.js").read_text(encoding="utf-8")]
    for name in STYLE_FILES:
        src.append((DATA / name).read_text(encoding="utf-8"))
    src.append((ROOT / "tools" / "dump_core.js").read_text(encoding="utf-8"))
    ctx = quickjs.Context()
    ctx.set_memory_limit(512 * 1024 * 1024)
    ctx.set_max_stack_size(8 * 1024 * 1024)
    return ctx, "\n".join(src)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("style", nargs="?", default="")
    ap.add_argument("preset", nargs="?", default="")
    ap.add_argument("lang", nargs="?", default="")
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--custom", default="", help="JSON e.g. {\"elements\":\"...\"}")
    ap.add_argument("--brief", action="store_true")
    args = ap.parse_args()

    ctx, src = load()
    code = f"var __req = {json.dumps({'style': args.style, 'preset': args.preset, 'lang': args.lang, 'list': args.list, 'custom': json.loads(args.custom) if args.custom else None, 'brief': args.brief})};\n"
    out = ctx.eval(src + "\n" + code + "\nJSON.stringify(__dump(__req));")
    data = json.loads(out)
    if data.get("error"):
        print("ERROR:", data["error"])
        return 1
    if args.list:
        for s in data["styles"]:
            print(s)
        return 0
    for item in data["items"]:
        print("=" * 78)
        print(item["label"])
        print("=" * 78)
        print(item["text"])
        print()
    return 0


if __name__ == "__main__":
    sys.exit(main())
