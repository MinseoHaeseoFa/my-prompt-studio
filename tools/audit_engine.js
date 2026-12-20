/* ============================================================
   PicturePrompt Studio · tools/audit_engine.js
   프롬프트 전수 점검용 생성기 — 브라우저 없이 data/*.js 빌더를
   그대로 실행해 모든 스타일 × 프리셋 × 옵션 조합의 4종 프롬프트를
   만들고, 규칙 위반을 모아 JSON으로 돌려줍니다.
   실행: python3 tools/audit_prompts.py
   ============================================================ */

(function () {
  const H = window.MPS.helpers;
  const STYLES = (window.MPS.styles || []).slice().sort((a, b) => (a.order || 99) - (b.order || 99));
  const RATIO_IDS = (window.MPS.RATIOS || []).map((r) => r.id);

  const TEXT_GUARD = {
    en: "No date stamp, no time stamp, no signature, no watermark, no logo, and no @ username or social media handle anywhere in the frame; no text beyond the caption this prompt already asks for.",
    ko: "화면 안에 날짜·시간·서명·워터마크·로고·@ 계정명을 넣지 마세요. 이 프롬프트가 이미 요청한 글귀 밖의 다른 글자도 넣지 마세요."
  };

  function guardText(prompt, lang, style, ctx) {
    let guard = style && style.textGuard ? style.textGuard[lang] : null;
    if (typeof guard === "function") guard = guard(ctx);
    guard = guard || TEXT_GUARD[lang];
    if (!prompt) return "";
    if (prompt.indexOf(guard) !== -1) return prompt;
    return prompt.replace(/\s+$/, "") + "\n\n" + guard;
  }

  function makeCtx(style, ss, brief) {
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
    return { st: ss, style, preset, brief, get, list, text, scene, changed, pick: H.pick, cap: H.cap, stripDot: H.stripDot };
  }

  function stateFor(style, preset) {
    const c = Object.assign({}, style.defaults, preset.seed || {});
    if (preset.object && !preset.seed) c.objects = [preset.object];
    if (preset.color && !preset.seed) c.color = preset.color;
    return { presetId: preset.id, scene: "", caption: preset.caption || "", captionTouched: false, c };
  }

  function build(style, ss, brief) {
    const ctx = makeCtx(style, ss, brief);
    const v = ss.custom || (window.MPS.custom ? window.MPS.custom.empty() : {});
    return {
      imageEn: window.MPS.custom.finish(style, style.build.imageEn(ctx), "image", "en", v, ctx),
      imageKo: window.MPS.custom.finish(style, style.build.imageKo(ctx), "image", "ko", v, ctx),
      motionEn: window.MPS.custom.finish(style, style.build.motionEn(ctx), "motion", "en", v, ctx),
      motionKo: window.MPS.custom.finish(style, style.build.motionKo(ctx), "motion", "ko", v, ctx)
    };
  }

  /* ---------------- 규칙 ---------------- */
  const NEG = /(\bno\b|\bnot\b|\bwithout\b|\bnone\b|\bnever\b|\bempty\b|\bzero\b|\bavoid\b|\bimpossible\b|없|아니|말고|금지|비어|비운|빼|않|불가능)/i;

  function sentences(text) {
    return String(text)
      .split(/\n+|(?<=[.!?。])\s+/u)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function positive(text, re) {
    return sentences(text).filter((s) => re.test(s) && !NEG.test(s));
  }

  const WORDS = {
    companionEn: /\b(kitten|puppy|cat|dog|duckling|animal companion)\b/i,
    companionKo: /(강아지|고양이|새끼 오리|오리|동반 동물)/,
    crowdEn: /\b(crowd|pedestrian|pedestrians|walker|walkers|shoppers|students|passers-by|people)\b/i,
    crowdKo: /(군중|행인|사람들|구경꾼|학생들)/,
    figureEn: /\b(figure|figures|walker|walkers|child|children|girl|boy|woman|man|person|people|pedestrian|pedestrians)\b/i,
    figureKo: /(인물|행인|소녀|소년|여자아이|남자아이|아이 둘|사람(?=[이가은는도들과와을를]))/,
    umbrellaEn: /\bumbrella\b/i,
    umbrellaKo: /우산/,
    sealEn: /\bred seal\b/i,
    sealKo: /붉은 낙관/,
    petalFallEn: /\b(leaf|leaves|petal|petals|snowflake|snowflakes|blossom|blossoms)\b[^.]{0,80}\b(fall|falls|falling|drift|drifts|drifting|released)\b/i,
    petalFallKo: /(잎|꽃잎|눈송이|꽃송이)[^.]{0,50}(떨어|내려|흩날|흐르)/,
    rainEn: /\brain\b[^.]{0,40}\b(fall|falls|falling|streak|streaks|drizzle|downpour)\b/i,
    rainKo: /비[^.]{0,30}(내리|쏟아|줄기)/,
    walkEn: /\b(walk cycle|gait|walker|walkers|pedestrian|pedestrians|trot)\b/i,
    walkKo: /(보행|걷는 사람|종종걸음)/
  };

  function effectiveCaption(style, ss) {
    const capCtrl = style.controls.find((c) => c.key === "caption");
    if (!capCtrl) return "";
    if (ss.c.captionMode === "none") return "";
    return String(ss.caption || "").trim();
  }


  /* 선택하지 않은 오브젝트가 다른 문단(장면·비트)에 남아 있는지 */
  const OBJECT_WORDS = {
    linni: ["objects", [
      ["flower", /\b(flower|flowers)\b|꽃(?!잎)/i],
      ["sprout", /\b(sprout|sprouts)\b|새싹/i],
      ["heart", /\bheart\b|하트/i],
      ["lantern", /\blantern\b|등불/i],
      ["umbrella", /\bumbrella\b|우산/i],
      ["plane", /\bpaper plane\b|종이비행기/i],
      ["book", /\b(open book|a book|books|thin book)\b|책(?!상)/i],
      ["star", /\bstar\b|별(?!일)/i],
      ["pig", /\bpig\b|돼지/i],
      ["cup", /\bcup\b|컵|머그/i]
    ]],
    mini: ["prop", [
      ["headphones", /\bheadphones\b|헤드폰/i],
      ["umbrella", /\bumbrella\b|우산/i],
      ["basket", /\bbasket\b|장바구니/i],
      ["mug", /\bmug\b|머그/i]
    ]],
    yuna: ["prop", [
      ["notebook", /\bnotebook\b|공책/i],
      ["mug", /\bmug\b|머그/i],
      ["blanket", /\bblanket\b|이불/i],
      ["noodles", /\bnoodles\b|라면/i],
      ["phone", /\bphone\b|휴대폰/i]
    ]],
    wool: ["wool", [
      ["pomHat", /\bbobble hat\b|방울모자/i],
      ["mittens", /\bmittens\b|벙어리장갑/i],
      ["scarf", /\bscarf\b|목도리/i],
      ["feltCat", /\bfelted wool cat\b|펠트 양모 고양이|펠트 고양이/i],
      ["blanket", /\bwool blanket\b|울 담요/i],
      ["feltFlowers", /\bfelt balls?\b|펠트 (공|꽃)/i]
    ]],
    motion: ["mascot", [
      ["cat", /\b(black cat|cat|kitten)\b|고양이/i],
      ["dog", /\b(puppy|dog|puppies)\b|강아지/i],
      ["rabbit", /\b(rabbit|bunny)\b|토끼/i]
    ]]
  };

  function stripQuoted(t) {
    return String(t).replace(/"[^"]*"/g, '""');
  }

  function check(style, ss, brief, prompts) {
    const issues = [];
    const c = ss.c;
    const preset = style.presets.find((p) => p.id === ss.presetId) || style.presets[0];
    const hidden = (key) => {
      const spec = style.controls.find((x) => x.key === key);
      return !!(spec && spec.hideIn && spec.hideIn.includes(preset.id));
    };
    const add = (kind, key, detail, hit) =>
      issues.push({ kind, key, preset: preset.id, brief, detail, hit: String(hit).slice(0, 260) });

    /* 1. 문자열 조립 결함 */
    Object.keys(prompts).forEach((kind) => {
      const t = prompts[kind];
      if (!t.trim()) add("empty", kind, "빈 프롬프트", "EMPTY");
      if (/[ \t]{2,}/.test(t)) add("space", kind, "연속 공백", t.match(/[^\n]*[ \t]{2,}[^\n]*/)[0]);
      if (/[ \t]+[.,;!?]/.test(t)) add("punct", kind, "구두점 앞 공백", t.match(/[^\n]*[ \t]+[.,;!?][^\n]*/)[0]);
      if (/(?<!\.)\.\.(?!\.)/.test(t) || /。。/.test(t)) add("punct", kind, "중복 마침표", t.match(/[^\n]*\.\.[^\n]*/)[0]);
      if (/undefined|null|\[object Object\]|NaN|\$\{/.test(t)) add("assembly", kind, "치환 실패", t.match(/[^\n]*(undefined|null|NaN|\$\{)[^\n]*/)[0]);
      if (/\n{3,}/.test(t)) add("blank", kind, "삼중 개행", "\\n\\n\\n");
      const dup = t.match(/\b([A-Za-z가-힣]{2,})[ \t]+\1\b/i);
      if (dup) add("grammar", kind, `중복 단어 ${dup[1]}`, t.match(/[^\n]*\b([A-Za-z가-힣]{2,})\s+\1\b[^\n]*/i)[0]);
      if (/,\s*,/.test(t)) add("grammar", kind, "중복 쉼표", t.match(/[^\n]*,\s*,[^\n]*/)[0]);
      const punctText = t.replace(/\b(e\.g|i\.e|vs|approx|a\.m|p\.m)\./gi, "$1");
      if (/\.\s+[a-z]/.test(punctText)) add("grammar", kind, "마침표 뒤 소문자", punctText.match(/[^\n]*\.\s+[a-z][^\n]*/)[0]);
      const missingStop = t.match(/\b[a-z]{2,}\s+(One|The|A|An|Nothing|No|This|It|Both|Each|Only|Every)\b/);
      if (missingStop) add("grammar", kind, "마침표 누락 의심", t.match(/[^\n]*\b[a-z]{2,}\s+(One|The|A|An|Nothing|No|This|It|Both|Each|Only|Every)\b[^\n]*/)[0]);
      const parenText = t.replace(/(^|\s)\d+\)/g, "$1");
      const open = (parenText.match(/\(/g) || []).length, close = (parenText.match(/\)/g) || []).length;
      if (open !== close) add("grammar", kind, `괄호 불균형 ${open}/${close}`, "()");
      const enNoQuote = stripQuoted(t);
      if (kind.endsWith("En") && /[가-힣]/.test(enNoQuote)) add("lang", kind, "영문 프롬프트에 한글", enNoQuote.match(/[^\n]*[가-힣][^\n]*/)[0]);
      const ratioMatches = t.match(/\b\d{1,2}:\d{1,2}(?![\d.])/g) || [];
      ratioMatches.forEach((r) => {
        if (RATIO_IDS.includes(r) && r !== c.ratio) add("ratio", kind, `선택 비율 ${c.ratio}와 다른 표기 ${r}`, r);
      });
    });

    const enAll = prompts.imageEn + "\n" + prompts.motionEn;
    const koAll = prompts.imageKo + "\n" + prompts.motionKo;

    /* 2. 동반 동물 없음 */
    if (!hidden("companion") && Object.prototype.hasOwnProperty.call(c, "companion") && c.companion === "none") {
      positive(enAll, WORDS.companionEn).forEach((s) => add("companion", "en", "동반 동물 없음인데 동물 언급", s));
      positive(koAll, WORDS.companionKo).forEach((s) => add("companion", "ko", "동반 동물 없음인데 동물 언급", s));
    }
    /* 3. 사람 없음 (crowd/figures) */
    ["crowd", "figures"].forEach((key) => {
      if (hidden(key) || !Object.prototype.hasOwnProperty.call(c, key) || c[key] !== "none") return;
      positive(enAll, WORDS.crowdEn).forEach((s) => add(key, "en", "사람 없음인데 사람 언급", s));
      positive(koAll, WORDS.crowdKo).forEach((s) => add(key, "ko", "사람 없음인데 사람 언급", s));
      positive(enAll, WORDS.figureEn).forEach((s) => add(key, "en", "사람 없음인데 인물 언급", s));
      positive(koAll, WORDS.figureKo).forEach((s) => add(key, "ko", "사람 없음인데 인물 언급", s));
      if (key === "figures") {
        positive(enAll, WORDS.walkEn).forEach((s) => add(key, "en", "사람 없음인데 보행 언급", s));
        positive(koAll, WORDS.walkKo).forEach((s) => add(key, "ko", "사람 없음인데 보행 언급", s));
      }
    });
    /* 4. 우산 없음 */
    if (!hidden("umbrella") && Object.prototype.hasOwnProperty.call(c, "umbrella") && c.umbrella === "none") {
      positive(enAll, WORDS.umbrellaEn).forEach((s) => add("umbrella", "en", "우산 없음인데 우산 언급", s));
      positive(koAll, WORDS.umbrellaKo).forEach((s) => add("umbrella", "ko", "우산 없음인데 우산 언급", s));
    }
    /* 5. 낙관 없음 */
    if (!hidden("seal") && Object.prototype.hasOwnProperty.call(c, "seal") && c.seal === "none") {
      positive(enAll, WORDS.sealEn).forEach((s) => add("seal", "en", "낙관 없음인데 붉은 낙관 언급", s));
      positive(koAll, WORDS.sealKo).forEach((s) => add("seal", "ko", "낙관 없음인데 붉은 낙관 언급", s));
      const artist = String(c.artist || "벼리");
      if (enAll.includes(`"${artist}"`) || koAll.includes(`"${artist}"`)) add("seal", "both", "낙관 없음인데 작가명 인용", artist);
    }
    /* 6. 낙하 입자 없음 */
    if (!hidden("air") && Object.prototype.hasOwnProperty.call(c, "air") && c.air === "none") {
      positive(enAll, WORDS.petalFallEn).forEach((s) => add("air", "en", "낙하 없음인데 잎/눈 낙하 언급", s));
      positive(koAll, WORDS.petalFallKo).forEach((s) => add("air", "ko", "낙하 없음인데 잎/눈 낙하 언급", s));
    }
    /* 7. 글귀 없음 */
    const cap = effectiveCaption(style, ss);
    if (!cap) {
      const presetCap = String(preset.caption || "").trim();
      if (presetCap && (enAll.includes(`"${presetCap}"`) || koAll.includes(`"${presetCap}"`))) {
        add("caption", "both", "글귀 없음인데 프리셋 글귀가 남음", presetCap);
      }
    }
    /* 8. 성별 대명사 — 남성/복수 인물 선택 시 she/her */
    if ((c.cast === "boy" || c.cast === "kids" || c.subject === "man" || c.subject === "couple" || c.figure === "two" || c.figures === "couple" || c.figures === "family") && enAll) {
      positive(enAll, /\b(she|her|hers)\b/i).forEach((s) => add("gender", "en", "선택한 인물과 다른 여성 대명사", s));
    }
    /* 9. 복수 인물인데 단수 표현 */
    if ((c.subject === "couple" || c.figure === "two" || c.cast === "kids") && /\bsingle (person|figure|subject)\b/i.test(enAll)) {
      add("plural", "en", "복수 인물인데 단수 표현", enAll.match(/[^\n]*\bsingle (person|figure|subject)\b[^\n]*/i)[0]);
    }
    /* 10. 비/눈/안개 — 비 갠 뒤·안개인데 비가 내림 */
    if (c.weather === "afterRain" || c.weather === "fog") {
      positive(prompts.motionEn, WORDS.rainEn).forEach((s) => add("weather", "en", `${c.weather}인데 비 내림`, s));
      positive(prompts.motionKo, WORDS.rainKo).forEach((s) => add("weather", "ko", `${c.weather}인데 비 내림`, s));
    }
    /* 11. 겨울인데 꽃잎/잎 낙하 */
    if (c.season === "winter") {
      positive(enAll, /\b(petal|petals|blossom|blossoms)\b/i).forEach((s) => add("season", "en", "겨울인데 꽃잎 언급", s));
      positive(enAll, /\b(leaves|leaf)\b[^.]{0,40}\b(drift|fall|falling)\b/i).forEach((s) => add("season", "en", "겨울인데 잎 낙하 언급", s));
      positive(koAll, /(꽃잎|벚꽃)/).forEach((s) => add("season", "ko", "겨울인데 꽃잎 언급", s));
    }
    /* 12. 스튜디오 단색 배경인데 거리 표현 */
    if (style.id === "mini" && /\bstreet\b/i.test(enAll)) {
      add("studio", "en", "단색 세트인데 거리(street) 표현", enAll.match(/[^\n]*\bstreet\b[^\n]*/i)[0]);
    }
    /* 13. 동반 동물이 두 발인데 네 발 보행 */
    if (c.companion === "duckling") {
      if (/\b(four-beat|four legs|paws|all fours)\b/i.test(enAll)) add("gait", "en", "오리인데 네 발 보행", enAll.match(/[^\n]*\b(four-beat|four legs|paws|all fours)\b[^\n]*/i)[0]);
      if (/(네 박자|네 발|발바닥)/.test(koAll)) add("gait", "ko", "오리인데 네 발 보행", koAll.match(/[^\n]*(네 박자|네 발|발바닥)[^\n]*/)[0]);
    }
    /* 14. 선택하지 않은 오브젝트가 장면/비트에 남음 */
    const ow = OBJECT_WORDS[style.id];
    if (ow) {
      const [key, words] = ow;
      const selected = Array.isArray(c[key]) ? c[key] : [c[key]];
      const cleanEn = stripQuoted(enAll);
      const cleanKo = stripQuoted(koAll);
      words.forEach(([id, re]) => {
        if (selected.includes(id)) return;
        positive(cleanEn, re).forEach((s) => add("object", "en", `${key}=${Array.isArray(c[key]) ? c[key].join("+") : c[key]}인데 ${id} 언급`, s));
        positive(cleanKo, re).forEach((s) => add("object", "ko", `${key}=${Array.isArray(c[key]) ? c[key].join("+") : c[key]}인데 ${id} 언급`, s));
      });
    }
    /* 15. 인물 없음인데 옷이 몸에 걸림 */
    if (!hidden("figure") && c.figure === "none" && style.id === "wool" && /(worn over|drawn head|drawn hands|drawn lap|drawn knee|drawn feet|입혀|씌워|얹혀|그려진 (머리|손|무릎|발))/i.test(enAll + koAll)) {
      add("figure", "both", "인물 없음인데 그려진 신체에 소품을 얹음", (enAll + koAll).match(/[^\n]*(worn over|drawn head|drawn hands|worn|그려진)[^\n]*/i)[0]);
    }
    return issues;
  }

  /* ---------------- 조합 생성 ---------------- */
  const results = [];
  const stats = { states: 0, prompts: 0, issues: 0 };

  function run(style, ss) {
    [false, true].forEach((brief) => {
      const prompts = build(style, ss, brief);
      stats.states++;
      stats.prompts += 4;
      const issues = check(style, ss, brief, prompts);
      if (issues.length) {
        issues.forEach((i) => results.push(Object.assign({ style: style.id, scene: ss.scene, c: ss.c, caption: ss.caption }, i)));
      }
    });
  }

  function optionIds(style, key) {
    const spec = style.controls.find((c) => c.key === key);
    if (!spec) return [];
    const opts = spec.options || spec.modes || [];
    return opts.map((o) => o.id);
  }

  function vary(style, base, key, value) {
    const ss = JSON.parse(JSON.stringify(base));
    ss.c[key] = value;
    return ss;
  }

  const CRITICAL = {
    linni: ["composition", "cast", "objects", "color", "captionMode"],
    hsh: ["motion", "curtain", "cast", "companion", "particle", "light"],
    yuna: ["format", "emotion", "prop", "companion", "captionMode"],
    zen: ["place", "foliage", "figures", "motion", "air", "light"],
    mini: ["figure", "companion", "crowd", "outfit", "prop", "shot", "palette", "light", "motion"],
    wash: ["subject", "weather", "place", "outfit", "umbrella", "shot", "palette", "light", "motion"],
    poster: ["season", "palette", "ground", "figures", "sky", "label", "motion"],
    calli: ["captionMode", "seal", "sealPos", "ink", "accent", "layout", "motion"],
    wool: ["figure", "wool", "tone", "light", "motion"],
    papercut: ["sky", "traveler", "motion"],
    motion: ["mascot", "duration", "fps", "bgm", "sfx", "ratio"],
    paperdiorama: ["place", "season", "time", "weather", "motion", "camera"],
    minidiorama: ["form", "place", "season", "time", "weather", "motion", "camera"],
    vignette: ["place", "season", "time", "weather", "motion", "camera"]
  };

  const hiddenKey = (style, preset, key) => {
    const spec = style.controls.find((x) => x.key === key);
    return !!(spec && spec.hideIn && spec.hideIn.includes(preset.id));
  };

  STYLES.forEach((style) => {
    const presets = style.presets || [];
    presets.forEach((preset) => {
      const base = stateFor(style, preset);
      run(style, base);
      style.controls.forEach((spec) => {
        if (spec.hideIn && spec.hideIn.includes(preset.id)) return;
        const opts = spec.options || spec.modes || [];
        opts.forEach((o) => run(style, vary(style, base, spec.key, o.id)));
      });
      const keys = CRITICAL[style.id] || [];
      const extremes = (key) => {
        const ids = optionIds(style, key);
        return ids.filter((id) => id === "none" || id === "empty" || id === "");
      };
      const pairs = [];
      for (let i = 0; i < keys.length; i++) for (let j = i + 1; j < keys.length; j++) pairs.push([keys[i], keys[j]]);
      pairs.forEach(([a, b]) => {
        if (hiddenKey(style, preset, a) || hiddenKey(style, preset, b)) return;
        const va = (extremes(a)[0] || optionIds(style, a)[optionIds(style, a).length - 1]);
        const vb = (extremes(b)[0] || optionIds(style, b)[optionIds(style, b).length - 1]);
        const ss = JSON.parse(JSON.stringify(base));
        ss.c[a] = va;
        ss.c[b] = vb;
        run(style, ss);
      });
    });

    let seed = 20261204 + style.id.length * 977;
    const rnd = () => {
      seed = (seed * 1103515245 + 12345) & 0x7fffffff;
      return seed / 0x7fffffff;
    };
    for (let n = 0; n < 300; n++) {
      const preset = presets[Math.floor(rnd() * presets.length)];
      const ss = stateFor(style, preset);
      style.controls.forEach((spec) => {
        if (spec.type === "text" || spec.type === "caption") return;
        if (spec.hideIn && spec.hideIn.includes(preset.id)) return;
        const opts = spec.options || spec.modes || [];
        if (!opts.length) return;
        if (spec.multi) {
          const count = Math.floor(rnd() * ((spec.max || 2) + 1));
          const picked = [];
          for (let k = 0; k < count; k++) picked.push(opts[Math.floor(rnd() * opts.length)].id);
          ss.c[spec.key] = Array.from(new Set(picked));
        } else if (rnd() < 0.55) {
          ss.c[spec.key] = opts[Math.floor(rnd() * opts.length)].id;
        }
      });
      if (style.controls.some((x) => x.key === "caption")) {
        const capCtrl = style.controls.find((x) => x.key === "caption");
        const modes = capCtrl.modes || [];
        if (modes.length) ss.c.captionMode = modes[Math.floor(rnd() * modes.length)].id;
      }
      if (typeof style.randomize === "function" && rnd() < 0.2) {
        const roll = style.randomize(makeCtx(style, ss, false));
        if (roll.seed) Object.assign(ss.c, roll.seed);
        if (roll.preset && style.presets.some((p) => p.id === roll.preset)) ss.presetId = roll.preset;
        if (roll.caption) ss.caption = roll.caption;
      }
      run(style, ss);
    }
  });

  globalThis.__auditDebug = { STYLES, stateFor, build, makeCtx };

  return JSON.stringify({
    stats,
    totalIssues: results.length,
    byKind: results.reduce((m, r) => ((m[r.kind] = (m[r.kind] || 0) + 1), m), {}),
    byStyle: results.reduce((m, r) => ((m[r.style] = (m[r.style] || 0) + 1), m), {}),
    sample: results
  });
})();
