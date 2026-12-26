#!/usr/bin/env python3
"""PicturePrompt Studio — 화면 검수(Playwright).

3해상도(1280×800, 800×900, 390×844)에서
  1) 가로 넘침 0px, 2) 콘솔 오류 0건,
  3) 14개 스타일 × 직접 변경 입력에서 프롬프트 4종이 모순 없이 바뀌는지
를 확인하고 스크린샷을 남깁니다.

    python3 tools/visual_check.py
"""
import json
import pathlib
import sys

from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGE = (ROOT / "index.html").resolve().as_uri()
SHOT_DIR = pathlib.Path("/workspace/downloads")
STYLES = ["linni", "hsh", "yuna", "zen", "mini", "wash", "poster", "calli", "wool", "papercut", "motion", "paperdiorama", "minidiorama", "vignette", "uidash"]
SIZES = [(1280, 800), (800, 900), (390, 844)]
BAD = ["사용자 직접 지정 — 최우선", "그리지 마세요", "효력을 잃습니다", "USER OVERRIDE"]


def measure(page):
    return page.evaluate(
        """() => {
      const de = document.documentElement;
      const over = [];
      document.querySelectorAll('body *').forEach((el) => {
        const cs = getComputedStyle(el);
        if (cs.position === 'fixed' || cs.display === 'none' || cs.visibility === 'hidden') return;
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.right > window.innerWidth + 1) over.push(el.tagName.toLowerCase() + '.' + String(el.className || '').split(' ')[0] + ' right=' + Math.round(r.right));
      });
      return { innerWidth: window.innerWidth, scrollWidth: de.scrollWidth, clientWidth: de.clientWidth, overflow: de.scrollWidth - de.clientWidth, items: over.slice(0, 6) };
    }"""
    )


def prompts(page):
    return page.evaluate(
        """() => ['imageEn','imageKo','motionEn','motionKo'].reduce((o,k)=>{o[k]=(document.getElementById('pre-'+k)||{}).textContent||'';return o;},{})"""
    )


def set_custom(page, key, val):
    page.evaluate(
        """([key, val]) => {
      const el = document.querySelector('#customFields [data-custom="' + key + '"]');
      if (!el) return;
      el.value = val;
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }""",
        [key, val],
    )


def main():
    SHOT_DIR.mkdir(parents=True, exist_ok=True)
    report = {"sizes": [], "errors": [], "styles": {}, "cases": []}
    with sync_playwright() as p:
        browser = p.chromium.launch()
        for w, h in SIZES:
            ctx = browser.new_context(viewport={"width": w, "height": h}, device_scale_factor=1)
            page = ctx.new_page()
            console = []
            page.on("console", lambda m: console.append(f"{m.type}: {m.text}") if m.type in ("error", "warning") else None)
            page.on("pageerror", lambda e: console.append("pageerror: " + str(e)))
            page.goto(PAGE)
            page.wait_for_selector("#pre-imageEn")
            page.wait_for_timeout(400)
            rec = {"size": f"{w}x{h}", "load": measure(page)}

            # 14개 스타일 · 프리셋 존재 확인
            for sid in STYLES:
                page.click(f'#styleTabs [data-style="{sid}"]')
                page.wait_for_timeout(60)
                pr = prompts(page)
                empty = [k for k, v in pr.items() if len(v.strip()) < 40]
                if empty:
                    report["errors"].append(f"{w}x{h} {sid}: 빈 프롬프트 {empty}")
                box = measure(page)
                if box["overflow"] > 0:
                    report["errors"].append(f"{w}x{h} {sid}: 가로 넘침 {box['overflow']}px {box['items']}")

            # 핵심 사례 — 08 CALLI 엽서 손글씨에서 '항아리 대신 노란 호박으로 변경'
            page.click('#styleTabs [data-style="calli"]')
            page.wait_for_timeout(60)
            page.click('#presetGrid [data-preset="postcard"]')
            page.wait_for_timeout(90)
            before = prompts(page)
            rec["jarBefore"] = "항아리" in before["imageKo"]
            set_custom(page, "elements", "항아리 대신 노란 호박으로 변경")
            set_custom(page, "subject", "항아리 대신 눈밭을 달리는 증기 기차")
            set_custom(page, "mood", "노을빛 주황과 깊은 남색")
            page.wait_for_timeout(250)
            after = prompts(page)
            case = {
                "size": f"{w}x{h}",
                "jarGone": {k: ("항아리" not in v) for k, v in after.items()},
                "pumpkinIn": {k: ("노란 호박" in v) for k, v in after.items()},
                "trainIn": {k: ("증기 기차" in v) for k, v in after.items()},
                "moodIn": {k: ("노을빛 주황" in v) for k, v in after.items()},
                "badPhrases": {k: [b for b in BAD if b in v] for k, v in after.items()},
                "label": "소품과 곁들이는 표시(직접 지정): 노란 호박." in after["imageKo"],
                "box": measure(page),
            }
            rec["case"] = case
            for key in ("jarGone", "pumpkinIn", "trainIn", "moodIn"):
                bad = [k for k, v in case[key].items() if not v]
                if bad:
                    report["errors"].append(f"{w}x{h} {key}: {bad}")
            bad_ph = [k for k, v in case["badPhrases"].items() if v]
            if bad_ph:
                report["errors"].append(f"{w}x{h} 옛 우선지시 문구 남음: {bad_ph}")
            if not case["label"]:
                report["errors"].append(f"{w}x{h}: 소품 문단 직접 교체 문구 없음")

            page.wait_for_timeout(3000)  # 적용 알림(토스트)이 사라진 뒤에 찍습니다
            if w == 1280:
                # 프롬프트 카드 안에서 바뀐 문단이 보이도록 안쪽 스크롤을 맞춥니다
                page.evaluate(
                    """() => {
                  const focus = { 'pre-imageKo': '소품과 곁들이는', 'pre-imageEn': 'Props and supporting marks', 'pre-motionKo': '화면 내용' };
                  Object.keys(focus).forEach((id) => {
                    const pre = document.getElementById(id);
                    if (!pre || !pre.firstChild) return;
                    const t = pre.textContent || '';
                    const i = t.indexOf(focus[id]);
                    if (i < 0) return;
                    const r = document.createRange();
                    r.setStart(pre.firstChild, i);
                    r.setEnd(pre.firstChild, Math.min(t.length, i + 1));
                    const rect = r.getBoundingClientRect();
                    const box = pre.getBoundingClientRect();
                    pre.scrollTop += rect.top - box.top - 70;
                  });
                }"""
                )
                page.wait_for_timeout(150)
                page.locator("aside.result").screenshot(path=str(SHOT_DIR / "picture-prompt-clean-override.png"))
                page.locator("#customBlock").screenshot(path=str(SHOT_DIR / "picture-prompt-clean-override-builder.png"))
            elif w == 390:
                page.locator("aside.result").screenshot(path=str(SHOT_DIR / "picture-prompt-clean-override-390.png"))
                page.locator("#customBlock").screenshot(path=str(SHOT_DIR / "picture-prompt-clean-override-390-builder.png"))

            rec["console"] = console
            if console:
                report["errors"].extend([f"{w}x{h} 콘솔: {c}" for c in console])
            report["sizes"].append(rec)
            ctx.close()
        browser.close()

    print(json.dumps(report, ensure_ascii=False, indent=1)[:4000])
    print("\n오류:", len(report["errors"]))
    return 0 if not report["errors"] else 1


if __name__ == "__main__":
    sys.exit(main())
