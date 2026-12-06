/* ============================================================
   PicturePrompt Studio · data/custom.js
   '장면 · 인물 · 소품 · 표시 · 색 직접 바꾸기' 엔진.

   예전에는 프롬프트 끝에 '[사용자 직접 지정 — 최우선] … 그리지 마세요' 블록을
   덧붙였습니다. 그러면 앞 본문의 '회색 항아리'와 뒤의 '호박'이 한 프롬프트 안에서
   서로 어긋났습니다. 지금은 덧붙이지 않고, 본문에서 그 내용을 맡은 문단을 찾아
   **문단 내용 자체를 사용자가 적은 것으로 바꿔치기**합니다. 그래서 프롬프트가
   처음부터 끝까지 한 덩어리로 맞습니다.

   스타일별 문단 이름만 data/*.js 의 customSlots 에 적고, 교체·추가·금지어
   손질은 이 엔진이 합니다. app.js(브라우저)와 tools/ 검사기가 같은 코드를 씁니다.
   ============================================================ */

window.MPS = window.MPS || {};

(function () {
  const H = window.MPS.helpers || {};
  const FIELDS = ["subject", "elements", "text", "mood"];

  /* 문단 제목에 붙는 표시 — 본문 어디에도 '효력을 잃습니다' 같은 모순 문구는 쓰지 않습니다. */
  const MARK = { ko: "직접 지정", en: "user-specified" };

  /* 해당 내용을 맡은 문단이 아예 없을 때 새로 넣는 문단 이름 */
  const INSERT = {
    ko: { subject: "장면", elements: "소품", text: "글씨", mood: "색" },
    en: { subject: "Scene", elements: "Props", text: "Lettering", mood: "Colour" }
  };

  /* 스타일이 customSlots 를 적지 않았을 때 쓰는 기본 문단 이름 */
  const DEFAULT_LABELS = {
    subject: {
      ko: ["장면 지시", "장면", "주제", "바탕", "배경"],
      en: ["Scene direction", "Scene", "Subject", "Surface", "Background"]
    },
    elements: {
      ko: ["소품과 곁들이는 표시", "진짜 울 소품", "상징 오브젝트", "자세와 소품", "소품", "인물"],
      en: ["Props and supporting marks", "Props", "Prop", "Symbol object", "Pose and prop", "Figures", "Real wool"]
    },
    text: {
      ko: ["문구", "글씨", "글자"],
      en: ["Lettering", "Text", "Caption"]
    },
    mood: {
      ko: ["색과 빛", "울 색", "색", "채색", "팔레트", "세트와 빛"],
      en: ["Colour and light", "Colour of the wool", "Colour", "Color", "Palette", "Set and light"]
    }
  };

  const TEXT_GUARD = {
    en: "No date stamp, no time stamp, no signature, no watermark, no logo, and no @ username or social media handle anywhere in the frame; no text beyond the caption this prompt already asks for.",
    ko: "화면 안에 날짜·시간·서명·워터마크·로고·@ 계정명을 넣지 마세요. 이 프롬프트가 이미 요청한 글귀 밖의 다른 글자도 넣지 마세요."
  };

  /* ---------------- 값 ---------------- */
  function empty() {
    return { subject: "", elements: "", text: "", mood: "" };
  }

  function values(ss) {
    const c = (ss && ss.custom) || {};
    return {
      subject: String(c.subject || "").trim(),
      elements: String(c.elements || "").trim(),
      text: String(c.text || "").trim(),
      mood: String(c.mood || "").trim()
    };
  }

  function active(v) {
    return !!(v && (v.subject || v.elements || v.text || v.mood));
  }

  /* '항아리 대신 노란 호박으로 변경' 처럼 고쳐 달라는 말투에서 실제 내용만 남깁니다. */
  function normalize(raw) {
    let s = String(raw || "")
      .replace(/[\r\n]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    s = s.replace(/^["'“”‘’]+/, "").replace(/["'“”‘’]+$/, "").trim();
    /* A 대신 B / A 말고 B / A 빼고 B → B */
    const swap = s.match(/^(.{1,60}?)\s*(?:대신에?|말고|빼고|instead of)\s+(.+)$/i);
    if (swap && swap[2].trim()) s = swap[2].trim();
    /* 꼬리에 붙은 '로 변경 / 으로 바꿔줘 / 교체해 주세요' 제거 */
    s = s.replace(
      /\s*(?:으로|로)?\s*(?:변경|바꿔|바꾸|교체|바뀌|변경해|바꿔줘|변경해줘|교체해)\s*(?:줘|주세요|주십시오)?\s*[.!?~]*$/,
      ""
    );
    s = s.replace(/\s*(?:instead|please|로|으로)\s*[.!?~]*$/i, "");
    s = s.replace(/[.。!?~]+$/, "").trim();
    s = s.replace(/\s*대신$/,"").trim();
    return s || String(raw || "").trim();
  }

  /* ---------------- 스타일 설정 읽기 ---------------- */
  function slotConf(style, field, lang) {
    const all = (style && style.customSlots) || {};
    const c = all[field] || {};
    const out = { labels: [], starts: [], drop: [], dropAlways: [], keep: "", template: null, insert: "", dropUnless: "" };
    const pick = (val) => (Array.isArray(val) ? val : typeof val === "string" ? [val] : []);
    out.labels = pick(c[lang]).concat(pick(c.labels && c.labels[lang]));
    out.starts = pick(c.starts && c.starts[lang]);
    if (!out.labels.length && !out.starts.length && !c.noDefault) {
      const d = DEFAULT_LABELS[field] || { ko: [], en: [] };
      out.labels = pick(d[lang]);
    }
    const dr = (c.drop && c.drop[lang]) || c.dropDefault || [];
    out.drop = pick(dr);
    out.dropAlways = pick((c.dropAlways && c.dropAlways[lang]) || []);
    out.keep = (c.keep && c.keep[lang]) || "";
    out.template = (c.template && c.template[lang]) || null;
    out.insert = (c.insert && c.insert[lang]) || INSERT[lang][field] || field;
    out.dropUnless = c.dropUnless || "";
    return out;
  }

  /* ---------------- 문단 매칭 ---------------- */
  const KO_SUFFIX = /^(에는|에서는|은|는|이|가|을|를|의|에|도|만)$/;

  function normLabel(s) {
    return String(s || "")
      .replace(/\s+/g, " ")
      .replace(/[()]/g, "")
      .trim()
      .toLowerCase();
  }

  function labelOf(block) {
    const m = String(block || "").match(/^([^\n:]{1,40}):\s/);
    return m ? m[1] : "";
  }

  function labelMatches(block, want) {
    const lab = labelOf(block);
    if (!lab) return false;
    const a = normLabel(lab);
    const b = normLabel(want);
    if (!a || !b) return false;
    if (a === b) return true;
    /* '하단에는 …' 처럼 조사가 붙은 짧은 문장형 머리도 같은 문단으로 봅니다. */
    if (a.startsWith(b)) {
      const rest = a.slice(b.length).trim();
      if (!rest || KO_SUFFIX.test(rest)) return true;
    }
    return false;
  }

  function blockMatches(block, conf) {
    if (conf.labels.some((lab) => labelMatches(block, lab))) return true;
    const low = String(block || "").trim().toLowerCase();
    return conf.starts.some((s) => s && low.startsWith(String(s).toLowerCase()));
  }

  /* ---------------- 문단 만들기 ---------------- */
  function sentence(value, lang) {
    const s = normalize(value);
    if (!s) return "";
    return /[.!?。]$/.test(s) ? s : s + ".";
  }

  function renderReplacement(style, field, label, v, lang) {
    const conf = slotConf(style, field, lang);
    const value = sentence(v[field], lang);
    if (typeof conf.template === "function") return conf.template(v[field], v);
    const head = `${label}${lang === "en" ? " " : ""}(${MARK[lang]})`;
    if (conf.keep) {
      const keep = /[.!?。]$/.test(conf.keep) ? conf.keep : conf.keep + ".";
      return `${head}: ${keep} ${value}`;
    }
    return `${head}: ${value}`;
  }

  function renderInsert(style, field, v, lang) {
    const conf = slotConf(style, field, lang);
    if (typeof conf.template === "function") return conf.template(v[field], v);
    return `${conf.insert}: ${sentence(v[field], lang)}`;
  }

  /* ---------------- 구두점·공백 정리 ---------------- */
  function tidy(text) {
    return String(text || "")
      .replace(/[ \t]{2,}/g, " ")
      .replace(/[ \t]+([.,;!?])/g, "$1")
      .replace(/\.{2,}(?!\.)/g, ".")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  /* ---------------- 본문 교체 ---------------- */
  function insertIndex(blocks, beforeLabels) {
    const idx = blocks.findIndex((b) => beforeLabels.some((l) => labelMatches(b, l)));
    return idx >= 0 ? idx : blocks.length - 1 >= 0 ? blocks.length - 1 : blocks.length;
  }

  function applyParagraphs(style, text, lang, v) {
    const blocks = String(text)
      .split(/\n\s*\n/)
      .map((b) => b.trim())
      .filter(Boolean);
    const used = new Map();
    const dropped = new Set();
    const inserts = [];

    FIELDS.forEach((field) => {
      if (!v[field]) return;
      /* 글귀 컨트롤이 있는 스타일은 그 컨트롤이 이미 같은 문구를 본문에 넣으므로
         문단을 또 바꾸지 않습니다(글씨의 크기·자리 규칙이 살아 있게). */
      if (field === "text" && hasCaption(style)) return;
      const conf = slotConf(style, field, lang);
      const idx = blocks.findIndex((b, i) => !used.has(i) && !dropped.has(i) && blockMatches(b, conf));
      if (idx >= 0) used.set(idx, { field, label: labelOf(blocks[idx]) || conf.insert });
      else inserts.push(field);
      const dropList = conf.dropAlways.slice();
      if (!(conf.dropUnless && v[conf.dropUnless])) conf.drop.forEach((lab) => dropList.push(lab));
      dropList.forEach((lab) => {
        blocks.forEach((b, i) => {
          if (!used.has(i) && labelMatches(b, lab)) dropped.add(i);
        });
      });
    });

    const out = [];
    let inserted = false;
    const tailIdx = insertIndex(blocks, ["출력", "Output"]);
    blocks.forEach((b, i) => {
      if (inserts.length && !inserted && i === tailIdx) {
        inserts.forEach((f) => out.push(renderInsert(style, f, v, lang)));
        inserted = true;
      }
      if (dropped.has(i)) return;
      const u = used.get(i);
      out.push(u ? renderReplacement(style, u.field, u.label, v, lang) : b);
    });
    if (inserts.length && !inserted) inserts.forEach((f) => out.push(renderInsert(style, f, v, lang)));
    return out.join("\n\n");
  }

  /* 간결 모드 — 한 문단 안의 '레이블: …' 문장을 찾아 그 문장만 바꿉니다. */
  function applySentences(style, text, lang, v) {
    let s = String(text).trim();
    const inserts = [];
    FIELDS.forEach((field) => {
      if (!v[field]) return;
      if (field === "text" && hasCaption(style)) return;
      const conf = slotConf(style, field, lang);
      const parts = s.split(/(?<=\.\s)/);
      let hit = false;
      for (let i = 0; i < parts.length; i++) {
        const piece = parts[i].trim();
        if (!piece) continue;
        const body = piece.replace(/^[\s]+/, "");
        if (blockMatches(body, conf)) {
          const label = labelOf(body) || conf.insert;
          parts[i] = renderReplacement(style, field, label, v, lang) + " ";
          hit = true;
          break;
        }
      }
      if (hit) s = parts.join("").replace(/\s+$/, "");
      else inserts.push(field);
    });
    if (inserts.length) {
      s = s.replace(/\s+$/, "") + " " + inserts.map((f) => renderInsert(style, f, v, lang)).join(" ");
    }
    return s;
  }

  /* 영상 모션 프롬프트 — 그림 내용을 맡은 첫 문단 뒤에 한 문단으로 모아 넣습니다.
     움직임 규칙(카메라·루프·가드레일)은 그대로 두고, 그 위에 얹힌 내용만 바꿔 둡니다. */
  function applyMotion(style, text, lang, v) {
    const parts = [];
    FIELDS.forEach((field) => {
      if (!v[field]) return;
      if (field === "text" && hasCaption(style)) return;
      const label = slotConf(style, field, lang).insert;
      parts.push(`${label} — ${sentence(v[field], lang)}`);
    });
    if (!parts.length) return text;
    const body = String(text).trim();
    let blocks = body.split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean);
    /* 장면·소품을 바꾸면 프리셋의 그 대상을 가리키던 영상 문단은 빼어 모순을 남기지 않습니다. */
    const dropConf = (style && style.customSlots && style.customSlots.motionDrop) || {};
    const dropLabels = (dropConf[lang] || []).slice();
    if (dropLabels.length && (v.subject || v.elements)) {
      blocks = blocks.filter((b) => !dropLabels.some((lab) => labelMatches(b, lab)));
    }
    /* 프리셋의 피사체를 다시 설명하던 영상 문단은 지정한 내용만 남긴 문장으로 바꿉니다. */
    const fixConf = (style && style.customSlots && style.customSlots.motionFix) || {};
    const fixes = fixConf[lang] || [];
    if (fixes.length) {
      blocks = blocks
        .map((b) => {
          const hit = fixes.find((f) => (!f.when || f.when.some((w) => v[w])) && labelMatches(b, f.label));
          return hit ? hit.text : b;
        })
        .filter(Boolean);
    }
    const head = lang === "ko" ? "화면 내용" : "Frame content";
    const tail =
      lang === "ko"
        ? "이 내용은 정지 그림과 같고, 아래 규칙은 그 내용에만 적용합니다. 다른 소품이나 인물을 더하지 않습니다."
        : "This is the still image the motion applies to; the rules below act on this content only, and nothing else is added.";
    const line = `${head}${lang === "en" ? " " : ""}(${MARK[lang]}): ${parts.join(" ")} ${tail}`;
    if (blocks.length <= 1) return [body, line].join("\n\n");
    blocks.splice(1, 0, line);
    return blocks.join("\n\n");
  }

  /* ---------------- 금지어 손질 ---------------- */
  function applyBan(style, text, lang, v) {
    const all = (style && style.customSlots && style.customSlots.ban) || {};
    let out = text;
    FIELDS.forEach((field) => {
      if (!v[field]) return;
      const list = (all[field] && all[field][lang]) || [];
      list.forEach((pair) => {
        if (!pair || pair.length < 2) return;
        out = out.split(pair[0]).join(pair[1]);
      });
    });
    return out;
  }

  /* ---------------- 글자 가드 ---------------- */
  function customTextGuard(text, lang) {
    const q = normalize(text).replace(/"/g, "'");
    if (lang === "en") {
      return `No date stamp, no time stamp, no signature, no watermark, no logo, and no @ username or social media handle anywhere in the frame; the only lettering allowed in the frame is the user-requested on-screen text "${q}" exactly as written — no other letters, words or captions.`;
    }
    return `화면 안에 날짜·시간·서명·워터마크·로고·@ 계정명을 넣지 마세요. 화면의 글자는 사용자가 요청한 표시 문구 "${q}"뿐이며, 그 밖의 다른 글자·문구·캡션은 넣지 마세요.`;
  }

  function guard(prompt, lang, style, ctx, v) {
    let g = style && style.textGuard && style.textGuard[lang];
    if (typeof g === "function") g = g(ctx);
    if (!g && v && v.text) g = customTextGuard(v.text, lang);
    g = g || TEXT_GUARD[lang];
    const p = String(prompt || "");
    if (!p) return "";
    if (p.indexOf(g) !== -1) return p;
    return p.replace(/\s+$/, "") + "\n\n" + g;
  }

  function hasCaption(style) {
    return !!(style && (style.controls || []).some((c) => c.key === "caption"));
  }

  /* ---------------- 공개 API ---------------- */
  function finish(style, prompt, kind, lang, v, ctx) {
    const val = v || empty();
    let text = String(prompt || "");
    if (active(val)) {
      if (kind === "motion") text = applyMotion(style, text, lang, val);
      else if (/\n\s*\n/.test(text)) text = applyParagraphs(style, text, lang, val);
      else text = applySentences(style, text, lang, val);
      text = applyBan(style, text, lang, val);
      text = tidy(text);
    }
    return guard(text, lang, style, ctx, val);
  }

  window.MPS.custom = {
    empty,
    values,
    active,
    normalize,
    sentence,
    guard,
    finish,
    hasCaption,
    slotConf,
    _debug: { FIELDS, labelOf, blockMatches, applyParagraphs, applySentences, applyMotion }
  };
})();
