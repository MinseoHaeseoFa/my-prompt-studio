/* ============================================================
   PicturePrompt Studio · tools/custom_check.js
   '직접 변경' 회귀 검사 — 9개 스타일 × 모든 프리셋 × 입력 4칸 조합에 대해
   프롬프트 4종을 만들어, 모순·잔여 문구·구조 결함을 모읍니다.
   실행: python3 tools/audit_custom.py
   ============================================================ */

(function () {
  const BAD = [
    "사용자 직접 지정 — 최우선",
    "사용자 지정 — 최우선",
    "그리지 마세요",
    "효력을 잃습니다",
    "USER OVERRIDE",
    "void for this image",
    "HIGHEST PRIORITY",
    "말한 문장은 원본 템플릿"
  ];

  const CASES = [
    { id: "elements", v: { elements: "회색 항아리 대신 노란 호박으로 변경" }, want: ["노란 호박"], gone: ["항아리"] },
    { id: "subject", v: { subject: "눈밭을 달리는 증기 기차" }, want: ["증기 기차"] },
    { id: "mood", v: { mood: "노을빛 주황과 깊은 남색" }, want: ["노을빛 주황"] },
    { id: "text", v: { text: "오늘도 잘 견뎠다" }, want: ["오늘도 잘 견뎠다"] },
    {
      id: "all",
      v: {
        subject: "눈밭을 달리는 증기 기차",
        elements: "회색 항아리 대신 노란 호박으로 변경",
        mood: "노을빛 주황과 깊은 남색",
        text: "오늘도 잘 견뎠다"
      },
      want: ["증기 기차", "노란 호박", "노을빛 주황", "오늘도 잘 견뎠다"],
      gone: ["항아리"]
    }
  ];

  const GUARD_KO = "화면 안에 날짜·시간·서명·워터마크·로고·@ 계정명을 넣지 마세요.";
  const GUARD_EN = "No date stamp, no time stamp, no signature, no watermark";

  function labelOf(block) {
    const m = String(block).match(/^([^\n:]{1,40}):\s/);
    return m ? m[1] : "";
  }

  /* 한국어 낱말이 다른 낱말 속에 우연히 들어 있는 경우(아이/아이보리)를 걸러 냅니다. */
  const JOSA = "을를이가은는에도의과와로만";
  function hasToken(text, word) {
    const t = String(text);
    let i = t.indexOf(word);
    while (i !== -1) {
      const before = t[i - 1] || " ";
      const after = t[i + word.length] || " ";
      const h = (c) => /[가-힣]/.test(c);
      const okBefore = !h(before);
      const okAfter = !h(after) || JOSA.indexOf(after) !== -1;
      if (okBefore && okAfter) return true;
      i = t.indexOf(word, i + 1);
    }
    return false;
  }

  function paragraphs(text) {
    return String(text)
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
  }

  function checkText(kind, key, text, ctx, baseText) {
    const issues = [];
    const add = (k, detail, hit) => issues.push(Object.assign({ kind: k, field: key, detail, hit: String(hit || "").slice(0, 220) }, ctx));
    if (!text.trim()) return add("empty", "빈 프롬프트", "EMPTY"), issues;

    BAD.forEach((b) => {
      if (text.indexOf(b) !== -1) add("override", `남아 있는 우선지시 문구 "${b}"`, b);
    });
    if (/[ \t]{2,}/.test(text)) add("space", "연속 공백", text.match(/[^\n]*[ \t]{2,}[^\n]*/)[0]);
    if (/[ \t]+[.,;!?]/.test(text)) add("punct", "구두점 앞 공백", text.match(/[^\n]*[ \t]+[.,;!?][^\n]*/)[0]);
    if (/\n{3,}/.test(text)) add("blank", "삼중 개행", "\\n\\n\\n");
    const baseBlocks = baseText ? paragraphs(baseText) : [];
    paragraphs(text).forEach((b) => {
      if (/^[^\n:]{1,30}:\s*$/.test(b) && baseBlocks.indexOf(b) === -1) add("emptyPara", "내용 없는 문단", JSON.stringify(b));
    });
    if (/undefined|null|NaN|\[object Object\]/.test(text)) add("assembly", "치환 실패", text.match(/[^\n]*(undefined|null|NaN)[^\n]*/)[0]);
    if (/\(\s*\)/.test(text)) add("punct", "빈 괄호", text.match(/[^\n]*\(\s*\)[^\n]*/)[0]);
    if (/,\s*,/.test(text)) add("grammar", "중복 쉼표", text.match(/[^\n]*,\s*,[^\n]*/)[0]);
    if (/\.{3,}/.test(text)) add("punct", "마침표 과다", text.match(/[^\n]*\.{3,}[^\n]*/)[0]);
    if (/[가-힣]\(직접 지정\)한|[가-힣]\(직접 지정\)은/.test(text)) add("grammar", "표시가 조사와 붙음", text.match(/[^\n]*\(직접 지정\)[은는이가][^\n]*/)[0]);

    /* 같은 이름의 문단이 두 번 나오면 한쪽이 옛 내용으로 남은 것 */
    const seen = {};
    paragraphs(text).forEach((b) => {
      const lab = labelOf(b).replace(/\(직접 지정\)|\(user-specified\)/g, "").trim();
      if (!lab) return;
      const n = (seen[lab] = (seen[lab] || 0) + 1);
      if (n === 2) add("dupLabel", `같은 문단 이름이 두 번: ${lab}`, b.slice(0, 80));
    });

    if (kind === "image" || kind === "motion") {
      const style = __styles().find((s) => s.id === ctx.style);
      const own = style && style.textGuard && style.textGuard[key.endsWith("Ko") ? "ko" : "en"];
      if (!own) {
        const g = key.endsWith("Ko") ? GUARD_KO : GUARD_EN;
        const n = text.split(g).length - 1;
        if (n === 0) add("guard", "글자 가드 없음", g);
        if (n > 1) add("guard", "글자 가드 두 번", g);
      }
    }
    return issues;
  }

  const results = [];
  const stats = { cases: 0, prompts: 0 };

  __styles().forEach((style) => {
    style.presets.forEach((preset) => {
      const base = __buildFour(style, preset, null, false);
      CASES.forEach((cs) => {
        stats.cases++;
        const prompts = __buildFour(style, preset, cs.v, false);
        Object.keys(prompts).forEach((key) => {
          stats.prompts++;
          const text = prompts[key];
          const meta = { style: style.id, preset: preset.id, case: cs.id, key };
          checkText(key.startsWith("image") ? "image" : "motion", key, text, meta, base[key]).forEach((i) => results.push(i));
          (cs.want || []).forEach((w) => {
            if (text.indexOf(w) === -1) results.push(Object.assign({ kind: "missing", detail: `직접 입력한 "${w}"가 프롬프트에 없음`, hit: text.slice(0, 120) }, meta));
          });
          (cs.gone || []).forEach((w) => {
            if (text.indexOf(w) !== -1) {
              const line = text.split("\n").find((l) => l.indexOf(w) !== -1) || "";
              results.push(Object.assign({ kind: "leftover", detail: `바꿔치기했는데 "${w}"가 남음`, hit: line }, meta));
            }
          });
          /* 프리셋이 고른 소품·인물 이름이 그대로 남아 있는지 (소품을 바꿨는데 옛 소품이 남는 경우) */
          if (cs.id === "elements" && key === "imageKo") {
            const props = { linni: "objects", yuna: "prop", mini: "prop", wool: "wool", zen: "figures", poster: "figures" }[style.id];
            const spec = props && style.controls.find((c) => c.key === props);
            if (spec) {
              const sel = preset.seed && preset.seed[props] !== undefined ? preset.seed[props] : style.defaults[props];
              const ids = Array.isArray(sel) ? sel : [sel];
              ids.forEach((id) => {
                const opt = (spec.options || []).find((o) => o.id === id);
                if (!opt) return;
                const lab = String(opt.label || "").replace(/ (없이|없음)$/, "").replace(/^(소품|사람) 없[음이]$/, "");
                const word = lab.split(/과|와|,| /).filter((w) => w.length >= 2 && ["소품", "사람", "인물"].indexOf(w) === -1)[0];
                if (!word) return;
                const scan = text.replace(/"[^"]*"/g, '""');
                if (hasToken(scan, word)) {
                  const line = text.split("\n").find((l) => l.indexOf(word) !== -1) || "";
                  results.push(Object.assign({ kind: "leftoverProp", detail: `바꿔치기했는데 옛 소품·인물 "${word}"가 남음`, hit: line }, meta));
                }
              });
            }
          }
          const baseText = base[key];
          const baseBlocks = paragraphs(baseText);
          const newBlocks = paragraphs(text);
          if (!key.startsWith("image")) return;
          baseBlocks.forEach((b) => {
            if (b.length < 40) return;
            const probe = b.replace(/\(직접 지정\)|\(user-specified\)/g, "").trim();
            if (newBlocks.some((n) => n === probe)) {
              /* 사용자가 바꾼 칸을 맡던 원본 문단이 그대로 남아 있는 경우만 문제로 봅니다 */
              const fields = Object.keys(cs.v);
              const replaced = fields.some((f) => {
                const conf = window.MPS.custom.slotConf(style, f, key.endsWith("Ko") ? "ko" : "en");
                return window.MPS.custom._debug.blockMatches(probe, conf);
              });
              if (replaced) {
                results.push(
                  Object.assign(
                    { kind: "leftoverPara", detail: `바꾼 문단의 원래 내용이 남음: ${labelOf(probe)}`, hit: probe.slice(0, 120) },
                    meta
                  )
                );
              }
            }
          });
        });
        /* 간결 모드도 같은 결함이 없는지 */
        const briefPrompts = __buildFour(style, preset, cs.v, true);
        Object.keys(briefPrompts).forEach((key) => {
          stats.prompts++;
          const meta = { style: style.id, preset: preset.id, case: cs.id, key: key + "(brief)" };
          checkText(key.startsWith("image") ? "image" : "motion", key, briefPrompts[key], meta, base[key]).forEach((i) => results.push(i));
          (cs.want || []).forEach((w) => {
            if (briefPrompts[key].indexOf(w) === -1) {
              results.push(Object.assign({ kind: "missing", detail: `간결 모드에 "${w}" 없음`, hit: briefPrompts[key].slice(0, 120) }, meta));
            }
          });
        });
      });
    });
  });

  return JSON.stringify({
    stats,
    totalIssues: results.length,
    byKind: results.reduce((m, r) => ((m[r.kind] = (m[r.kind] || 0) + 1), m), {}),
    byStyle: results.reduce((m, r) => ((m[r.style] = (m[r.style] || 0) + 1), m), {}),
    sample: results
  });
})();
