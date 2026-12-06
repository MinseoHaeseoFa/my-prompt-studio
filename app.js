/* ============================================================
   PicturePrompt Studio · app.js
   스타일 탭 · 동적 빌더 · 프롬프트 네 가지 · 보관함(localStorage) · .md 내보내기
   스타일별 지식은 data/*.js 에만 있고, 이 파일은 엔진입니다.
   ============================================================ */

(function () {
  const H = window.MPS.helpers;
  const STYLES = (window.MPS.styles || []).slice().sort((a, b) => (a.order || 99) - (b.order || 99));
  const LS_LIB = "mps.library.v1";
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const CARDS = [
    { key: "imageEn", icon: "🖼️", title: "이미지 프롬프트", kind: "image", lang: "영문", cls: "en" },
    { key: "imageKo", icon: "🖼️", title: "이미지 프롬프트", kind: "image", lang: "국문", cls: "ko" },
    { key: "motionEn", icon: "🎬", title: "영상 모션 프롬프트", kind: "motion", lang: "영문", cls: "en" },
    { key: "motionKo", icon: "🎬", title: "영상 모션 프롬프트", kind: "motion", lang: "국문", cls: "ko" }
  ];

  /* 화면에 개수를 적을 때 쓰는 한글 수사 — 카드 수가 바뀌어도 문구가 따라갑니다 */
  const KO_NUM = { 1: "한", 2: "두", 3: "세", 4: "네", 5: "다섯", 6: "여섯" };
  const COUNT_KO = (n) => `${KO_NUM[n] || n} 가지`;

  /* 날짜·서명·@계정 워터마크 금지 — 스타일 파일이 빠뜨려도 엔진이 네 가지 모두에 마지막으로 붙입니다.
     글귀(캡션)는 스타일이 의도적으로 그리는 것이라 "위에서 요청한 글귀 외"로 한정합니다. */
  const TEXT_GUARD = {
    en: "No date stamp, no time stamp, no signature, no watermark, no logo, and no @ username or social media handle anywhere in the frame; no text beyond the caption this prompt already asks for.",
    ko: "화면 안에 날짜·시간·서명·워터마크·로고·@ 계정명을 넣지 마세요. 이 프롬프트가 이미 요청한 글귀 밖의 다른 글자도 넣지 마세요."
  };

  /* 스타일이 자기 가드를 정의하면 그것을 씁니다. 캘리그라피(08 CALLI)는 문구와
     낙관의 작가명이 곧 작품이라 '서명 금지' 기본 가드로는 의도한 글씨까지 막힙니다. */
  function guardText(prompt, lang, style, ctx, customText) {
    let guard = style && style.textGuard && style.textGuard[lang];
    if (typeof guard === "function") guard = guard(ctx);
    /* 직접 입력한 표시 문구가 있으면, 기본 가드의 "이미 요청한 글귀 밖 금지"를
       그 문구만 허용하는 문장으로 바꿔 모순이 생기지 않게 합니다. */
    if (!guard && customText) guard = customTextGuard(customText, lang);
    guard = guard || TEXT_GUARD[lang];
    if (!prompt) return "";
    if (prompt.indexOf(guard) !== -1) return prompt;
    return prompt.replace(/\s+$/, "") + "\n\n" + guard;
  }

  /* ---------------- 직접 변경(모든 스타일 공통) ---------------- */
  /* 스타일 파일(data/*.js)은 건드리지 않고, 엔진에서 네 가지 프롬프트 모두에
     사용자가 적은 요소를 우선 지시(Override block)로 얹습니다. */
  const CUSTOM_EMPTY = () => ({ subject: "", elements: "", text: "", mood: "" });

  function customState(ss) {
    if (!ss.custom) ss.custom = CUSTOM_EMPTY();
    return ss.custom;
  }

  function customValues(ss) {
    const c = (ss && ss.custom) || {};
    return {
      subject: String(c.subject || "").trim(),
      elements: String(c.elements || "").trim(),
      text: String(c.text || "").trim(),
      mood: String(c.mood || "").trim()
    };
  }

  function customActive(v) {
    return !!(v.subject || v.elements || v.text || v.mood);
  }

  function customTextGuard(text, lang) {
    const q = String(text || "").replace(/"/g, "'").trim();
    if (lang === "en") {
      return `No date stamp, no time stamp, no signature, no watermark, no logo, and no @ username or social media handle anywhere in the frame; the only lettering allowed in the frame is the user-requested on-screen text "${q}" exactly as written — no other letters, words or captions.`;
    }
    return `화면 안에 날짜·시간·서명·워터마크·로고·@ 계정명을 넣지 마세요. 화면의 글자는 사용자가 요청한 표시 문구 "${q}"뿐이며, 그 밖의 다른 글자·문구·캡션은 넣지 마세요.`;
  }

  function customBlock(ss, lang) {
    const v = customValues(ss);
    if (!customActive(v)) return "";
    const q = v.text.replace(/"/g, "'").trim();
    if (lang === "en") {
      const voids = [];
      if (v.subject) voids.push("the template's default subject or scene");
      if (v.elements) voids.push("the template's default props, objects or figures");
      if (v.mood) voids.push("the template's default colour palette");
      if (v.text) voids.push("the template's default caption");
      const lines = [
        "USER OVERRIDE — HIGHEST PRIORITY. Everything above describes the original preset; where it conflicts with the lines below, it is void for this image."
      ];
      if (v.subject) lines.push(`• Main subject, scene and background: ${v.subject}`);
      if (v.elements) lines.push(`• Figures, characters and props: ${v.elements}`);
      if (v.text) lines.push(`• Written text: exactly "${q}", spelled as written in its original language, in place of the template's own caption`);
      if (v.mood) lines.push(`• Colour palette and mood: ${v.mood}`);
      lines.push(
        `Build the image from the user-specified elements above. Treat any earlier sentence that specifies ${H.joinEn(
          voids
        )} as a description of the original template only, and do not render it. Keep the style's medium, rendering technique, lighting logic, texture and framing rules unchanged.`
      );
      if (v.text)
        lines.push(
          `The only lettering in the frame is the text given above, spelled exactly as written; if the template elsewhere forbids lettering, this text is the single exception to that rule.`
        );
      return lines.join("\n");
    }
    const voidsKo = [];
    if (v.subject) voidsKo.push("템플릿의 기본 피사체·장면");
    if (v.elements) voidsKo.push("템플릿의 기본 소품·사물·인물");
    if (v.mood) voidsKo.push("템플릿의 기본 색감");
    if (v.text) voidsKo.push("템플릿의 기본 글귀");
    const lines = ["[사용자 직접 지정 — 최우선] 위의 모든 문장은 원본 프리셋의 설명이고, 아래 지정과 어긋나는 부분은 이 그림에서 효력을 잃습니다."];
    if (v.subject) lines.push(`• 주제·장면/배경: ${v.subject}`);
    if (v.elements) lines.push(`• 인물·소품: ${v.elements}`);
    if (v.text) lines.push(`• 적을 글: "${q}" — 적은 그대로, 원래 언어로, 템플릿의 글귀 대신`);
    if (v.mood) lines.push(`• 색감·분위기: ${v.mood}`);
    lines.push(
      `위에서 지정한 요소로 새로 구성하세요. 앞부분에서 ${voidsKo.join(
        ", "
      )}를 말한 문장은 원본 템플릿 설명일 뿐이므로, 그 대상은 그리지 마세요. 화풍·재질·묘사 기법·빛의 논리·구도 규칙은 그대로 유지합니다.`
    );
    if (v.text)
      lines.push(
        "화면의 글자는 위에 적은 문구뿐이며, 적은 그대로 씁니다. 템플릿이 글자를 금지하고 있더라도 이 문구만은 그 규칙의 유일한 예외입니다."
      );
    return lines.join("\n");
  }

  const withCustom = (raw, block) => (block ? String(raw || "").replace(/\s+$/, "") + "\n\n" + block : raw);

  const clip = (s, n) => {
    const t = String(s || "").replace(/\s+/g, " ").trim();
    return t.length > n ? t.slice(0, n - 1) + "…" : t;
  };

  function customSummaryKo(v) {
    const parts = [];
    if (v.subject) parts.push("장면: " + clip(v.subject, 24));
    if (v.elements) parts.push("인물·소품: " + clip(v.elements, 24));
    if (v.text) parts.push("문구: ‘" + clip(v.text, 18) + "’");
    if (v.mood) parts.push("색감: " + clip(v.mood, 20));
    return parts.join(" · ");
  }

  let currentId = STYLES.length ? STYLES[0].id : null;
  let brief = false;
  let prompts = { imageEn: "", imageKo: "", motionEn: "", motionKo: "" };
  let memoryLib = [];
  let clearArmed = false;
  let clearTimer = null;

  const store = {};
  STYLES.forEach((style) => {
    const first = style.presets[0];
    store[style.id] = {
      presetId: first.id,
      scene: "",
      caption: first.caption || "",
      captionTouched: false,
      c: Object.assign({}, style.defaults, (first.seed || {})),
      custom: CUSTOM_EMPTY()
    };
    if (first.object && !first.seed) store[style.id].c.objects = [first.object];
    if (first.color && !first.seed) store[style.id].c.color = first.color;
  });

  /* ---------------- utils ---------------- */
  const styleById = (id) => STYLES.find((s) => s.id === id) || STYLES[0];
  const current = () => styleById(currentId);
  const state = () => store[currentId];
  const presetOf = (style, ss) => style.presets.find((p) => p.id === ss.presetId) || style.presets[0];
  const esc = (str) =>
    String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  function toast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.remove("show"), 2400);
  }

  /* ---------------- context for style builders ---------------- */
  function makeCtx(style, ss) {
    const ctrls = {};
    style.controls.forEach((c) => (ctrls[c.key] = c));

    const get = (key) => {
      /* 글귀 모드는 별도 컨트롤이 아니라 caption 컨트롤의 modes에서 읽습니다 */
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
    const preset = presetOf(style, ss);
    const scene = (lang) => (ss.scene.trim() ? ss.scene.trim() : preset.scene ? preset.scene[lang] : "");
    /* 현재 선택이 프리셋의 원래 조합에서 벗어났는지 — 프리셋 설명문(장면·비트)을
       그대로 쓸지, 선택지에서 다시 만들지 판단할 때 씁니다. */
    const changed = (keys) =>
      (keys || []).some((key) => {
        const cur = ss.c[key];
        const seed = (preset.seed || {})[key];
        if (Array.isArray(cur) || Array.isArray(seed)) return JSON.stringify(cur || []) !== JSON.stringify(seed || []);
        return String(cur == null ? "" : cur) !== String(seed == null ? "" : seed);
      });

    return {
      st: ss,
      style,
      preset,
      brief,
      get,
      list,
      text,
      scene,
      pick: H.pick,
      cap: H.cap,
      stripDot: H.stripDot,
      changed
    };
  }

  /* ---------------- render: tabs ---------------- */
  function renderTabs() {
    $("#styleTabs").innerHTML = STYLES.map(
      (s, i) => `<button type="button" class="tab" role="tab" data-style="${s.id}" aria-selected="${s.id === currentId}">
        <span class="tab-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <span class="tab-text"><b>${esc(s.tab)}</b><em>${esc(s.name)} · ${esc(s.tabSub)}</em></span>
      </button>`
    ).join("");
  }

  /* ---------------- render: hero stats (스타일 수·프리셋 수 자동 계산) ---------------- */
  function renderHeroStats() {
    const styleCount = STYLES.length;
    const presetCount = STYLES.reduce((n, s) => n + ((s.presets && s.presets.length) || 0), 0);
    const sEl = $("#statStyles");
    const pEl = $("#statPresets");
    const oEl = $("#statOutputs");
    if (sEl) sEl.textContent = String(styleCount);
    if (pEl) pEl.textContent = String(presetCount);
    if (oEl) oEl.textContent = COUNT_KO(CARDS.length);
  }

  /* 메타 설명도 등록된 스타일에서 만듭니다 — 스타일을 더해도 설명문이 옛 목록으로 남지 않게. */
  function renderMetaDescription() {
    const meta = document.querySelector('meta[name="description"]');
    if (!meta || !STYLES.length) return;
    const tabs = STYLES.map((s) => s.tab);
    const shown = tabs.slice(0, 4).join("·");
    const more = tabs.length > 4 ? " 등" : "";
    meta.setAttribute(
      "content",
      `PicturePrompt Studio — ${shown}${more} ${tabs.length}가지 화풍을 고르고 상황만 적으면 이미지 프롬프트와 영상 모션 프롬프트가 영문·국문 ${COUNT_KO(CARDS.length)}로 한 화면에서 나오는 프롬프트 스튜디오.`
    );
  }

  /* 활성 탭이 모바일 스트립에서 잘리지 않게 가로 스크롤만 가운데로 맞춥니다 */
  function centerActiveTab() {
    const box = $("#styleTabs");
    if (!box) return;
    const tab = box.querySelector(`[data-style="${currentId}"]`);
    if (!tab) return;
    if (box.scrollWidth <= box.clientWidth + 1) return;   /* 줄바꿈으로 다 보이면 스크롤할 것이 없습니다 */
    const left = tab.offsetLeft - (box.clientWidth - tab.offsetWidth) / 2;
    box.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }

  /* ---------------- render: style intro ---------------- */
  function renderStyleIntro() {
    const style = current();
    document.body.dataset.style = style.id;
    $("#styleKicker").textContent = `01 / ${style.engName} 스타일 DNA`;
    $("#styleTitle").innerHTML = `${esc(style.name)} · <span class="hand">${esc(style.tagline)}</span>`;
    $("#styleSummary").textContent = style.summary;

    $("#styleFacts").innerHTML = style.facts
      .map(
        (f) => `<div class="fact">
          <p class="fact-k">${esc(f.k)}</p>
          <p class="fact-v">${esc(f.v)}</p>
          <p class="fact-d">${esc(f.d)}</p>
        </div>`
      )
      .join("");

    $("#styleDna").innerHTML = style.dna
      .map(
        (d) => `<article class="dna-card">
          <p class="dna-tag"><span class="dna-dot" style="background:${esc(d.swatch)}"></span>${esc(d.tag)}</p>
          <h3>${esc(d.title)}</h3>
          <p class="dna-body">${esc(d.body)}</p>
          <p class="dna-spec">${esc(d.spec)}</p>
        </article>`
      )
      .join("");

    const hero = style.hero;
    $("#heroArt").innerHTML = `<span class="tape" aria-hidden="true"></span>
      <img src="assets/${esc(hero.src)}" alt="${esc(hero.alt)}" width="900" height="1100"${hero.pos ? ` style="object-position:${esc(hero.pos)}"` : ""}>
      <figcaption><span class="hero-cap-tag">${esc(style.name)}</span>${esc(style.tagline)}</figcaption>`;
  }

  /* ---------------- render: presets ---------------- */
  function presetMeta(style, preset) {
    const seed = preset.seed || {};
    const bits = [];
    ["format", "composition", "motion", "ground", "curtain"].forEach((key) => {
      const spec = style.controls.find((c) => c.key === key);
      if (!spec || !seed[key]) return;
      const opt = (spec.options || []).find((o) => o.id === seed[key]);
      if (opt) bits.push(opt.label);
    });
    return bits.slice(0, 2).join(" · ");
  }

  function renderPresets() {
    const style = current();
    $("#presetGrid").innerHTML = style.presets
      .map((p) => {
        const meta = presetMeta(style, p);
        const thumb = p.thumb
          ? `<span class="preset-thumb"><img src="assets/${esc(p.thumb)}" alt="${esc(p.label)} 예시 그림" loading="lazy" width="480" height="270"${p.thumbPos ? ` style="object-position:${esc(p.thumbPos)}"` : ""}></span>`
          : `<span class="preset-thumb empty" aria-hidden="true"><b>${esc(p.emoji || "✦")}</b></span>`;
        return `<button type="button" class="preset-card" data-preset="${p.id}" aria-pressed="false">
          ${thumb}
          <span class="preset-body">
            <span class="preset-label">${esc(p.emoji || "")} ${esc(p.label)}</span>
            <span class="preset-line">${esc(p.caption || "")}</span>
            ${meta ? `<span class="preset-meta">${esc(meta)}</span>` : ""}
          </span>
        </button>`;
      })
      .join("");
    $("#presetLead").textContent =
      `${style.name} 스타일의 상황 카드 ${style.presets.length}장입니다. 누르면 장면·색·구도가 빌더에 들어가고, 아래 프롬프트 네 가지가 바로 다시 쓰입니다.`;
  }

  /* ---------------- render: controls ---------------- */
  function renderControl(style, ss, spec) {
    if (spec.type === "text") {
      const textVal = spec.key === "scene" ? ss.scene : spec.key === "caption" ? ss.caption : ss.c[spec.key] || "";
      return `<label class="field">
        <span class="f-label">${esc(spec.label)}</span>
        <input type="text" data-text="${spec.key}" value="${esc(textVal)}" placeholder="${esc(spec.placeholder || "")}" maxlength="120">
        ${spec.hint ? `<span class="f-hint">${esc(spec.hint)}</span>` : ""}
      </label>`;
    }

    if (spec.type === "caption") {
      const val = ss.caption || "";
      const modes = (spec.modes || [])
        .map(
          (m) => `<button type="button" class="chip small" data-key="captionMode" data-val="${m.id}" aria-pressed="${ss.c.captionMode === m.id}">${esc(m.label)}</button>`
        )
        .join("");
      return `<div class="field" role="group" aria-label="${esc(spec.label)}">
        <p class="f-label">${esc(spec.label)}</p>
        <div class="caption-row">
          <input type="text" data-text="caption" value="${esc(val)}" placeholder="${esc(spec.placeholder || "")}" maxlength="60">
          <button type="button" class="mini-btn" data-action="dice" title="다른 글귀 넣기">🎲</button>
        </div>
        <div class="chips small">${modes}</div>
      </div>`;
    }

    if (spec.type === "swatch") {
      const opts = (spec.options || [])
        .map(
          (o) => `<button type="button" class="swatch" data-key="${spec.key}" data-val="${o.id}" aria-pressed="${ss.c[spec.key] === o.id}">
            <i style="background:${esc(o.hex || "#ccc")}"></i><span>${esc(o.label)}</span>
          </button>`
        )
        .join("");
      return `<div class="field" role="group" aria-label="${esc(spec.label)}">
        <p class="f-label">${esc(spec.label)}</p>
        <div class="swatches">${opts}</div>
      </div>`;
    }

    const currentVals = spec.multi ? ss.c[spec.key] || [] : [ss.c[spec.key]];
    const opts = (spec.options || [])
      .map((o) => {
        const on = spec.multi ? currentVals.includes(o.id) : currentVals[0] === o.id;
        return `<button type="button" class="chip" data-key="${spec.key}" data-val="${o.id}" aria-pressed="${on ? "true" : "false"}"${o.note ? ` title="${esc(o.note)}"` : ""}>${esc(o.label)}</button>`;
      })
      .join("");
    return `<div class="field" role="group" aria-label="${esc(spec.label)}">
      <p class="f-label">${esc(spec.label)}${spec.multi ? ` <em>최대 ${spec.max}개</em>` : ""}</p>
      <div class="chips">${opts}</div>
    </div>`;
  }

  function renderControls() {
    const style = current();
    const ss = state();
    /* 프리셋이 자기에게 맞지 않는 칩을 숨길 수 있습니다(hideIn) —
       예: 04 ZEN의 굵은 먹붓 카드는 장소·잎·인물·낙엽 칩을 쓰지 않습니다. */
    const usable = style.controls.filter((c) => !(c.hideIn && c.hideIn.includes(ss.presetId)));
    $("#controlFields").innerHTML = usable.map((spec) => renderControl(style, ss, spec)).join("");
    renderCustomFields();
    syncPressed();
  }

  /* 모든 스타일 공통 — 템플릿에 없는 장면·인물·소품·표시·색을 직접 적는 영역 */
  function renderCustomFields() {
    const box = $("#customFields");
    if (!box) return;
    const c = customState(state());
    box.innerHTML = `<div class="custom-block" id="customBlock">
      <div class="custom-head">
        <p class="custom-title"><span aria-hidden="true">✏️</span> 장면 · 인물 · 소품 · 표시 · 색 직접 바꾸기</p>
        <button type="button" class="mini-btn" id="customClearBtn">입력 비우기</button>
      </div>
      <p class="custom-lead">템플릿의 기본 피사체(예: 항아리)가 마음에 안 들면 여기에 적으세요. 비워 두면 템플릿 그대로 나오고, 적은 내용은 <b>모든 스타일의 프롬프트 4종</b>에 함께 반영됩니다.</p>
      <div class="custom-grid">
        <label class="custom-field">
          <span class="f-label">주제 · 장면 / 배경</span>
          <textarea data-custom="subject" rows="2" maxlength="240" placeholder="예: 항아리 대신 눈밭을 달리는 증기 기차">${esc(c.subject || "")}</textarea>
        </label>
        <label class="custom-field">
          <span class="f-label">인물 · 소품</span>
          <textarea data-custom="elements" rows="2" maxlength="240" placeholder="예: 작은 고양이, 빨간 머플러, 여행 가방">${esc(c.elements || "")}</textarea>
        </label>
        <label class="custom-field">
          <span class="f-label">표시 문구 / 글귀</span>
          <textarea data-custom="text" rows="2" maxlength="160" placeholder="예: 화면 표지판·배경 등에 넣을 문구">${esc(c.text || "")}</textarea>
        </label>
        <label class="custom-field">
          <span class="f-label">색감 · 분위기</span>
          <textarea data-custom="mood" rows="2" maxlength="160" placeholder="예: 노을빛 주황과 깊은 남색, 따뜻한 분위기">${esc(c.mood || "")}</textarea>
        </label>
      </div>
      <p class="custom-foot">화풍·재질·빛은 그대로 두고, 위에 적은 피사체·장면·글귀·색을 템플릿 기본값보다 우선합니다.</p>
    </div>`;
  }

  function syncPressed() {
    const style = current();
    const ss = state();
    $$("#controlFields [data-val]").forEach((btn) => {
      const key = btn.dataset.key;
      const spec = style.controls.find((c) => c.key === key);
      let on = false;
      if (key === "captionMode") on = ss.c.captionMode === btn.dataset.val;
      else if (spec && spec.multi) on = (ss.c[key] || []).includes(btn.dataset.val);
      else if (spec) on = ss.c[key] === btn.dataset.val;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    $$("#presetGrid .preset-card").forEach((card) =>
      card.setAttribute("aria-pressed", card.dataset.preset === ss.presetId ? "true" : "false")
    );
  }

  /* ---------------- render: prompt cards ---------------- */
  function renderPromptCards() {
    $("#promptGrid").innerHTML = CARDS.map(
      (c) => `<article class="prompt-card" data-kind="${c.kind}">
        <div class="pc-head">
          <span class="pc-title"><span class="pc-icon" aria-hidden="true">${c.icon}</span>${c.title}</span>
          <span class="pc-lang ${c.cls}">${c.lang}</span>
          <span class="pc-count" id="cnt-${c.key}"></span>
          <button type="button" class="copy-btn" data-copy="${c.key}" aria-label="${c.title} ${c.lang} 복사">복사</button>
        </div>
        <pre class="pc-body" id="pre-${c.key}" tabindex="0"></pre>
      </article>`
    ).join("");
  }

  /* ---------------- gallery ---------------- */
  function renderGallery() {
    const style = current();
    $("#galleryTitle").innerHTML = `${esc(style.name)} 스타일로 만든 <span class="hand">결과물</span>`;
    $("#galleryGrid").innerHTML = style.samples
      .map(
        (s, i) => `<button type="button" class="shot" data-sample="${i}">
          <span class="shot-img"><img src="assets/${esc(s.file)}" alt="${esc(s.title)} 예시 그림" loading="lazy" width="600" height="780"${s.pos ? ` style="object-position:${esc(s.pos)}"` : ""}></span>
          <span class="shot-info">
            <span class="shot-title">${esc(s.title)}</span>
            <span class="shot-line">${esc(s.caption)}</span>
            <span class="shot-cta">눌러서 이 설정 불러오기 →</span>
          </span>
        </button>`
      )
      .join("");
  }

  /* ---------------- prompt update ---------------- */
  function summaryOf(style, ss) {
    const bits = [];
    style.controls.forEach((spec) => {
      if (spec.type === "text" || spec.type === "caption") return;
      /* 이 프리셋에서 숨긴 칩(hideIn)은 결과 요약에도 넣지 않습니다 */
      if (spec.hideIn && spec.hideIn.includes(ss.presetId)) return;
      const val = ss.c[spec.key];
      if (spec.multi) {
        (val || []).forEach((id) => {
          const o = (spec.options || []).find((x) => x.id === id);
          if (o) bits.push(o.label);
        });
      } else {
        const o = (spec.options || spec.modes || []).find((x) => x.id === val);
        if (o && spec.key !== "ratio") bits.push(o.label);
      }
    });
    const ratio = (style.controls.find((c) => c.key === "ratio") || { options: window.MPS.RATIOS }).options.find(
      (r) => r.id === ss.c.ratio
    );
    return [ratio ? ratio.id : "", ...bits.slice(0, 5)].filter(Boolean).join(" · ");
  }

  function update() {
    const style = current();
    const ss = state();
    const cv = customValues(ss);
    /* 직접 입력한 표시 문구가 있으면, 글이 있는 스타일(린니·유나·캘리)의 글귀도 그 문구로 바꿔
       프롬프트 안에 두 가지 다른 글자가 함께 나오는 모순을 막습니다. 저장된 글귀는 건드리지 않습니다. */
    const buildSs = cv.text ? Object.assign({}, ss, { caption: cv.text, captionTouched: true }) : ss;
    const ctx = makeCtx(style, buildSs);
    const blockEn = customBlock(ss, "en");
    const blockKo = customBlock(ss, "ko");
    try {
      prompts = {
        imageEn: guardText(withCustom(style.build.imageEn(ctx), blockEn), "en", style, ctx, cv.text),
        imageKo: guardText(withCustom(style.build.imageKo(ctx), blockKo), "ko", style, ctx, cv.text),
        motionEn: guardText(withCustom(style.build.motionEn(ctx), blockEn), "en", style, ctx, cv.text),
        motionKo: guardText(withCustom(style.build.motionKo(ctx), blockKo), "ko", style, ctx, cv.text)
      };
    } catch (err) {
      console.warn("prompt build failed", err);
      prompts = { imageEn: "프롬프트를 만드는 중 문제가 생겼습니다.", imageKo: "", motionEn: "", motionKo: "" };
    }

    Object.keys(prompts).forEach((k) => {
      const pre = document.getElementById("pre-" + k);
      const cnt = document.getElementById("cnt-" + k);
      if (pre) pre.textContent = prompts[k];
      if (cnt) cnt.textContent = `${prompts[k].length.toLocaleString()}자`;
    });

    const p = presetOf(style, ss);
    let title = p.label;
    ["format", "composition", "motion"].some((key) => {
      const spec = style.controls.find((c) => c.key === key);
      if (!spec) return false;
      const o = (spec.options || []).find((x) => x.id === ss.c[key]);
      if (!o) return false;
      title = `${p.label} · ${o.label}`;
      return true;
    });
    const hasCustom = customActive(cv);
    $("#resultTitle").textContent = `${p.emoji || "✦"} ${title}${hasCustom ? " · 직접 변경" : ""}`;
    $("#resultSub").textContent = [summaryOf(style, ss), hasCustom ? "✏️ " + customSummaryKo(cv) : ""]
      .filter(Boolean)
      .join(" · ");

    /* 하단 가드 안내도 직접 입력한 문구에 맞춰 바꿉니다 — 문구를 넣었는데
       "다른 글자도 넣지 마세요"만 남아 모순되는 것처럼 읽히는 것을 막습니다. */
    const guardNote = $("#guardCustomNote");
    if (guardNote) {
      if (cv.text) {
        guardNote.innerHTML = style.textGuard
          ? `직접 입력한 표시 문구 <b>‘${esc(cv.text)}’</b>가 이 스타일의 글귀로 들어가고, <b>낙관·작가명 규칙은 그대로</b> 유지됩니다.`
          : `직접 입력한 표시 문구 <b>‘${esc(cv.text)}’</b>만 글자로 허용되고, 다른 글자·서명·워터마크·로고는 계속 금지됩니다.`;
        guardNote.hidden = false;
      } else {
        guardNote.hidden = true;
        guardNote.textContent = "";
      }
    }

    /* 글이 있는 스타일은 글귀 입력칸도 같은 문구를 보여 줘 두 칸이 엇갈리지 않게 합니다. */
    const captionInput = $('#controlFields [data-text="caption"]');
    if (captionInput) {
      const want = cv.text || ss.caption || "";
      if (captionInput.value !== want) captionInput.value = want;
    }

    const ratioSpec = style.controls.find((c) => c.key === "ratio");
    const ratio = (ratioSpec ? ratioSpec.options : window.MPS.RATIOS).find((r) => r.id === ss.c.ratio);
    if (ratio) {
      $("#ratioNote").textContent = `${ratio.label} · ${ratio.note} · 이미지 프롬프트에는 "${ratio.en}" 기준으로 적혀 있습니다. 미드저니처럼 비율을 옵션으로 받는 도구라면 끝에 --ar ${ratio.id} 를 붙이세요.`;
    }

    resetCopyButtons();
  }

  function resetCopyButtons() {
    $$(".copy-btn").forEach((b) => {
      b.classList.remove("done");
      b.textContent = "복사";
    });
  }

  /* ---------------- 적용 상태 표시 ---------------- */
  /* 실시간 프리뷰는 그대로 두고, 사용자가 직접 고친 내용을 ‘프롬프트 적용’으로
     확정했는지를 빌더 하단과 결과 헤더에 함께 보여 줍니다. */
  let applyState = "clean";
  let applyTimer = null;
  const APPLY_TEXT = {
    clean: {
      main: "✓ 지금 화면의 설정이 프롬프트 4종에 반영되어 있습니다",
      head: "✓ 프롬프트 4종 반영 상태"
    },
    dirty: {
      main: "수정 내용이 있습니다 — 아래 '프롬프트 적용'을 눌러 반영하세요",
      head: "● 적용 대기 — '프롬프트 적용'을 누르세요"
    },
    applying: {
      main: "적용 중… 프롬프트 4종을 다시 쓰고 있습니다",
      head: "적용 중…"
    },
    applied: {
      main: "✓ 프롬프트 4종에 반영 완료",
      head: "✓ 프롬프트 4종 반영 완료"
    }
  };

  function applyBtnReset() {
    const btn = $("#applyBtn");
    if (!btn) return;
    btn.disabled = false;
    btn.classList.remove("busy");
    btn.textContent = "✨ 프롬프트 적용";
  }

  function setApplyState(next) {
    applyState = next;
    const conf = APPLY_TEXT[next] || APPLY_TEXT.clean;
    const main = $("#applyStatus");
    const head = $("#applyStatusHead");
    if (main) {
      main.textContent = conf.main;
      main.dataset.state = next;
    }
    if (head) {
      head.textContent = conf.head;
      head.dataset.state = next;
    }
    const btn = $("#applyBtn");
    if (btn) btn.classList.toggle("is-dirty", next === "dirty");
  }

  function markDirty() {
    if (applyState === "applying") {
      clearTimeout(applyTimer);
      applyBtnReset();
    }
    if (applyState !== "dirty") setApplyState("dirty");
  }

  function flashPromptCards() {
    $$(".prompt-card").forEach((card) => {
      card.classList.remove("flash");
      void card.offsetWidth;
      card.classList.add("flash");
      setTimeout(() => card.classList.remove("flash"), 1600);
    });
  }

  function applyPrompts() {
    if (applyState === "applying") return;
    clearTimeout(applyTimer);
    update();
    setApplyState("applying");
    const btn = $("#applyBtn");
    if (btn) {
      btn.disabled = true;
      btn.classList.add("busy");
      btn.textContent = "적용 중…";
    }
    applyTimer = setTimeout(() => {
      applyBtnReset();
      setApplyState("applied");
      flashPromptCards();
      toast("프롬프트 4종에 반영했습니다 ✓");
      if (window.innerWidth <= 1080) scrollToWork();
    }, 700);
  }

  function clearCustomFields() {
    const ss = state();
    ss.custom = CUSTOM_EMPTY();
    $$("#customFields textarea").forEach((t) => (t.value = ""));
    markDirty();
    update();
    toast("직접 변경 입력을 비웠습니다");
  }

  /* ---------------- actions ---------------- */
  function applyPreset(id, scroll) {
    const style = current();
    const ss = state();
    const preset = style.presets.find((p) => p.id === id);
    if (!preset) return;

    ss.presetId = id;
    ss.scene = "";
    if (preset.seed) Object.assign(ss.c, preset.seed);
    if (preset.object) ss.c.objects = [preset.object];
    if (preset.color) ss.c.color = preset.color;
    if (preset.caption) ss.caption = preset.caption;
    ss.captionTouched = false;

    renderControls();
    update();
    markDirty();
    if (scroll) scrollToWork();
  }

  function applySample(index) {
    const style = current();
    const ss = state();
    const sample = style.samples[index];
    if (!sample) return;
    ss.presetId = sample.preset;
    ss.scene = "";
    ss.caption = sample.caption || "";
    ss.captionTouched = true;
    if (sample.seed) Object.assign(ss.c, sample.seed);
    renderControls();
    update();
    markDirty();
    scrollToWork();
    toast(`"${sample.title}" 설정을 불러왔습니다`);
  }

  function scrollToWork() {
    const target = window.innerWidth <= 1080 ? $(".result") : $("#builder");
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function randomize() {
    const style = current();
    const ss = state();
    if (typeof style.randomize !== "function") return;
    const roll = style.randomize(makeCtx(style, ss));
    if (roll.preset) {
      const preset = style.presets.find((p) => p.id === roll.preset);
      if (preset) {
        ss.presetId = preset.id;
        if (preset.object) ss.c.objects = [preset.object];
        if (preset.color) ss.c.color = preset.color;
      }
    }
    if (roll.seed) Object.assign(ss.c, roll.seed);
    ss.scene = "";
    if (roll.caption) {
      ss.caption = roll.caption;
      ss.captionTouched = true;
    }
    renderControls();
    update();
    markDirty();
    toast("랜덤 영감으로 새 프롬프트를 만들었습니다 ✨");
  }

  function resetStyle() {
    const style = current();
    const first = style.presets[0];
    store[style.id] = {
      presetId: first.id,
      scene: "",
      caption: first.caption || "",
      captionTouched: false,
      c: Object.assign({}, style.defaults, (first.seed || {})),
      custom: CUSTOM_EMPTY()
    };
    if (first.object && !first.seed) store[style.id].c.objects = [first.object];
    if (first.color && !first.seed) store[style.id].c.color = first.color;
    renderControls();
    update();
    markDirty();
    toast(`${style.name} 스타일을 처음 상태로 되돌렸습니다`);
  }

  function diceCaption() {
    const style = current();
    const ss = state();
    const preset = presetOf(style, ss);
    const pool = (preset.captions || []).filter((c) => c !== ss.caption);
    if (!pool.length) {
      toast("이 카드에는 다른 글귀가 없습니다");
      return;
    }
    ss.caption = pool[Math.floor(Math.random() * pool.length)];
    ss.captionTouched = true;
    const input = $('#controlFields [data-text="caption"]');
    if (input) input.value = ss.caption;
    const cs = customState(ss);
    if (cs.text) {
      cs.text = ss.caption;
      const ct = $('#customFields [data-custom="text"]');
      if (ct) ct.value = ss.caption;
    }
    update();
    markDirty();
  }

  /* ---------------- clipboard ---------------- */
  async function writeClipboard(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (e) {
      /* fall through */
    }
    try {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;top:-2000px;left:-2000px;opacity:0";
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      const ok = document.execCommand("copy");
      document.body.removeChild(ta);
      return ok;
    } catch (e) {
      return false;
    }
  }

  async function copyOne(key, btn) {
    const ok = await writeClipboard(prompts[key] || "");
    if (ok) {
      if (btn) {
        btn.classList.add("done");
        btn.textContent = "복사 완료 ✓";
        setTimeout(() => {
          btn.classList.remove("done");
          btn.textContent = "복사";
        }, 2000);
      }
      const card = CARDS.find((c) => c.key === key);
      toast(`${card.lang} ${card.title}를 복사했습니다`);
    } else {
      toast("복사가 막혔습니다. 프롬프트를 길게 눌러 직접 선택해 주세요");
    }
  }

  function allPromptsText() {
    const style = current();
    return [
      `# ${style.name} · ${$("#resultTitle").textContent.replace(/^[^\w가-힣]+/, "")}`,
      "",
      "── 🖼️ IMAGE PROMPT (EN) ──",
      prompts.imageEn,
      "",
      "── 🖼️ IMAGE PROMPT (KO) ──",
      prompts.imageKo,
      "",
      "── 🎬 MOTION PROMPT (EN) ──",
      prompts.motionEn,
      "",
      "── 🎬 MOTION PROMPT (KO) ──",
      prompts.motionKo
    ].join("\n");
  }

  /* ---------------- library ---------------- */
  function readLibrary() {
    try {
      const raw = localStorage.getItem(LS_LIB);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (e) {
      /* file:// 또는 저장소 차단 */
    }
    return memoryLib.slice();
  }

  function writeLibrary(list) {
    memoryLib = list.slice();
    try {
      localStorage.setItem(LS_LIB, JSON.stringify(list));
    } catch (e) {
      /* 메모리 보관으로 대체 */
    }
    renderLibrary(list);
  }

  function fmtDate(iso) {
    const d = new Date(iso);
    if (isNaN(d.getTime())) return "";
    const pad = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}.${pad(d.getMonth() + 1)}.${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }

  function renderLibrary(listArg) {
    const list = listArg || readLibrary();
    $("#libCount").textContent = String(list.length);
    $("#libStatus").textContent = list.length
      ? `${list.length}개의 프롬프트가 저장되어 있습니다.`
      : "저장된 프롬프트가 없습니다. 빌더에서 '보관함에 저장'을 눌러 보세요.";

    $("#libList").innerHTML = list.length
      ? list
          .map((item) => {
            const style = styleById(item.styleId);
            return `<article class="lib-item">
              <div class="lib-top">
                <span class="lib-badge" style="--badge:${esc(style.accent)}">${esc(item.styleName || style.name)}</span>
                <h3>${esc(item.title)}</h3>
                <span class="lib-date">${esc(fmtDate(item.at))}</span>
              </div>
              <p class="lib-caption">${esc(item.caption || "")}</p>
              <p class="lib-meta">${esc(item.meta || "")}</p>
              <details class="lib-details">
                <summary>프롬프트 네 가지 보기</summary>
                <div class="lib-prompts">
                  <div><h4>🖼️ 이미지 · EN</h4><pre>${esc(item.prompts.imageEn)}</pre></div>
                  <div><h4>🖼️ 이미지 · KO</h4><pre>${esc(item.prompts.imageKo)}</pre></div>
                  <div><h4>🎬 영상 · EN</h4><pre>${esc(item.prompts.motionEn)}</pre></div>
                  <div><h4>🎬 영상 · KO</h4><pre>${esc(item.prompts.motionKo)}</pre></div>
                </div>
              </details>
              <div class="lib-btns">
                <button type="button" class="mini-btn" data-load="${esc(item.id)}">불러오기</button>
                <button type="button" class="mini-btn" data-copy-item="${esc(item.id)}">네 가지 복사</button>
                <button type="button" class="mini-btn danger" data-del="${esc(item.id)}">삭제</button>
              </div>
            </article>`;
          })
          .join("")
      : `<div class="lib-empty">
          <p class="lib-empty-emoji" aria-hidden="true">🗂️</p>
          <p>빌더에서 마음에 드는 조합을 만든 뒤 <b>보관함에 저장</b>을 눌러 주세요.</p>
        </div>`;
  }

  function saveCurrent() {
    const style = current();
    const ss = state();
    const list = readLibrary();
    const entry = {
      id: "p" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5),
      at: new Date().toISOString(),
      styleId: style.id,
      styleName: style.name,
      styleTab: style.tab,
      presetId: ss.presetId,
      title: $("#resultTitle").textContent.replace(/^[^\w가-힣]+/, ""),
      caption: ss.caption,
      scene: ss.scene,
      brief,
      c: JSON.parse(JSON.stringify(ss.c)),
      custom: Object.assign({}, customState(ss)),
      meta: summaryOf(style, ss),
      prompts: JSON.parse(JSON.stringify(prompts))
    };
    list.unshift(entry);
    writeLibrary(list.slice(0, 300));
    toast("보관함에 저장했습니다");
  }

  function loadEntry(id) {
    const list = readLibrary();
    const item = list.find((x) => x.id === id);
    if (!item) return;
    const style = styleById(item.styleId);
    if (!store[style.id]) return;
    currentId = style.id;
    store[style.id] = {
      presetId: item.presetId,
      scene: item.scene || "",
      caption: item.caption || "",
      captionTouched: true,
      c: Object.assign({}, style.defaults, item.c || {}),
      custom: Object.assign(CUSTOM_EMPTY(), item.custom || {})
    };
    brief = !!item.brief;
    $("#briefMode").checked = brief;
    renderTabs();
    renderStyleIntro();
    renderPresets();
    renderControls();
    renderGallery();
    update();
    syncPressed();
    setApplyState("clean");
    $("#builder").scrollIntoView({ behavior: "smooth", block: "start" });
    toast(`"${item.title}" 프롬프트를 불러왔습니다`);
  }

  function deleteEntry(id) {
    const list = readLibrary().filter((x) => x.id !== id);
    writeLibrary(list);
    toast("보관함에서 삭제했습니다");
  }

  function buildMarkdown(list) {
    const lines = [
      "# PicturePrompt Studio · 프롬프트 보관함",
      "",
      `- 내보낸 시각: ${fmtDate(new Date().toISOString())}`,
      `- 저장된 프롬프트: ${list.length}개`,
      "",
      "---",
      ""
    ];
    list.forEach((item, i) => {
      lines.push(`## ${i + 1}. [${item.styleName}] ${item.title}`);
      lines.push("");
      lines.push(`- 저장: ${fmtDate(item.at)}`);
      lines.push(`- 설정: ${item.meta || "-"}`);
      if (item.caption) lines.push(`- 글귀: ${item.caption}`);
      if (item.scene) lines.push(`- 직접 입력한 장면: ${item.scene}`);
      const cv = item.custom || {};
      if (cv.subject) lines.push(`- 직접 바꾼 주제·장면: ${cv.subject}`);
      if (cv.elements) lines.push(`- 직접 바꾼 인물·소품: ${cv.elements}`);
      if (cv.text) lines.push(`- 직접 바꾼 표시 문구: ${cv.text}`);
      if (cv.mood) lines.push(`- 직접 바꾼 색감·분위기: ${cv.mood}`);
      lines.push(`- 간결 모드: ${item.brief ? "켜짐" : "꺼짐"}`);
      lines.push("");
      lines.push("### 🖼️ 이미지 프롬프트 (English)");
      lines.push("");
      lines.push("```text");
      lines.push(item.prompts.imageEn || "");
      lines.push("```");
      lines.push("");
      lines.push("### 🖼️ 이미지 프롬프트 (한국어)");
      lines.push("");
      lines.push("```text");
      lines.push(item.prompts.imageKo || "");
      lines.push("```");
      lines.push("");
      lines.push("### 🎬 영상 모션 프롬프트 (English)");
      lines.push("");
      lines.push("```text");
      lines.push(item.prompts.motionEn || "");
      lines.push("```");
      lines.push("");
      lines.push("### 🎬 영상 모션 프롬프트 (한국어)");
      lines.push("");
      lines.push("```text");
      lines.push(item.prompts.motionKo || "");
      lines.push("```");
      lines.push("");
      lines.push("---");
      lines.push("");
    });
    return lines.join("\n");
  }

  async function exportMarkdown() {
    const list = readLibrary();
    if (!list.length) {
      toast("보관함이 비어 있습니다. 먼저 저장해 주세요");
      return;
    }
    const md = buildMarkdown(list);
    const d = new Date();
    const pad = (n) => String(n).padStart(2, "0");
    const filename = `my-prompt-studio-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}.md`;
    let ok = false;
    try {
      const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = filename;
      a.rel = "noopener";
      document.body.appendChild(a);
      a.click();
      setTimeout(() => {
        URL.revokeObjectURL(url);
        a.remove();
      }, 2000);
      ok = true;
    } catch (e) {
      ok = false;
    }
    if (ok) {
      toast(`${filename} 파일로 내보냈습니다`);
    } else {
      const copied = await writeClipboard(md);
      toast(copied ? "파일 저장이 막혀 마크다운을 클립보드로 복사했습니다" : "내보내기가 막혔습니다");
    }
  }

  /* ---------------- events ---------------- */
  function bind() {
    $("#styleTabs").addEventListener("click", (e) => {
      const tab = e.target.closest("[data-style]");
      if (!tab || tab.dataset.style === currentId) return;
      currentId = tab.dataset.style;
      renderTabs();
      renderStyleIntro();
      renderPresets();
      renderControls();
      renderGallery();
      update();
      centerActiveTab();
      markDirty();
      /* 스타일을 바꾸면 늘 페이지 맨 위에서 새 스타일을 보여줍니다 — 깊이 스크롤한 상태에서
         탭을 눌러도 이전 위치에 머물지 않도록 전환 즉시 최상단으로 올립니다.
         html에 scroll-behavior:smooth가 걸려 있어 behavior를 명시하지 않으면 그 규칙을 따라
         천천히 미끄러지므로, 이 이동만 'instant'로 고정합니다. */
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      toast(`${current().name} 스타일로 전환했습니다`);
    });

    $("#presetGrid").addEventListener("click", (e) => {
      const card = e.target.closest("[data-preset]");
      if (!card) return;
      applyPreset(card.dataset.preset, true);
    });

    $("#controlForm").addEventListener("click", (e) => {
      const clearCustom = e.target.closest("#customClearBtn");
      if (clearCustom) {
        clearCustomFields();
        return;
      }
      const dice = e.target.closest('[data-action="dice"]');
      if (dice) {
        diceCaption();
        return;
      }
      const btn = e.target.closest("[data-val]");
      if (!btn) return;
      const style = current();
      const ss = state();
      const key = btn.dataset.key;
      const val = btn.dataset.val;
      const spec = style.controls.find((c) => c.key === key);
      if (!spec) return;

      if (key === "captionMode") {
        ss.c.captionMode = val;
      } else if (spec.multi) {
        const arr = Array.isArray(ss.c[key]) ? ss.c[key].slice() : [];
        const i = arr.indexOf(val);
        if (i >= 0) arr.splice(i, 1);
        else {
          if (spec.max && arr.length >= spec.max) arr.shift();
          arr.push(val);
        }
        ss.c[key] = arr;
      } else {
        ss.c[key] = val;
      }
      syncPressed();
      update();
      markDirty();
    });

    $("#controlForm").addEventListener("input", (e) => {
      const input = e.target;
      if (!input.dataset) return;
      /* 모든 스타일 공통 ‘직접 바꾸기’ 입력 */
      if (input.dataset.custom) {
        customState(state())[input.dataset.custom] = input.value;
        markDirty();
        update();
        return;
      }
      if (!input.dataset.text) return;
      const ss = state();
      if (input.dataset.text === "scene") {
        ss.scene = input.value;
      } else if (input.dataset.text === "caption") {
        ss.caption = input.value;
        ss.captionTouched = true;
        /* 직접 바꾸기 칸의 표시 문구가 켜져 있으면 두 칸을 같이 움직입니다 */
        const cs = customState(ss);
        if (cs.text) {
          cs.text = input.value;
          const ct = $('#customFields [data-custom="text"]');
          if (ct && ct.value !== input.value) ct.value = input.value;
        }
      } else {
        /* 도시명·랜드마크처럼 스타일이 정의한 임의의 텍스트 컨트롤 */
        ss.c[input.dataset.text] = input.value;
      }
      update();
    });

    $("#briefMode").addEventListener("change", (e) => {
      brief = e.target.checked;
      update();
      markDirty();
      toast(brief ? "간결 모드로 바꿨습니다" : "상세 모드로 바꿨습니다");
    });

    $("#applyBtn").addEventListener("click", applyPrompts);
    $("#randomBtn").addEventListener("click", randomize);
    $("#resetBtn").addEventListener("click", resetStyle);
    $("#saveBtn").addEventListener("click", saveCurrent);
    $("#exportBtn").addEventListener("click", exportMarkdown);

    $("#copyAllBtn").addEventListener("click", async () => {
      const ok = await writeClipboard(allPromptsText());
      toast(ok ? "프롬프트 네 가지를 한 번에 복사했습니다" : "복사가 막혔습니다. 각 카드의 복사를 눌러 주세요");
    });

    $("#promptGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-copy]");
      if (!btn) return;
      copyOne(btn.dataset.copy, btn);
    });

    $("#galleryGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-sample]");
      if (!btn) return;
      applySample(Number(btn.dataset.sample));
    });

    $("#libList").addEventListener("click", async (e) => {
      const load = e.target.closest("[data-load]");
      if (load) {
        loadEntry(load.dataset.load);
        return;
      }
      const del = e.target.closest("[data-del]");
      if (del) {
        deleteEntry(del.dataset.del);
        return;
      }
      const copy = e.target.closest("[data-copy-item]");
      if (copy) {
        const item = readLibrary().find((x) => x.id === copy.dataset.copyItem);
        if (!item) return;
        const text = [
          "── 🖼️ IMAGE PROMPT (EN) ──",
          item.prompts.imageEn,
          "",
          "── 🖼️ IMAGE PROMPT (KO) ──",
          item.prompts.imageKo,
          "",
          "── 🎬 MOTION PROMPT (EN) ──",
          item.prompts.motionEn,
          "",
          "── 🎬 MOTION PROMPT (KO) ──",
          item.prompts.motionKo
        ].join("\n");
        const ok = await writeClipboard(text);
        toast(ok ? "프롬프트 네 가지를 복사했습니다" : "복사가 막혔습니다");
      }
    });

    $("#clearBtn").addEventListener("click", () => {
      const btn = $("#clearBtn");
      if (!clearArmed) {
        clearArmed = true;
        btn.textContent = "한 번 더 누르면 비웁니다";
        btn.classList.add("armed");
        clearTimeout(clearTimer);
        clearTimer = setTimeout(() => {
          clearArmed = false;
          btn.textContent = "보관함 비우기";
          btn.classList.remove("armed");
        }, 4000);
        return;
      }
      clearArmed = false;
      clearTimeout(clearTimer);
      btn.textContent = "보관함 비우기";
      btn.classList.remove("armed");
      writeLibrary([]);
      toast("보관함을 비웠습니다");
    });

    document.addEventListener("keydown", (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        $("#copyAllBtn").click();
      }
    });
  }

  /* ---------------- sticky 높이 동기화 ---------------- */
  /* 스타일 탭이 한 줄을 넘어 줄바꿈되면 스타일 바 높이가 달라집니다. 고정 위치(top)와
     앵커 이동 여백(scroll-padding-top)을 실제 높이로 맞춰, 탭이 늘어나도 겹치거나 가려지지 않게 합니다. */
  function syncStickyMetrics() {
    const top = document.querySelector(".topbar");
    const bar = document.querySelector(".stylebar");
    if (!top || !bar) return;
    const th = Math.round(top.getBoundingClientRect().height);
    const bh = Math.round(bar.getBoundingClientRect().height);
    const root = document.documentElement;
    root.style.setProperty("--topbar-h", th + "px");
    root.style.setProperty("--anchor-pad", th + bh + 10 + "px");
  }

  /* ---------------- init ---------------- */
  function init() {
    if (!STYLES.length) return;
    renderHeroStats();
    renderMetaDescription();
    renderTabs();
    renderPromptCards();
    renderStyleIntro();
    renderPresets();
    renderControls();
    renderGallery();
    renderLibrary();
    bind();
    update();
    setApplyState("clean");
    syncStickyMetrics();
    window.addEventListener("resize", syncStickyMetrics);
    window.addEventListener("load", syncStickyMetrics);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncStickyMetrics);
  }

  document.addEventListener("DOMContentLoaded", init);
})();
