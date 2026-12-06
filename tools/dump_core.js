/* tools/dump_core.js — dump_prompts.py / audit_custom.py 가 빠른 검사(QJS)에서
   data/*.js 빌더를 그대로 돌리기 위한 얇은 껍데기.
   브라우저의 app.js 와 같은 규칙(data/custom.js)을 씁니다. */

function __styles() {
  return (window.MPS.styles || []).slice().sort((a, b) => (a.order || 99) - (b.order || 99));
}

function __ctxFor(style, ss, brief) {
  const H = window.MPS.helpers;
  const ctrls = {};
  style.controls.forEach((c) => (ctrls[c.key] = c));
  const get = (key) => {
    if (key === "captionMode") {
      const opts = (ctrls.caption && ctrls.caption.modes) || [];
      return opts.find((o) => o.id === ss.c.captionMode) || opts[0] || null;
    }
    const spec = ctrls[key];
    if (!spec) return null;
    const opts = spec.options || spec.modes || [];
    return opts.find((o) => o.id === ss.c[key]) || opts[0] || null;
  };
  const list = (key) => {
    const spec = ctrls[key];
    if (!spec || !spec.multi) return [];
    const arr = Array.isArray(ss.c[key]) ? ss.c[key] : [];
    return arr.map((id) => (spec.options || []).find((o) => o.id === id)).filter(Boolean);
  };
  const text = (key) =>
    key === "scene" ? ss.scene : key === "caption" ? ss.caption : typeof ss.c[key] === "string" ? ss.c[key] : "";
  const preset = style.presets.find((p) => p.id === ss.presetId) || style.presets[0];
  const scene = (lang) => (ss.scene.trim() ? ss.scene.trim() : preset.scene ? preset.scene[lang] : "");
  const changed = (keys) =>
    (keys || []).some((key) => {
      const cur = ss.c[key];
      const seed = (preset.seed || {})[key];
      if (Array.isArray(cur) || Array.isArray(seed)) return JSON.stringify(cur || []) !== JSON.stringify(seed || []);
      return String(cur == null ? "" : cur) !== String(seed == null ? "" : seed);
    });
  return { st: ss, style, preset, brief, get, list, text, scene, changed, pick: H.pick, cap: H.cap, stripDot: H.stripDot, josa: H.josa };
}

function __stateFor(style, preset, custom) {
  const c = Object.assign({}, style.defaults, preset.seed || {});
  if (preset.object && !preset.seed) c.objects = [preset.object];
  if (preset.color && !preset.seed) c.color = preset.color;
  const ss = { presetId: preset.id, scene: "", caption: preset.caption || "", captionTouched: false, c };
  if (custom && (custom.subject || custom.elements || custom.text || custom.mood)) ss.custom = custom;
  return ss;
}

/* 프롬프트 4종 — 브라우저 app.js 와 같은 경로로 만듭니다. */
function __buildFour(style, preset, custom, brief) {
  let ss = __stateFor(style, preset, custom);
  const v = custom || window.MPS.custom.empty();
  /* 글귀가 있는 스타일은 직접 입력한 문구를 글귀 컨트롤에 실어 보냅니다(app.js 와 동일). */
  if (v.text && window.MPS.custom.hasCaption(style)) {
    ss = Object.assign({}, ss, { caption: v.text, captionTouched: true });
  }
  /* app.js 와 같이, 직접 변경이 있으면 간결 모드에서도 전체 문장으로 만듭니다. */
  const useBrief = brief && !window.MPS.custom.active(v);
  const ctx = __ctxFor(style, ss, useBrief);
  return {
    imageEn: window.MPS.custom.finish(style, style.build.imageEn(ctx), "image", "en", v, ctx),
    imageKo: window.MPS.custom.finish(style, style.build.imageKo(ctx), "image", "ko", v, ctx),
    motionEn: window.MPS.custom.finish(style, style.build.motionEn(ctx), "motion", "en", v, ctx),
    motionKo: window.MPS.custom.finish(style, style.build.motionKo(ctx), "motion", "ko", v, ctx)
  };
}

function __dump(req) {
  const STYLES = __styles();
  const out = { styles: [], items: [] };
  out.styles = STYLES.map((s) => `${s.id} (${s.name}) presets: ${s.presets.map((p) => p.id).join(", ")}`);
  if (req.list) return out;
  const style = STYLES.find((s) => s.id === req.style);
  if (!style) return { error: "unknown style " + req.style, styles: out.styles };
  const presets = req.preset ? style.presets.filter((p) => p.id === req.preset) : style.presets;
  if (!presets.length) return { error: "unknown preset", styles: out.styles };

  presets.forEach((preset) => {
    const prompts = __buildFour(style, preset, req.custom, req.brief);
    const keys = req.lang ? ["image." + req.lang, "motion." + req.lang] : ["image.en", "image.ko", "motion.en", "motion.ko"];
    if (req.lang) {
      keys.forEach((k) => {
        const [kind, lang] = k.split(".");
        out.items.push({ label: `${style.id}/${preset.id} ${k}`, text: prompts[kind + (lang === "en" ? "En" : "Ko")] });
      });
    } else {
      ["imageEn", "imageKo", "motionEn", "motionKo"].forEach((k) => {
        out.items.push({ label: `${style.id}/${preset.id} ${k}`, text: prompts[k] });
      });
    }
  });
  return out;
}
