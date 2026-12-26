#!/usr/bin/env python3
"""PicturePrompt Studio — 프롬프트 전수 점검 실행기.

data/*.js 빌더를 QuickJS로 그대로 실행해 스타일 14종 × 프리셋 × 옵션 조합의
4종 프롬프트를 생성하고, tools/audit_engine.js 의 규칙으로 모순을 모읍니다.

    python3 tools/audit_prompts.py            # 요약 + 실패 목록
    python3 tools/audit_prompts.py --json out.json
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
    ap.add_argument("--max-print", type=int, default=80)
    args = ap.parse_args()

    prelude = "globalThis.window = globalThis; window.MPS = window.MPS || {};\n"
    src = [prelude, (DATA / "registry.js").read_text(encoding="utf-8"), (DATA / "custom.js").read_text(encoding="utf-8")]
    for name in STYLE_FILES:
        src.append((DATA / name).read_text(encoding="utf-8"))
    src.append((ROOT / "tools" / "audit_engine.js").read_text(encoding="utf-8"))

    ctx = quickjs.Context()
    ctx.set_memory_limit(512 * 1024 * 1024)
    ctx.set_max_stack_size(8 * 1024 * 1024)
    raw = ctx.eval("\n".join(src))
    data = json.loads(raw)

    stats = data["stats"]
    print(f"생성: {stats['states']:,}개 상태 / {stats['prompts']:,}개 프롬프트")
    print(f"실패: {data['totalIssues']:,}건")
    print("유형별:", json.dumps(data["byKind"], ensure_ascii=False))
    print("스타일별:", json.dumps(data["byStyle"], ensure_ascii=False))

    sample = data["sample"]
    print(f"\n--- 실패 {min(len(sample), args.max_print)}건 (전체 {data['totalIssues']}건) ---")
    for i, r in enumerate(sample[: args.max_print], 1):
        sel = {k: r["c"].get(k) for k in ("captionMode", "seal", "companion", "crowd", "figures",
                                          "air", "umbrella", "weather", "season", "capture") if k in r["c"]}
        print(f"[{i}] {r['style']}/{r['preset']} brief={r['brief']} {r['kind']}.{r['key']} :: {r['detail']}")
        print(f"    선택={sel}")
        print(f"    근거={r['hit'][:200]}")

    if args.json:
        pathlib.Path(args.json).write_text(raw, encoding="utf-8")
        print(f"\n저장: {args.json}")

    return 0 if data["totalIssues"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
