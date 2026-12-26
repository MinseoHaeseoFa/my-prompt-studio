#!/usr/bin/env python3
"""PicturePrompt Studio — '직접 변경' 회귀 검사.

14개 스타일 × 모든 프리셋 × 입력칸(장면·인물·소품·표시·색) 조합으로 프롬프트 4종을
만들어, 우선지시 블록·잔여 문구·빈 문단·중복 문단·글자 가드·직접 입력 내용의
반영 여부를 확인합니다. 실행: python3 tools/audit_custom.py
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


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--json", default="")
    ap.add_argument("--max-print", type=int, default=60)
    args = ap.parse_args()

    prelude = "globalThis.window = globalThis; window.MPS = window.MPS || {};\n"
    src = [prelude, (DATA / "registry.js").read_text(encoding="utf-8"), (DATA / "custom.js").read_text(encoding="utf-8")]
    for name in STYLE_FILES:
        src.append((DATA / name).read_text(encoding="utf-8"))
    src.append((ROOT / "tools" / "dump_core.js").read_text(encoding="utf-8"))
    src.append((ROOT / "tools" / "custom_check.js").read_text(encoding="utf-8"))

    ctx = quickjs.Context()
    ctx.set_memory_limit(512 * 1024 * 1024)
    ctx.set_max_stack_size(8 * 1024 * 1024)
    raw = ctx.eval("\n".join(src))
    data = json.loads(raw)

    stats = data["stats"]
    print(f"생성: {stats['cases']:,}개 경우 / {stats['prompts']:,}개 프롬프트")
    print(f"실패: {data['totalIssues']:,}건")
    print("유형별:", json.dumps(data["byKind"], ensure_ascii=False))
    print("스타일별:", json.dumps(data["byStyle"], ensure_ascii=False))

    for i, r in enumerate(data["sample"][: args.max_print], 1):
        print(f"[{i}] {r['style']}/{r['preset']} {r['case']} {r['key']} :: {r['kind']} — {r['detail']}")
        print(f"    근거={r['hit']}")

    if args.json:
        pathlib.Path(args.json).write_text(raw, encoding="utf-8")
        print(f"\n저장: {args.json}")

    return 0 if data["totalIssues"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
