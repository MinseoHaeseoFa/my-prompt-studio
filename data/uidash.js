/* ============================================================
   PicturePrompt Studio · data/uidash.js
   ⑮ UIDASH — UI·대시보드 모션 (살아 있는 제품 인터페이스)
   2026-12-26 노션 디자인 정리본(today-2026-12-26-design-guide.md)에서 실측한
   대시보드 레이아웃(#9 결정 대기열 · #21 타이밍 판단 · #1 테마 설정),
   PIN·OTP·로그인 화면(#4 #13 #2 #8), 액체 UI(#16 goo 탭 · #8 행 단위 스태거),
   차트 모션(#17)을 하나의 스타일로 묶었습니다.
   이미지 프롬프트 = 화면 키 프레임(정지 UI 캡처), 영상 모션 프롬프트 = 인터페이스
   모션 브리프(HTML/CSS/JS 또는 Remotion)입니다. 22종 6단 램프 팔레트를 고르면
   영문·국문 × 이미지·영상 네 가지 프롬프트 모두에 역할별 HEX가 자동으로 들어갑니다.
   ============================================================ */

(function () {
  const H = MPS.helpers;

  /* ---------- 22종 6단 램프 팔레트 ----------
     오늘 정리본 §4의 검증 HEX를 그대로 옮겼습니다. UI 16종은 슬라이드의 어두움→밝음
     6단을 [딥, 잉크, 강조, 틴트, 서피스, 배경] 역할에 1:1로 잇고, 자연 6종은 사진에서
     뽑은 HEX 중 역할 6개를 고릅니다. */
  const PALETTES = [
    /* #19 @uiuxaadi — 10 Stunning Colour Palettes */
    { id: "glacier-blue", name: "Glacier Blue", group: "UI", use: "금융·업무 대시보드",
      ramp: ["#0A1F44", "#0D3E7C", "#1579E6", "#5BAFF9", "#B9DEFF", "#EAF6FF"],
      roles: { deep: "#0A1F44", ink: "#0D3E7C", accent: "#1579E6", tint: "#5BAFF9", surface: "#B9DEFF", bg: "#EAF6FF" } },
    { id: "cherry-cola", name: "Cherry Cola", group: "UI", use: "경고·위험 상태",
      ramp: ["#2B010B", "#540012", "#8F001A", "#D4193C", "#FF6B7A", "#FFE7EA"],
      roles: { deep: "#2B010B", ink: "#540012", accent: "#8F001A", tint: "#D4193C", surface: "#FF6B7A", bg: "#FFE7EA" } },
    { id: "pistachio", name: "Pistachio", group: "UI", use: "정상·회복 상태",
      ramp: ["#1B3B1A", "#2E5D2C", "#5B8F43", "#8FCF6A", "#C7E9A5", "#F3FBE6"],
      roles: { deep: "#1B3B1A", ink: "#2E5D2C", accent: "#5B8F43", tint: "#8FCF6A", surface: "#C7E9A5", bg: "#F3FBE6" } },
    { id: "lavender", name: "Lavender", group: "UI", use: "인증·포커스",
      ramp: ["#4B2E83", "#6C44D9", "#9671F6", "#BCA6FF", "#DDD0FF", "#F5F2FF"],
      roles: { deep: "#4B2E83", ink: "#6C44D9", accent: "#9671F6", tint: "#BCA6FF", surface: "#DDD0FF", bg: "#F5F2FF" } },
    { id: "tropical-aqua", name: "Tropical Aqua", group: "UI", use: "탭 인디케이터",
      ramp: ["#004D4D", "#007E7A", "#00B3A6", "#34DCC7", "#A6F4EA", "#E8FFFB"],
      roles: { deep: "#004D4D", ink: "#007E7A", accent: "#00B3A6", tint: "#34DCC7", surface: "#A6F4EA", bg: "#E8FFFB" } },
    { id: "ruby-red", name: "Ruby Red", group: "UI", use: "브랜드 레드의 밝은 변주",
      ramp: ["#5B0A14", "#8F0417", "#E11D3A", "#FF4757", "#FFA3AE", "#FFE8EB"],
      roles: { deep: "#5B0A14", ink: "#8F0417", accent: "#E11D3A", tint: "#FF4757", surface: "#FFA3AE", bg: "#FFE8EB" } },
    { id: "desert-sand", name: "Desert Sand", group: "UI", use: "크림 톤 워크스페이스",
      ramp: ["#3E2A1F", "#6B4426", "#A0673A", "#D9A870", "#F4D9B6", "#FFF6E8"],
      roles: { deep: "#3E2A1F", ink: "#6B4426", accent: "#A0673A", tint: "#D9A870", surface: "#F4D9B6", bg: "#FFF6E8" } },
    { id: "electric-cyan", name: "Electric Cyan", group: "UI", use: "프로스트 블루",
      ramp: ["#001F2E", "#003E5C", "#007EA7", "#00C2FF", "#7BEFFF", "#E6FCFF"],
      roles: { deep: "#001F2E", ink: "#003E5C", accent: "#007EA7", tint: "#00C2FF", surface: "#7BEFFF", bg: "#E6FCFF" } },
    { id: "olive-luxe", name: "Olive Luxe", group: "UI", use: "딥 그린·골드",
      ramp: ["#2B3A0A", "#4D6B17", "#7A9F2A", "#B4D658", "#D9EC9A", "#F5FAE6"],
      roles: { deep: "#2B3A0A", ink: "#4D6B17", accent: "#7A9F2A", tint: "#B4D658", surface: "#D9EC9A", bg: "#F5FAE6" } },
    { id: "peach-sorbet", name: "Peach Sorbet", group: "UI", use: "복숭아 CTA·차트",
      ramp: ["#7A2E1E", "#C24D33", "#FF7A59", "#FFA98A", "#FFD6C2", "#FFF4EF"],
      roles: { deep: "#7A2E1E", ink: "#C24D33", accent: "#FF7A59", tint: "#FFA98A", surface: "#FFD6C2", bg: "#FFF4EF" } },
    /* #23 @uiuxaadi — Luxury 6종 */
    { id: "teal-mint-luxury", name: "Teal Mint Luxury", group: "UI", use: "그린-틸 럭셔리",
      ramp: ["#0B3D3B", "#115E59", "#14B8A6", "#5EEAD4", "#CFFAFE", "#F0FDFA"],
      roles: { deep: "#0B3D3B", ink: "#115E59", accent: "#14B8A6", tint: "#5EEAD4", surface: "#CFFAFE", bg: "#F0FDFA" } },
    { id: "modern-neutral-luxury", name: "Modern Neutral Luxury", group: "UI", use: "무채색 기준선",
      ramp: ["#111827", "#374151", "#6B7280", "#D1D5DB", "#E5E7EB", "#F9FAFB"],
      roles: { deep: "#111827", ink: "#374151", accent: "#6B7280", tint: "#D1D5DB", surface: "#E5E7EB", bg: "#F9FAFB" } },
    { id: "nordic-blue-luxury", name: "Nordic Blue Luxury", group: "UI", use: "업무 대시보드 블루",
      ramp: ["#0F172A", "#1D4ED8", "#3B82F6", "#93C5FD", "#DBEAFE", "#F8FAFF"],
      roles: { deep: "#0F172A", ink: "#1D4ED8", accent: "#3B82F6", tint: "#93C5FD", surface: "#DBEAFE", bg: "#F8FAFF" } },
    { id: "crimson-rose-luxury", name: "Crimson Rose Luxury", group: "UI", use: "레드 계열",
      ramp: ["#7F1D1D", "#DC2626", "#F87171", "#FCA5A5", "#FEE2E2", "#FFF5F5"],
      roles: { deep: "#7F1D1D", ink: "#DC2626", accent: "#F87171", tint: "#FCA5A5", surface: "#FEE2E2", bg: "#FFF5F5" } },
    { id: "royal-violet-luxury", name: "Royal Violet Luxury", group: "UI", use: "OTP 보라 계열",
      ramp: ["#4C1D95", "#7C3AED", "#A78BFA", "#C4B5FD", "#EDE9FE", "#FAF5FF"],
      roles: { deep: "#4C1D95", ink: "#7C3AED", accent: "#A78BFA", tint: "#C4B5FD", surface: "#EDE9FE", bg: "#FAF5FF" } },
    { id: "blush-pink-luxury", name: "Blush Pink Luxury", group: "UI", use: "로즈·핑크",
      ramp: ["#9D174D", "#DB2777", "#F472B6", "#FDA4AF", "#FBCFE8", "#FFF1F6"],
      roles: { deep: "#9D174D", ink: "#DB2777", accent: "#F472B6", tint: "#FDA4AF", surface: "#FBCFE8", bg: "#FFF1F6" } },
    /* #20 @illustrator.blog_artist — Nature palette 6종 (사진에서 뽑은 HEX) */
    { id: "avocado", name: "Avocado", group: "자연", use: "자연 그린",
      ramp: ["#0E2010", "#253C1B", "#3E5B2E", "#5B7F49", "#83A56D", "#E5EDDE"],
      roles: { deep: "#0E2010", ink: "#253C1B", accent: "#3E5B2E", tint: "#5B7F49", surface: "#83A56D", bg: "#E5EDDE" } },
    { id: "maple", name: "Maple", group: "자연", use: "단풍 오렌지",
      ramp: ["#8B0D0D", "#D71919", "#F04A20", "#F7931E", "#FFD43B", "#8FB326", "#4E3F0C"],
      roles: { deep: "#4E3F0C", ink: "#8B0D0D", accent: "#F04A20", tint: "#8FB326", surface: "#F7931E", bg: "#FFD43B" } },
    { id: "rose", name: "Rose", group: "자연", use: "장미·잎 그린",
      ramp: ["#6B0013", "#A80D22", "#E1223B", "#2E5D2F", "#4F8F3A", "#A7C957", "#D7E7B8"],
      roles: { deep: "#6B0013", ink: "#2E5D2F", accent: "#E1223B", tint: "#4F8F3A", surface: "#A7C957", bg: "#D7E7B8" } },
    { id: "mango", name: "Mango", group: "자연", use: "망고 옐로",
      ramp: ["#E30A17", "#F57C00", "#F4A261", "#F7D117", "#A4C639", "#4E8F2D", "#1F4D1F"],
      roles: { deep: "#1F4D1F", ink: "#4E8F2D", accent: "#F57C00", tint: "#A4C639", surface: "#F4A261", bg: "#F7D117" } },
    { id: "blue-hibiscus", name: "Blue Hibiscus", group: "자연", use: "히비스커스 레드·블루",
      ramp: ["#8B0022", "#E11D48", "#58B0E6", "#8ED4F7", "#D4F0FF", "#4F8F2D", "#1B4D2E"],
      roles: { deep: "#8B0022", ink: "#1B4D2E", accent: "#E11D48", tint: "#58B0E6", surface: "#8ED4F7", bg: "#D4F0FF" } },
    { id: "pink-hibiscus", name: "Pink Hibiscus", group: "자연", use: "히비스커스 핑크",
      ramp: ["#8B004E", "#E91584", "#FF6BB1", "#FFB6D9", "#FFE4F1", "#6B8E23", "#2D4D1E"],
      roles: { deep: "#8B004E", ink: "#2D4D1E", accent: "#E91584", tint: "#FF6BB1", surface: "#FFB6D9", bg: "#FFE4F1" } }
  ];

  const PAL_BY_ID = {};
  PALETTES.forEach((p) => (PAL_BY_ID[p.id] = p));
  const PAL_OPTIONS = PALETTES.map((p) => ({ id: p.id, label: p.name, ramp: p.ramp, use: p.use }));

  /* ---------- 화면 설정 ---------- */
  const THEMES = {
    light: {
      label: "라이트",
      en: "light surface — the page sits on the background tone with cards one step brighter, titles in the ink tone and soft low shadows",
      ko: "라이트 — 바탕 색 위에 카드를 한 단계 밝게 얹고, 제목은 잉크 색, 그림자는 옅고 낮게"
    },
    dark: {
      label: "다크",
      en: "dark surface — the page sits on the deep tone, raised cards use the ink tone with a faint 1 px light border, body text flips to near-white and the accent keeps its hue",
      ko: "다크 — 딥 색 위에 화면을 앉히고, 카드는 잉크 색에 1px 밝은 테두리, 본문 글자는 흰색에 가깝게 뒤집고, 강조색은 같은 색상 계열을 유지"
    },
    wipe: {
      label: "라이트↔다크 와이프",
      en: "light surface with a circular iris wipe to dark and back — the round reveal opens from one corner over 600 to 900 ms and the layout stays identical in both themes",
      ko: "라이트 바탕에서 원형 아이리스 와이프로 다크로 넘어갔다 돌아오는 구성 — 한 모서리에서 둥근 원이 600~900ms에 퍼지고 두 테마의 배치는 같음"
    }
  };

  const VIEWPORTS = {
    desktop: {
      label: "데스크톱 웹",
      shortEn: "a desktop web viewport about 1440 px wide with a left sidebar and a wide main canvas",
      shortKo: "약 1440px 너비의 데스크톱 웹 화면, 왼쪽 사이드바와 넓은 본문",
      en: "desktop web viewport about 1440 px wide — left sidebar and wide main canvas",
      ko: "약 1440px 너비의 데스크톱 웹 화면 — 왼쪽 사이드바와 넓은 본문"
    },
    tablet: {
      label: "폴드·태블릿",
      shortEn: "a foldable or tablet viewport about 800 px wide with the sidebar collapsed into a slim icon rail",
      shortKo: "약 800px 너비의 폴더블·태블릿 화면, 사이드바가 얇은 아이콘 레일로 접힘",
      en: "foldable or tablet viewport about 800 px wide — two columns and a slim icon rail instead of the sidebar",
      ko: "약 800px 너비의 폴더블·태블릿 화면 — 2열 배치와 얇은 아이콘 레일"
    },
    mobile: {
      label: "모바일 390",
      shortEn: "a 390 px wide phone viewport with a single-column stack, 44 px touch targets and the primary action pinned at the bottom",
      shortKo: "390px 너비 휴대폰 화면, 44px 터치 영역의 1열 스택, 주요 버튼은 아래 고정",
      en: "390 px wide phone viewport — single-column stack with 44 px touch targets and the primary action pinned at the bottom",
      ko: "390px 너비 휴대폰 화면 — 44px 터치 영역의 1열 스택, 주요 버튼은 아래 고정"
    }
  };

  const MOTIONS = {
    standard: {
      label: "표준 모션",
      en: "measured product-grade motion — 200 to 320 ms ease-out transitions, 40 to 60 ms stagger between cards and numbers counting up over 600 to 900 ms",
      ko: "절제된 제품급 모션 — 200~320ms 이즈아웃 전환, 카드 사이 40~60ms 스태거, 숫자는 600~900ms 동안 카운트업"
    },
    lively: {
      label: "생동감 있게",
      en: "lively spring-like motion — 380 to 480 ms moves with a light overshoot, liquid indicators that stretch and settle, and 60 to 90 ms press ripples",
      ko: "생동감 있는 스프링 모션 — 살짝 튀어 오르는 380~480ms 이동, 늘어났다 자리 잡는 액체 인디케이터, 60~90ms 눌림 리플"
    },
    calm: {
      label: "절제된 모션",
      en: "quiet restrained motion — only opacity and 6 px micro-shifts over 240 to 360 ms, with no bounce and no spring",
      ko: "조용하고 절제된 모션 — 240~360ms의 투명도와 6px 미세 이동만, 바운스와 스프링 없음"
    }
  };

  const DURATIONS = {
    "6": { label: "6초" },
    "8": { label: "8초" },
    "12": { label: "12초" }
  };
  const FPS = 30;

  /* ---------- 공통 문장 ---------- */
  const STYLE = {
    en: "a premium, production-grade product interface — a living dashboard or authentication screen drawn with crisp vector-sharp UI geometry, generous white space, a strict 12-column grid, rounded cards with 16 to 24 px corners and soft layered elevation, tabular numerals for every figure, one accent colour covering no more than a tenth of the screen, and small motion cues that show how the interface behaves",
    ko: "실제 출시 수준의 제품 인터페이스 — 벡터처럼 선명한 UI 도형, 넉넉한 여백, 엄격한 12열 그리드, 모서리 16~24px의 둥근 카드와 부드러운 층 그림자, 모든 숫자에 고정폭 숫자(tabular numerals), 화면의 10분의 1을 넘지 않는 강조색 하나, 인터페이스의 동작을 암시하는 작은 모션 단서로 그린 살아 있는 대시보드나 인증 화면"
  };

  const AVOID = {
    en: "Avoid: photographs, 3D renders, phone frames, browser chrome, skeleton loaders or placeholder lorem text, clip-art icons, emoji, heavy glow, gradients stronger than a ten percent accent wash, extra logos, watermarks, date stamps, @ usernames and any lettering that is not listed in the Labels line.",
    ko: "금지: 사진, 3D 렌더, 휴대폰 기기 프레임, 브라우저 창 테두리, 스켈레톤 로더나 의미 없는 자리표시 문구, 클립아트 아이콘, 이모지, 과한 발광, 강조 10퍼센트를 넘는 그라데이션, 여분의 로고·워터마크·날짜·시간·@ 계정명, 화면 문구 목록에 없는 글자."
  };

  const AVOID_M = {
    en: "Avoid: live-action footage, 3D camera fly-throughs, audio tracks, unintended screen cuts, flicker, layout jumps, placeholder lorem text, extra logos, watermarks, date stamps, @ usernames and any lettering that is not listed in the Labels line.",
    ko: "금지: 실사 영상, 3D 카메라 비행, 소리, 의도하지 않은 컷, 깜빡임, 배치가 튀는 움직임, 의미 없는 자리표시 문구, 여분의 로고·워터마크·날짜·시간·@ 계정명, 화면 문구 목록에 없는 글자."
  };

  /* ---------- 프리셋 ---------- */
  const PRESETS = [
    /* ① #9 Fieldnote — 행동 우선 대시보드 · 결정 대기열 -------------------- */
    {
      id: "queue",
      emoji: "📋",
      label: "SaaS 결정 대기열 대시보드",
      nameEn: "SaaS decision-queue dashboard",
      thumb: "uidash/queue.svg",
      caption: "큰 숫자 하나 · Needs you 3 결정 대기열 · ↵ 승인 / Esc 거절",
      seed: { palette: "modern-neutral-luxury", theme: "light", viewport: "desktop", motion: "standard", duration: "8", ratio: "16:9" },
      scene: {
        en: "a calm action-first SaaS overview dashboard: one hero figure of 340 runs today, a lime delta chip, a dot histogram of runs, a workflow list with tiny bar sparklines, and a decision queue headed \"Needs you 3\" on the right",
        ko: "행동을 먼저 묻는 차분한 SaaS 개요 대시보드 — 오늘의 실행 수 340을 큰 숫자 하나로 앞세우고, 라임색 델타 칩과 실행 기록을 점으로 찍은 히스토그램, 작은 막대 스파크라인이 붙은 워크플로 목록, 오른쪽에는 \"Needs you 3\"라는 제목의 결정 대기열을 둔 화면"
      },
      layout: {
        en: "top bar with the eyebrow \"FIELDNOTE / OVERVIEW\", a large Overview title, a Today, 7 days and 30 days segmented control, a bell with a count badge and a black pill button \"+ New workflow\"; below it a two-column layout where the wide left column holds the hero number and the workflow list and the narrower right column holds the decision queue",
        ko: "윗줄에 \"FIELDNOTE / OVERVIEW\" 아이브로우, 큰 Overview 제목, Today·7 days·30 days 세그먼트 컨트롤, 숫자 배지가 붙은 종 아이콘, 검정 알약 버튼 \"+ New workflow\"를 놓고, 그 아래는 넓은 왼쪽 열에 히어로 숫자와 워크플로 목록, 좁은 오른쪽 열에 결정 대기열을 둔 2열 배치"
      },
      components: {
        en: "the hero figure \"Runs today 340\" in tabular numerals with a lime chip reading \"↑ 20.4% vs last Wednesday\" and three supporting metrics \"Success rate 99.4%\", \"Median run 4.1s\" and \"Peak 09:00\"; a dot histogram of completed, waiting and one failed run with a white callout tag \"09:40 · 3.1× SLOWER\", a black pill \"NOW 11:02\", a black button \"Pause retries · 15 min\" and a ghost link \"Trace →\"; the workflow list whose rows pair a dense mini bar sparkline, a status chip such as \"Healthy\" or \"Waiting on you\" and a next-run time; the decision queue with a coloured count on \"Needs you 3\" and three rows, each with a code like \"AR-214\", a title, a reason, an elapsed time like \"12m\", a black Approve button, a ghost Decline button and subtle enter and Esc key hints, with the footer line \"Avg wait 14 min · ↵ approve · Esc decline\"",
        ko: "고정폭 숫자로 쓴 히어로 수치 \"Runs today 340\"와 라임색 델타 칩 \"↑ 20.4% vs last Wednesday\", 보조 지표 세 개 \"Success rate 99.4%\", \"Median run 4.1s\", \"Peak 09:00\", 완료·대기·실패 한 건을 점으로 찍은 히스토그램과 흰색 주석 태그 \"09:40 · 3.1× SLOWER\", 검정 알약 \"NOW 11:02\", 검정 버튼 \"Pause retries · 15 min\", 고스트 링크 \"Trace →\", 촘촘한 미니 막대 스파크라인과 \"Healthy\"·\"Waiting on you\" 같은 상태 칩, 다음 실행 시각이 한 줄씩 붙은 워크플로 목록, 그리고 \"Needs you 3\" 제목에 색 있는 개수를 단 결정 대기열 세 줄 — 줄마다 \"AR-214\" 같은 코드, 제목, 사유, \"12m\" 같은 경과 시간, 검정 Approve 버튼, 고스트 Decline 버튼, 은은한 ↵·Esc 키 힌트를 두고 맨 아래에 \"Avg wait 14 min · ↵ approve · Esc decline\" 한 줄"
      },
      typography: {
        en: "one clean neutral sans-serif family, an extra-bold tabular hero number around 64 px, 36 px section titles, 17 px body text, 13 px captions and 12 px uppercase labels",
        ko: "깔끔한 중립 산세리프 한 가지 — 64px 안팎의 아주 굵은 고정폭 히어로 숫자, 36px 섹션 제목, 17px 본문, 13px 캡션, 12px 대문자 라벨"
      },
      labels: {
        en: "\"FIELDNOTE / OVERVIEW\", \"Overview\", \"Today\", \"7 days\", \"30 days\", \"+ New workflow\", \"Runs today\", \"340\", \"↑ 20.4% vs last Wednesday\", \"Success rate\", \"Median run\", \"Peak\", \"Workflows\", \"Active 18\", \"Paused 4\", \"Drafts 2\", \"Needs you 3\", \"Approve\", \"Decline\", \"Avg wait 14 min\"",
        ko: "\"FIELDNOTE / OVERVIEW\", \"Overview\", \"Today\", \"7 days\", \"30 days\", \"+ New workflow\", \"Runs today\", \"340\", \"↑ 20.4% vs last Wednesday\", \"Needs you 3\", \"Approve\", \"Decline\", \"Avg wait 14 min\""
      },
      texture: {
        en: "off-white matte canvas, white cards with a 1 px hairline border and soft low shadows, one lime accent used only on the delta chip and the Waiting on you chip, everything else neutral grey",
        ko: "오프화이트 무광 바탕, 1px 가는 테두리와 옅은 그림자를 두른 흰 카드, 라임 강조색은 델타 칩과 Waiting on you 칩에만 쓰고 나머지는 중립 회색"
      },
      choreo: {
        en: "0.0s cards fade up 12 px with a 50 ms stagger; the hero number counts from 158 to 340 over 0.9s; the dot histogram fills left to right; at 4.2s one Approve row collapses, \"Needs you 3\" becomes \"Needs you 2\" and the queue shortens; the clip settles on a readable screen",
        ko: "0.0초 카드가 50ms 간격으로 12px씩 떠오르고, 히어로 숫자가 0.9초 동안 158에서 340으로 올라가며, 점 히스토그램이 왼쪽에서 오른쪽으로 채워집니다. 4.2초에 Approve 한 줄이 접히며 \"Needs you 3\"이 \"Needs you 2\"로 줄고 대기열이 짧아집니다. 마지막은 자리 잡힌 읽기 좋은 화면으로 끝납니다."
      }
    },

    /* ② #21 Threads — 한국어 타이밍 대시보드 ------------------------------ */
    {
      id: "timing",
      emoji: "📈",
      label: "한국어 타이밍 대시보드",
      nameEn: "Korean stock timing dashboard",
      thumb: "uidash/timing.svg",
      caption: "3초 판단 카드 · 28/100 · 조건 도트 ●●●○ · 경고 콜아웃",
      seed: { palette: "glacier-blue", theme: "light", viewport: "desktop", motion: "standard", duration: "8", ratio: "16:9" },
      scene: {
        en: "a Korean stock timing dashboard titled \"타이밍 대시보드\": a navy stock chip, a five-tab segmented control, a cream decision hero card with the big verdict \"관망 · 현금 사수\" and the score \"28/100\", two status chips, a 2×2 metric tile grid and an amber warning callout",
        ko: "한국어 주식 타이밍 대시보드 — 네이비 종목 칩, 5탭 세그먼트, 큰 판정 \"관망 · 현금 사수\"와 점수 \"28/100\"을 앉힌 크림색 히어로 카드, 상태 칩 두 개, 2×2 지표 타일, 앰버색 경고 콜아웃이 있는 화면"
      },
      layout: {
        en: "a vertical flow on a wide canvas: header with a small logo, the title \"타이밍 대시보드\", a live clock \"23:44:12\" and a moon toggle; a wide search field; a row of stock filter chips; the five-tab segmented control; the cream hero card; and a pinned bottom action bar",
        ko: "한 화면 세로 흐름 — 로고와 \"타이밍 대시보드\" 제목, 갱신 시각 \"23:44:12\", 다크 토글을 둔 헤더, 넓은 검색 필드, 종목 필 칩 줄, 5탭 세그먼트, 그 아래 크림색 히어로 카드, 맨 아래 고정된 행동 막대"
      },
      components: {
        en: "the header clock and a moon icon toggle; a search field with the placeholder \"종목명 또는 티커 검색(예: 삼성전자, AAPL)\"; an active navy stock chip \"삼성전자 ×\"; the five tabs \"종합 · 차트 · 매크로 · 스코어 · 추천\" with the active tab as a white card; the cream hero card with the kicker \"3초 판단\", the large amber-ink verdict \"관망 · 현금 사수\", the right-aligned score \"28/100\" and the caption \"위험 회피\"; two status chips \"탈출 3/4 경고\" and \"회복 2/3 미회복\"; a 2×2 grid of white metric tiles reading \"1차 진입가 ₩168,744 (-8.1%)\", \"손절가 ₩147,295 (-19.8%)\", \"1차 목표가 ₩187,200 (손익비 1:1.6)\" and \"권장 비중 ≤12.1% (ATR 5.0% · 1%)\"; a condition-dot row reading \"매수 조건 3/4\" with three filled dots and one hollow dot; a soft amber callout headed \"물타기 금지\"; and a bottom bar with a pale yellow \"새로고침\" button and an auto-refresh segment \"자동 끔 | 15초 | 30초\"",
        ko: "헤더의 갱신 시각과 달 모양 다크 토글, 자리표시 문구가 \"종목명 또는 티커 검색(예: 삼성전자, AAPL)\"인 검색 필드, 활성 상태의 네이비 종목 칩 \"삼성전자 ×\", 활성 탭이 흰 카드로 뜨는 5탭 \"종합 · 차트 · 매크로 · 스코어 · 추천\", 키커 \"3초 판단\"과 큰 앰버 잉크 판정 \"관망 · 현금 사수\", 오른쪽 정렬 점수 \"28/100\"과 캡션 \"위험 회피\", 상태 칩 두 개 \"탈출 3/4 경고\"·\"회복 2/3 미회복\", \"1차 진입가 ₩168,744 (-8.1%)\", \"손절가 ₩147,295 (-19.8%)\", \"1차 목표가 ₩187,200 (손익비 1:1.6)\", \"권장 비중 ≤12.1% (ATR 5.0% · 1%)\"가 담긴 2×2 흰 지표 타일, 채운 점 세 개와 빈 점 하나로 된 \"매수 조건 3/4\" 조건 도트 줄, \"물타기 금지\" 제목의 연한 앰버 경고 콜아웃, 그리고 연노랑 \"새로고침\" 버튼과 \"자동 끔 | 15초 | 30초\" 자동 갱신 세그먼트를 둔 하단 막대"
      },
      typography: {
        en: "a Korean UI gothic family, a 44 px extra-bold verdict, a 40 px tabular score, 17 px body text and 13 px captions with tabular numerals everywhere",
        ko: "한국어 UI 고딕 한 가지, 44px 아주 굵은 판정, 40px 고정폭 점수, 17px 본문, 13px 캡션, 숫자는 모두 고정폭"
      },
      labels: {
        en: "\"타이밍 대시보드\", \"23:44:12\", \"다크\", \"종목명 또는 티커 검색(예: 삼성전자, AAPL)\", \"삼성전자 ×\", \"종합\", \"차트\", \"매크로\", \"스코어\", \"추천\", \"3초 판단\", \"관망 · 현금 사수\", \"28/100\", \"위험 회피\", \"탈출 3/4 경고\", \"회복 2/3 미회복\", \"1차 진입가\", \"손절가\", \"1차 목표가\", \"권장 비중\", \"매수 조건 3/4\", \"물타기 금지\", \"새로고침\", \"자동 끔\", \"15초\", \"30초\"",
        ko: "\"타이밍 대시보드\", \"23:44:12\", \"다크\", \"삼성전자 ×\", \"종합\", \"차트\", \"매크로\", \"스코어\", \"추천\", \"3초 판단\", \"관망 · 현금 사수\", \"28/100\", \"위험 회피\", \"탈출 3/4 경고\", \"회복 2/3 미회복\", \"매수 조건 3/4\", \"물타기 금지\", \"새로고침\""
      },
      texture: {
        en: "cool off-white page, one cream hero card carrying all the warmth, pure white metric tiles with 18 px corners, amber ink for the verdict, one red-tinted chip for the warning, and flat surfaces with no glass",
        ko: "서늘한 오프화이트 바탕, 따뜻함을 한 카드에 모은 크림색 히어로 카드, 모서리 18px의 순흰 지표 타일, 판정에는 앰버 잉크, 경고에는 붉은 틴트 칩 하나, 유리 효과 없는 평평한 면"
      },
      choreo: {
        en: "the score counts from 0 to 28 over 0.8s while the verdict line slides up 8 px; the four condition dots of \"매수 조건 3/4\" fill one by one at 60 ms intervals, three filled and one left hollow; the tabs swap with a 200 ms cross-fade; the amber callout breathes in softly last; one continuous screen take with no cut",
        ko: "점수가 0.8초 동안 0에서 28까지 올라가고 판정 문구가 8px 떠오릅니다. \"매수 조건 3/4\"의 조건 도트 네 개가 60ms 간격으로 하나씩 채워져 세 개는 채워지고 하나는 빈 점으로 남습니다. 탭은 200ms 크로스페이드로 바뀌고, 마지막에 앰버 경고 콜아웃이 은은하게 나타납니다. 컷 없는 한 번의 연속 화면입니다."
      }
    },

    /* ③ #4 — 뉴모피즘 OTP 진행 링 --------------------------------------- */
    {
      id: "otp",
      emoji: "🔐",
      label: "뉴모피즘 OTP 진행 링",
      nameEn: "soft neumorphic OTP screen with progress ring",
      thumb: "uidash/otp.svg",
      caption: "6칸 코드 + 3×4 키패드 · 원형 링 진행 · 오류 흔들림 · 성공 체크",
      seed: { palette: "lavender", theme: "light", viewport: "mobile", motion: "lively", duration: "8", ratio: "9:16" },
      scene: {
        en: "a soft neumorphic one-time-code verification screen: six rounded digit boxes above a 3×4 numeric keypad, a shield icon inside a circular progress ring at the top, and the heading \"Enter the code\" with the subtext \"Sent to +1 (555) ···-0142\"",
        ko: "부드러운 뉴모피즘 일회용 코드 인증 화면 — 3×4 숫자 키패드 위의 둥근 여섯 자리 박스, 맨 위 원형 진행 링 안의 방패 아이콘, \"Enter the code\" 제목과 \"Sent to +1 (555) ···-0142\" 보조 문구"
      },
      layout: {
        en: "one centred single-column card on a soft monochrome background: a small sun-shaped light and dark toggle at the top right, the shield ring, the two-line heading, the six digit boxes, a resend timer, the numeric keypad and a small caption line at the bottom",
        ko: "부드러운 단색 바탕 위에 가운데로 모은 1열 카드 하나 — 오른쪽 위 작은 해 모양 라이트·다크 토글, 방패 링, 두 줄 제목, 여섯 자리 박스, 재전송 타이머, 숫자 키패드, 맨 아래 작은 캡션"
      },
      components: {
        en: "a 64 px circular progress ring around the shield icon that fills as digits are entered; the heading \"The softest OTP screen\" with the second line \"you'll see today\" set in italic accent colour; the bold label \"Enter the code\"; the six rounded boxes with centred digits and the active box outlined with a caret; a resend line \"Resend code in 0:23\"; a 3×4 neumorphic keypad with digits 1 to 9 and their small letter groups, a fingerprint icon at the bottom left, 0 in the middle and a backspace key at the bottom right; an error state with a red ring, red digits, the red message \"That code didn't work\" and a quick shake; and a success state with a filled ring, a check mark, the heading \"You're verified\" and \"Welcome back, it's really you\"",
        ko: "숫자를 입력할수록 차오르는 방패 아이콘 둘레의 64px 원형 진행 링, 둘째 줄 \"you'll see today\"를 강조색 이탤릭으로 쓴 두 줄 제목 \"The softest OTP screen\", 굵은 라벨 \"Enter the code\", 숫자를 가운데 정렬한 여섯 자리 둥근 박스와 캐럿이 있는 활성 박스 테두리, \"Resend code in 0:23\" 재전송 줄, 1~9와 작은 글자 보조가 붙고 왼쪽 아래 지문 아이콘, 가운데 0, 오른쪽 아래 지우기 키를 둔 3×4 뉴모픽 키패드, 빨간 링·빨간 숫자·빨간 문구 \"That code didn't work\"와 짧은 흔들림이 있는 오류 상태, 링이 다 차고 체크와 \"You're verified\", \"Welcome back, it's really you\"가 뜨는 성공 상태"
      },
      typography: {
        en: "a rounded friendly sans, a 32 px heading, 24 px bold code digits, 13 px helper text and tracked-out uppercase micro labels",
        ko: "둥글고 친근한 산세리프, 32px 제목, 24px 굵은 코드 숫자, 13px 보조 문구, 자간을 넓힌 대문자 마이크로 라벨"
      },
      labels: {
        en: "\"The softest OTP screen\", \"you'll see today\", \"Enter the code\", \"Sent to +1 (555) ···-0142\", \"Resend code in 0:23\", \"That code didn't work\", \"From Messages 739 204\", \"You're verified\", \"Welcome back, it's really you\"",
        ko: "\"The softest OTP screen\", \"you'll see today\", \"Enter the code\", \"Sent to +1 (555) ···-0142\", \"Resend code in 0:23\", \"That code didn't work\", \"From Messages 739 204\", \"You're verified\", \"Welcome back, it's really you\""
      },
      texture: {
        en: "matte light background and cards in nearly the same tone separated only by soft inner and outer neumorphic shadows; one accent colour on the ring arc, the active box border, the italic heading line and the success glow; no gradients and no glass",
        ko: "바탕과 카드를 거의 같은 톤으로 두고 부드러운 안팎 뉴모픽 그림자로만 분리한 무광 라이트 화면, 링 호·활성 박스 테두리·이탤릭 제목 줄·성공 글로우에만 쓰는 강조색 하나, 그라데이션과 유리 효과는 없음"
      },
      choreo: {
        en: "0.0s digits enter one by one in 180 ms steps and the ring arc grows with each digit; at 2.6s a wrong code turns the ring and digits red, the card shakes for 320 ms and clears automatically after one second; at 4.4s a suggestion chip reading \"From Messages 739 204\" appears and fills all six digits at once; the ring completes, the shield turns into a check mark and a soft accent glow blooms; the last second holds the verified state",
        ko: "0.0초 숫자가 180ms 간격으로 하나씩 들어가고 그만큼 링 호가 자랍니다. 2.6초에 틀린 코드로 링과 숫자가 빨개지며 카드가 320ms 흔들리고 1초 뒤 자동으로 비워집니다. 4.4초에 \"From Messages 739 204\" 자동완성 칩이 나타나 여섯 자리를 한 번에 채우고, 링이 닫히며 방패가 체크로 바뀌고 은은한 강조색 글로우가 피어오릅니다. 마지막 1초는 인증 완료 화면을 유지합니다."
      }
    },

    /* ④ #13 — Softest 로그인 · 체크 글로우 -------------------------------- */
    {
      id: "softlogin",
      emoji: "🪪",
      label: "Softest 로그인 · 체크 글로우",
      nameEn: "softest login screen with fingerprint ring and step dots",
      thumb: "uidash/softlogin.svg",
      caption: "지문 링 진행 · 3점 스텝 · 라이트↔다크 · You're in",
      seed: { palette: "peach-sorbet", theme: "wipe", viewport: "mobile", motion: "standard", duration: "8", ratio: "9:16" },
      scene: {
        en: "the softest login screen: a fingerprint icon inside a circular progress ring, a segmented Sign in and Join switch, two floating-label fields, a three-dot step indicator, a round arrow submit button, and one accent colour on a soft warm grey neumorphic card",
        ko: "가장 부드러운 로그인 화면 — 원형 진행 링 안의 지문 아이콘, Sign in·Join 세그먼트 스위치, 플로팅 라벨 입력칸 두 개, 3점 단계 표시, 원형 화살표 제출 버튼, 따뜻한 회색 뉴모픽 카드 위의 강조색 하나"
      },
      layout: {
        en: "one centred neumorphic card: a small sun toggle at the top, the Sign in and Join segment, the fingerprint ring, a welcome title and subtitle, two floating-label fields with small leading icons, the three-dot step indicator and a round arrow button at the bottom",
        ko: "가운데 놓인 뉴모픽 카드 하나 — 맨 위 작은 해 토글, Sign in·Join 세그먼트, 지문 링, 환영 제목과 부제, 작은 아이콘이 붙은 플로팅 라벨 입력칸 두 개, 3점 단계 표시, 맨 아래 원형 화살표 버튼"
      },
      components: {
        en: "a small sun toggle at the top; the segmented control \"Sign in\" and \"Join\"; the fingerprint ring with a progress arc; the title \"Welcome back\" and subtitle \"Sign in to your space\"; two floating-label fields for email and password with small leading icons; a three-dot step indicator with the current dot as a short pill; a round arrow submit button; a browser suggestion chip with a mail address; in the dark state the same screen uses a deep charcoal background; and the success state shows a full ring, a check mark, the title \"You're in\" and the caption \"Signed in securely\"",
        ko: "맨 위 작은 해 토글, \"Sign in\"과 \"Join\" 세그먼트 컨트롤, 진행 호가 차오르는 지문 링, 제목 \"Welcome back\"과 부제 \"Sign in to your space\", 작은 앞 아이콘이 붙은 이메일·비밀번호 플로팅 라벨 입력칸 두 개, 현재 점이 짧은 알약으로 표시되는 3점 단계 표시, 원형 화살표 제출 버튼, 메일 주소가 담긴 브라우저 제안 칩, 다크 상태에서는 같은 화면을 짙은 차콜 바탕으로, 성공 상태에서는 꽉 찬 링과 체크, 제목 \"You're in\", 캡션 \"Signed in securely\""
      },
      typography: {
        en: "a rounded geometric sans, a 28 px title, 15 px field text, 12 px captions and a single bold arrow icon in the round submit button",
        ko: "둥근 지오메트릭 산세리프, 28px 제목, 15px 입력 글자, 12px 캡션, 원형 제출 버튼 안의 굵은 화살표 아이콘 하나"
      },
      labels: {
        en: "\"Sign in\", \"Join\", \"Welcome back\", \"Sign in to your space\", \"Email\", \"Password\", \"Full name\", \"You're in\", \"Signed in securely\", \"Create account\"",
        ko: "\"Sign in\", \"Join\", \"Welcome back\", \"Sign in to your space\", \"Email\", \"Password\", \"Full name\", \"You're in\", \"Signed in securely\", \"Create account\""
      },
      texture: {
        en: "warm grey matte canvas and a same-tone neumorphic card, one accent colour only on the ring arc, the active step pill, the arrow button and the small sun icon; the dark state is a deep blue-charcoal, not pure black",
        ko: "따뜻한 회색 무광 바탕과 같은 톤의 뉴모픽 카드, 링 호·활성 단계 알약·화살표 버튼·작은 해 아이콘에만 쓰는 강조색 하나, 다크 상태는 순검정이 아닌 짙은 블루 차콜"
      },
      choreo: {
        en: "0.0s the Sign in tab is active and the card rests; typing the email and password makes the fingerprint ring arc grow to almost full while the three-dot step fills; at 3.2s the round arrow button is pressed with a 90 ms ripple; at 4.6s an iris wipe turns the screen dark; the ring completes, the check mark appears and \"You're in\" glows softly; at 7.0s the screen wipes back to light",
        ko: "0.0초 Sign in 탭이 켜진 카드에서 시작해 이메일과 비밀번호를 입력하는 동안 지문 링 호가 거의 꽉 차고 3점 단계가 채워집니다. 3.2초에 원형 화살표 버튼을 누르며 90ms 리플이 퍼지고, 4.6초에 아이리스 와이프로 화면이 다크로 바뀝니다. 링이 닫히고 체크와 \"You're in\"이 은은하게 빛난 뒤 7.0초에 라이트로 되돌아옵니다."
      }
    },

    /* ⑤ #2 — 리퀴드 글래스 로그인 ---------------------------------------- */
    {
      id: "liquidglass",
      emoji: "🧊",
      label: "리퀴드 글래스 로그인",
      nameEn: "liquid glass login screen",
      thumb: "uidash/liquidglass.svg",
      caption: "점→유리 카드 확대 → 두 패널 분리 · You are in",
      seed: { palette: "electric-cyan", theme: "dark", viewport: "desktop", motion: "lively", duration: "8", ratio: "16:9" },
      scene: {
        en: "a liquid glass login screen floating over a soft dusk photograph of a living room: a single glass card starts as a small rounded dot, grows and splits into two side-by-side frosted panels, one greeting a returning user and one welcoming a new one, with pill-shaped glass fields and a deep glass Continue button",
        ko: "노을 진 거실 사진 위에 떠 있는 리퀴드 글래스 로그인 화면 — 작은 둥근 점에서 시작한 유리 카드가 뭉쳐 커지며 좌우 두 개의 프로스트 패널로 갈라지고, 왼쪽은 돌아온 사용자를, 오른쪽은 새 사용자를 맞이하며, 알약형 유리 입력칸과 짙은 유리 Continue 버튼을 둔 화면"
      },
      layout: {
        en: "a full-bleed dusk photo background with a centred two-panel glass composition; the left panel reads \"Pick up where you left off\" above the heading \"Welcome back\" and the right panel reads \"Join us\" above \"Start your journey\"; each panel holds two glass pill fields and one deep glass button; small legal fine print sits at the bottom",
        ko: "화면을 가득 채운 노을 사진 배경 위 가운데 놓인 두 패널 유리 구성 — 왼쪽 패널은 \"Pick up where you left off\" 아래 \"Welcome back\", 오른쪽 패널은 \"Join us\" 아래 \"Start your journey\"를 두고, 패널마다 유리 알약 입력칸 두 개와 짙은 유리 버튼 하나, 맨 아래 작은 법적 고지"
      },
      components: {
        en: "a frost glass card with a 28 px corner radius, a 1 px translucent white border, a soft inner top highlight and layered shadows; glass pill inputs with a small leading icon; a deep glass \"Continue\" button; a smaller \"Continue with Google\" button; small brand marks; and a success line \"You are in\" that replaces the heading",
        ko: "모서리 28px의 프로스트 유리 카드(1px 반투명 흰 테두리, 윗면 안쪽 하이라이트, 층진 그림자), 작은 앞 아이콘이 붙은 유리 알약 입력칸, 짙은 유리 \"Continue\" 버튼, 작은 \"Continue with Google\" 버튼, 작은 브랜드 표식, 제목을 대신해 나타나는 성공 문구 \"You are in\""
      },
      typography: {
        en: "a clean geometric sans with 30 px panel titles, 15 px field text, 13 px helper text and short uppercase kickers with wide tracking",
        ko: "깔끔한 지오메트릭 산세리프 — 30px 패널 제목, 15px 입력 글자, 13px 보조 문구, 자간을 넓힌 짧은 대문자 키커"
      },
      labels: {
        en: "\"Pick up where you left off\", \"Welcome back\", \"Join us\", \"Start your journey\", \"Continue\", \"Continue with Google\", \"You are in\"",
        ko: "\"Pick up where you left off\", \"Welcome back\", \"Join us\", \"Start your journey\", \"Continue\", \"Continue with Google\", \"You are in\""
      },
      texture: {
        en: "frosted glass over a blurred dusk photograph — translucent white borders, soft inner highlights, deep layered shadows and tinted highlights on the glass edges; no hard opaque fills except the deep glass button",
        ko: "흐려진 노을 사진 위 프로스트 유리 — 반투명 흰 테두리, 부드러운 안쪽 하이라이트, 깊은 층 그림자, 유리 가장자리의 색 있는 하이라이트. 짙은 유리 버튼 말고는 불투명한 면이 없음"
      },
      choreo: {
        en: "0.0s a small rounded square floats at the centre and merges into one glass card that scales up by 0.7s; between 1.1s and 1.8s the card splits into two side-by-side glass panels; at 2.9s the panel copy swaps to Join us with a soft cross-fade; at 4.3s a press on Continue blurs the fields and reveals \"You are in\"",
        ko: "0.0초 작은 둥근 사각형이 가운데에 떠 있다가 하나의 유리 카드로 뭉쳐 0.7초까지 커지고, 1.1초에서 1.8초 사이 좌우 두 유리 패널로 갈라집니다. 2.9초에 패널의 문구가 Join us로 부드럽게 교체되고, 4.3초에 Continue를 누르면 입력칸이 흐려지며 \"You are in\"이 나타납니다."
      }
    },

    /* ⑥ #8 — 액체 폼 스태거 로그인 --------------------------------------- */
    {
      id: "liquidform",
      emoji: "🌊",
      label: "액체 폼 스태거 로그인",
      nameEn: "split liquid login form with row-staggered wave swap",
      thumb: "uidash/liquidform.svg",
      caption: "좌우 패널이 행 단위 사인 물결로 맞바뀜 · sin(a + i * 0.13)",
      seed: { palette: "nordic-blue-luxury", theme: "light", viewport: "desktop", motion: "lively", duration: "8", ratio: "16:9" },
      scene: {
        en: "a split-screen liquid login form: a deep blue panel on the left with organic blob shapes, glassy spheres and the wordmark, and a clean white form panel on the right titled \"WELCOME BACK\" with \"Sign in to your account\", two fields and a Sign in button; the two panels trade places with a row-by-row wave",
        ko: "좌우로 갈라진 액체 로그인 폼 — 왼쪽은 유기적 블롭과 유리질 구체, 워드마크가 있는 짙은 파란 패널, 오른쪽은 \"WELCOME BACK\", \"Sign in to your account\", 입력칸 두 개와 Sign in 버튼이 있는 깨끗한 흰 폼 패널이며, 두 패널이 행 단위 물결로 자리를 바꾸는 화면"
      },
      layout: {
        en: "two equal columns: the left blue panel fills half the frame with soft organic blobs and one glossy sphere; the right white panel centres a short kicker, a title, an email field, a password field and a primary button",
        ko: "같은 너비의 두 열 — 왼쪽 파란 패널은 부드러운 유기적 블롭과 광택 있는 구체 하나로 화면 절반을 채우고, 오른쪽 흰 패널은 짧은 키커, 제목, 이메일 칸, 비밀번호 칸, 주 버튼을 가운데에 놓음"
      },
      components: {
        en: "the blue panel with glowing organic blobs and a glossy 3D sphere; the white form panel with the kicker \"WELCOME BACK\", the title \"Sign in to your account\", an email field, a password field and a \"Sign in\" button; an alternate state with \"Create account\", \"HELLO, FRIEND\" and \"Get started\"",
        ko: "은은하게 빛나는 유기적 블롭과 광택 있는 3D 구체가 있는 파란 패널, 키커 \"WELCOME BACK\", 제목 \"Sign in to your account\", 이메일 칸, 비밀번호 칸, \"Sign in\" 버튼이 있는 흰 폼 패널, 그리고 \"Create account\", \"HELLO, FRIEND\", \"Get started\"로 바뀌는 다른 상태"
      },
      typography: {
        en: "a bold grotesque with 12 px tracked uppercase kickers, a 44 px display wordmark and 15 px input text",
        ko: "굵은 그로테스크 — 12px 자간 넓은 대문자 키커, 44px 디스플레이 워드마크, 15px 입력 글자"
      },
      labels: {
        en: "\"WELCOME BACK\", \"Sign in to your account\", \"Email\", \"Password\", \"Sign in\", \"Create account\", \"HELLO, FRIEND\", \"Get started\"",
        ko: "\"WELCOME BACK\", \"Sign in to your account\", \"Email\", \"Password\", \"Sign in\", \"Create account\", \"HELLO, FRIEND\", \"Get started\""
      },
      texture: {
        en: "flat blue and white halves, soft organic blob edges with a 24 px blur, one glossy sphere with a specular highlight and no shadows on the fields; the seam between the panels is a wavering liquid boundary built row by row",
        ko: "평평한 파랑과 흰색 절반, 24px 블러로 부드러운 유기적 블롭 가장자리, 반사 하이라이트가 있는 광택 구체 하나, 입력칸에는 그림자 없음. 두 패널 사이의 이음선은 행 단위로 만든 흔들리는 액체 경계"
      },
      choreo: {
        en: "the swap is a row-by-row wave, not a straight slide: each horizontal row of the panel gets its own 0 to 1 offset from a sine wave with a random start phase, sine of a plus i times 0.13 normalized across the rows, and that offset drives a per-row transition delay of about 240 ms so the edge ripples from top to bottom; 0.0s the blue curve sweeps in; 2.2s the blue panel sweeps right and trades places with the white form; 4.4s a diagonal sweep returns to the Sign in state; each swap starts from a different phase yet stays calm",
        ko: "스왑은 곧은 슬라이드가 아니라 행 단위 물결입니다. 패널의 가로 행마다 사인 파동에서 0~1 진행 오프셋을 따로 뽑아 — 시작 위상 a는 무작위이고 행마다 i 곱하기 0.13 라디안씩 위상이 이동한 사인값을 행 전체 기준으로 0~1로 정규화 — 그 오프셋이 행마다 약 240ms의 전환 지연을 만들어 이음선이 위에서 아래로 물결칩니다. 0.0초 파란 곡선이 쓸고 들어오고, 2.2초 파란 패널이 오른쪽으로 쓸고 지나가며 흰 폼과 자리를 바꾸고, 4.4초 대각선 스윕으로 Sign in 상태로 돌아옵니다. 스왑마다 다른 위상에서 시작하지만 화면은 차분합니다."
      }
    },

    /* ⑦ #16 — goo 액체 알약 탭 바 ---------------------------------------- */
    {
      id: "gotabs",
      emoji: "🫧",
      label: "goo 액체 알약 탭 바",
      nameEn: "glassy navigation tab bar with a goo liquid indicator",
      thumb: "uidash/gotabs.svg",
      caption: "민트 언덕 인디케이터 · 스포트라이트 · 액체 목 · 프로스트 골드",
      seed: { palette: "tropical-aqua", theme: "dark", viewport: "tablet", motion: "lively", duration: "6", ratio: "16:9" },
      scene: {
        en: "a glassy navigation tab bar showing four states of a liquid mint indicator: a soft hill that slides under the active tab and drips a glowing underline, a spotlight beam from above, a round badge connected to the bar by a liquid neck, and a frosted gold variant; each icon sits above a tiny label and the pill stretches like liquid metal as it travels",
        ko: "유리질 내비게이션 탭 바의 액체 민트 인디케이터 네 가지 상태 — 활성 탭 아래를 미끄러지며 빛나는 밑줄을 흘리는 부드러운 언덕, 위에서 내려오는 스포트라이트 빛줄기, 액체 목으로 막대와 이어진 원형 배지, 프로스트 골드 변주. 아이콘마다 작은 라벨이 아래에 붙고, 알약은 이동할 때 액체 금속처럼 늘어나는 화면"
      },
      layout: {
        en: "a single centred floating tab bar with five icon tabs inside a dark rounded container; the four indicator states are shown one after another with a one-line caption under each",
        ko: "어두운 둥근 컨테이너 안에 아이콘 탭 다섯 개를 넣은 떠 있는 막대 하나를 가운데에 두고, 네 가지 인디케이터 상태를 하나씩 차례로 보여 주며 상태마다 한 줄 캡션을 붙인 구성"
      },
      components: {
        en: "five icon tabs for Home, Search, Add, Inbox and Profile; the mint liquid indicator with a glow; a round floating action badge joined by a liquid neck; the frosted gold variant; small 11 px tab labels and one-line state captions",
        ko: "Home, Search, Add, Inbox, Profile 아이콘 탭 다섯 개, 글로우가 있는 민트 액체 인디케이터, 액체 목으로 이어진 원형 플로팅 배지, 프로스트 골드 변주, 11px 작은 탭 라벨과 한 줄 상태 캡션"
      },
      typography: {
        en: "small 11 px tab labels, a 16 px semibold state caption and thick rounded line icons",
        ko: "11px 작은 탭 라벨, 16px 세미볼드 상태 캡션, 두툼하고 둥근 선 아이콘"
      },
      labels: {
        en: "\"Home\", \"Search\", \"Add\", \"Inbox\", \"Profile\", \"Liquid hill\", \"Spotlight\", \"Liquid neck\", \"Frosted gold\"",
        ko: "\"Home\", \"Search\", \"Add\", \"Inbox\", \"Profile\", \"Liquid hill\", \"Spotlight\", \"Liquid neck\", \"Frosted gold\""
      },
      texture: {
        en: "dark charcoal glass container with a 1 px light border, a glowing mint indicator on the active tab and soft frosted blur; the goo effect comes from an SVG blur and contrast filter on the moving indicator",
        ko: "1px 밝은 테두리를 두른 짙은 차콜 유리 컨테이너, 활성 탭에 글로우가 있는 민트 인디케이터, 부드러운 프로스트 블러로 만들고, goo 효과는 움직이는 인디케이터에 건 SVG 블러·대비 필터로 낸다"
      },
      choreo: {
        en: "the mint hill slides from tab to tab in 420 ms with a spring ease and a 60 ms stretch; its glow connects the underline to the new tab; the round badge detaches and merges with the bar through a liquid neck; a soft spotlight beam sweeps from above; the four states play in sequence every 1.5 s",
        ko: "민트 언덕이 스프링 이징으로 420ms에 탭 사이를 미끄러지며 60ms 늘어나고, 글로우가 밑줄을 새 탭과 이어 줍니다. 원형 배지는 막대에서 떨어졌다가 액체 목으로 다시 합쳐지고, 위에서 스포트라이트 빛줄기가 쓸고 지나갑니다. 네 상태가 1.5초 간격으로 차례로 재생됩니다."
      }
    },

    /* ⑧ #17 — 12종 차트 소프트 루프 ------------------------------------- */
    {
      id: "charts",
      emoji: "📊",
      label: "12종 차트 소프트 루프",
      nameEn: "twelve-chart soft neumorphic tile loop",
      thumb: "uidash/charts.svg",
      caption: "뉴모픽 타일 3×4 · 12차트 · 색 롤 오렌지→블루→그린",
      seed: { palette: "peach-sorbet", theme: "light", viewport: "desktop", motion: "standard", duration: "8", ratio: "16:9" },
      scene: {
        en: "twelve small neumorphic chart tiles in a 3 by 4 grid that pop in one after another: bars, line, rings, donut, heatmap, gauge, bubbles, candles, radar, bar race, stream and scatter, each drawn in one key accent colour and then re-rendered together as the accent rolls from warm orange to blue to green",
        ko: "3×4 격자로 하나씩 튀어 오르는 뉴모픽 차트 타일 열두 개 — 막대, 선, 링, 도넛, 히트맵, 게이지, 버블, 캔들, 레이더, 바 레이스, 스트림, 산점도가 강조색 하나로 그려지고, 강조색이 따뜻한 오렌지에서 블루, 그린으로 굴러가며 열두 차트가 함께 다시 그려지는 화면"
      },
      layout: {
        en: "a 3×4 grid of equal rounded tiles centred on a soft neutral canvas with one small title line above and a legend row of three dots below",
        ko: "부드러운 중립 바탕 위에 같은 크기 둥근 타일 열두 개를 3×4로 놓고, 위에 작은 제목 한 줄, 아래에 점 세 개짜리 범례 한 줄을 둔 배치"
      },
      components: {
        en: "twelve tiles, one per chart type, each with a tiny tile caption and a soft embossed surface; a top toggle reading \"12 charts\"; a legend with three accent dots showing the colour roll",
        ko: "차트 종류마다 하나씩 열두 타일 — 작은 캡션과 부드럽게 눌린 듯한 뉴모픽 면, 위쪽 토글 \"12 charts\", 색 롤을 보여 주는 강조색 점 세 개짜리 범례"
      },
      typography: {
        en: "13 px tile captions, a 28 px light title and tabular numerals for every axis value",
        ko: "13px 타일 캡션, 28px 가벼운 제목, 모든 축 값에 고정폭 숫자"
      },
      labels: {
        en: "\"12 charts\", \"Bars\", \"Line\", \"Rings\", \"Donut\", \"Heatmap\", \"Gauge\", \"Bubbles\", \"Candles\", \"Radar\", \"Bar race\", \"Stream\", \"Scatter\"",
        ko: "\"12 charts\", \"Bars\", \"Line\", \"Rings\", \"Donut\", \"Heatmap\", \"Gauge\", \"Bubbles\", \"Candles\", \"Radar\", \"Bar race\", \"Stream\", \"Scatter\""
      },
      texture: {
        en: "soft neumorphic tiles — matte canvas, same-tone extrusion shadows with light from the top left and shadow at the bottom right, 22 px rounded corners, no hard outlines, 3 px rounded chart strokes and one accent colour per roll",
        ko: "부드러운 뉴모픽 타일 — 무광 바탕, 왼쪽 위 빛과 오른쪽 아래 그림자로 눌린 듯한 같은 톤의 그림자, 모서리 22px, 단단한 외곽선 없음, 3px 둥근 차트 선, 롤마다 강조색 하나"
      },
      choreo: {
        en: "0.0s a small tile expands into the full 3×4 grid through staggered pops at 40 ms intervals; 1.4s the charts draw in warm orange; at 2.6s the accent variable rolls to blue and every chart re-animates its values; at 5.0s it rolls to green; each chart interpolates its values over 650 ms with ease-out; the grid folds away at the end",
        ko: "0.0초 작은 타일 하나가 40ms 간격의 스태거 팝으로 3×4 격자 전체로 퍼지고, 1.4초에 차트가 따뜻한 오렌지로 그려집니다. 2.6초에 강조색 변수가 블루로 굴러가며 모든 차트가 값을 다시 보간하고, 5.0초에는 그린으로 바뀝니다. 차트마다 650ms 이즈아웃으로 값을 보간하고 마지막에 격자가 접힙니다."
      }
    },

    /* ⑨ #1 — 항공 예약 대시보드 · 테마 프리셋 ----------------------------- */
    {
      id: "flight",
      emoji: "✈️",
      label: "항공 예약 대시보드 테마",
      nameEn: "flight booking dashboard with an appearance theme panel",
      thumb: "uidash/flight.svg",
      caption: "LHR→BOM 히어로 · 5색 팔레트 프리셋 · Primary/Secondary/Tint 역할",
      seed: { palette: "olive-luxe", theme: "light", viewport: "desktop", motion: "standard", duration: "8", ratio: "16:9" },
      scene: {
        en: "a flight-booking dashboard: a fixed top search bar with \"From London LHR\", \"Mumbai BOM\", \"18 DEC 2026\" and \"2 TRAVELLERS\" beside a gold \"SEARCH\" button, a left sidebar with a profile card and a white active pill on DASHBOARD, a deep green hero card titled \"NEXT FLIGHT\" with a dotted world map, a curved LHR to DAC route, \"18 DAYS TO GO\" and a four-step trip stepper, and a 2×2 KPI grid for wallet, miles, flights and CO₂",
        ko: "항공 예약 대시보드 — \"From London LHR\", \"Mumbai BOM\", \"18 DEC 2026\", \"2 TRAVELLERS\"와 골드 \"SEARCH\" 버튼을 둔 고정 상단 검색 바, 프로필 카드와 DASHBOARD 흰 활성 알약이 있는 왼쪽 사이드바, 점으로 그린 세계지도와 LHR에서 DAC까지의 곡선 경로, \"18 DAYS TO GO\", 4단계 여정 스테퍼가 있는 딥 그린 \"NEXT FLIGHT\" 히어로 카드, 지갑·마일·항공편·CO₂ 2×2 KPI 카드"
      },
      layout: {
        en: "a narrow left sidebar and a wide two-column main area with the fixed top search bar; the right side scrolls between the dashboard, results and settings screens, and the appearance tab of settings drives a live preview card",
        ko: "좁은 왼쪽 사이드바와 넓은 2열 본문, 늘 고정된 상단 검색 바. 오른쪽은 대시보드·결과·설정 화면을 오가고, 설정의 APPEARANCE 탭이 실시간 미리보기 카드를 바꿈"
      },
      components: {
        en: "the top search pill bar with a gold SEARCH button; the sidebar profile card and menu with a white active pill; the deep green hero card with a dotted world map, a curved route line, \"18 DAYS TO GO\", the airline name and a four-step stepper; a 2×2 KPI grid reading \"WALLET £2,481.72\", \"MILES 2026 32,169\", \"FLIGHTS 17\" and \"CO₂ THIS YEAR 7.6 t\" with live-ticking values; and an appearance panel with a Light, Dark and System segment, five palette presets named Brass & Pine, Harbour, Terracotta, Runway and Lagoon shown as overlapping two-colour swatches, three role colours labelled Primary, Secondary and Tint with their uses, Glow and Roundness sliders, and a live preview card labelled \"PREVIEW — Built from the live tokens\"",
        ko: "골드 SEARCH 버튼이 있는 상단 검색 알약 바, 흰 활성 알약이 있는 사이드바 프로필 카드와 메뉴, 점 세계지도·곡선 경로·\"18 DAYS TO GO\"·항공사 이름·4단계 스테퍼가 있는 딥 그린 히어로 카드, 값이 살아 움직이는 2×2 KPI 카드(\"WALLET £2,481.72\", \"MILES 2026 32,169\", \"FLIGHTS 17\", \"CO₂ THIS YEAR 7.6 t\"), 그리고 Light·Dark·System 세그먼트, 겹친 두 색 원 스와치로 보이는 다섯 팔레트 프리셋 Brass & Pine·Harbour·Terracotta·Runway·Lagoon, 용도가 적힌 Primary·Secondary·Tint 역할 색 세 개, Glow·Roundness 슬라이더, \"PREVIEW — Built from the live tokens\"가 붙은 실시간 미리보기 카드로 된 APPEARANCE 패널"
      },
      typography: {
        en: "a geometric display face for headings and big figures at 36 px, 15 px body text and 12 px tracked uppercase labels",
        ko: "제목과 큰 숫자에 쓰는 지오메트릭 디스플레이 서체 36px, 15px 본문, 12px 자간 넓은 대문자 라벨"
      },
      labels: {
        en: "\"From London LHR\", \"Mumbai BOM\", \"18 DEC 2026\", \"2 TRAVELLERS\", \"SEARCH\", \"DASHBOARD\", \"NEXT FLIGHT\", \"18 DAYS TO GO\", \"WALLET\", \"£2,481.72\", \"MILES 2026\", \"FLIGHTS 17\", \"CO₂ THIS YEAR\", \"APPEARANCE\", \"Palette\", \"Brass & Pine\", \"Harbour\", \"Terracotta\", \"Runway\", \"Lagoon\", \"Primary\", \"Secondary\", \"Tint\", \"PREVIEW — Built from the live tokens\"",
        ko: "\"From London LHR\", \"Mumbai BOM\", \"18 DEC 2026\", \"2 TRAVELLERS\", \"SEARCH\", \"DASHBOARD\", \"NEXT FLIGHT\", \"18 DAYS TO GO\", \"WALLET\", \"MILES 2026\", \"FLIGHTS 17\", \"CO₂ THIS YEAR\", \"APPEARANCE\", \"Brass & Pine\", \"Harbour\", \"Terracotta\", \"Runway\", \"Lagoon\", \"Primary\", \"Secondary\", \"Tint\""
      },
      texture: {
        en: "sage mist page background, warm white cards, deep green panels, gold kept for primary buttons and the active focus ring, soft 20 px roundness and gentle low shadows; the appearance panel re-tints the preview card directly",
        ko: "세이지 미스트 바탕, 따뜻한 흰 카드, 딥 그린 패널, 주 버튼과 활성 포커스 링에만 쓰는 골드, 모서리 20px의 부드러운 둥글기와 옅은 그림자. APPEARANCE 패널이 미리보기 카드의 색을 바로 바꿈"
      },
      choreo: {
        en: "the wallet, miles and CO₂ figures tick live every few frames; screens cross-fade with a soft slide; a gold pill slides between sidebar items; the appearance preset switch re-tints the preview card in 300 ms as the hovered card lifts 4 px",
        ko: "지갑·마일·CO₂ 숫자가 몇 프레임마다 살아 움직이고, 화면은 부드러운 슬라이드로 크로스페이드됩니다. 골드 알약이 사이드바 항목 사이를 미끄러지고, APPEARANCE 프리셋을 바꾸면 미리보기 카드가 300ms에 다시 물들며, 가리킨 카드는 4px 떠오릅니다."
      }
    },

    /* ⑩ #3·#6 — 유리 패널 대시보드 (Vinora · Pinea) ---------------------- */
    {
      id: "glassdash",
      emoji: "🍇",
      label: "유리 패널 대시보드 (Vinora · Pinea)",
      nameEn: "glass-panel atmospheric dashboard over an aerial photograph",
      thumb: "uidash/glassdash.svg",
      caption: "사진 위 유리 패널 · 도넛 3호박 · 골드 알약 지도 핀",
      seed: { palette: "olive-luxe", theme: "dark", viewport: "desktop", motion: "standard", duration: "8", ratio: "16:9" },
      scene: {
        en: "an atmospheric vineyard-OS dashboard laid over a full-bleed aerial photograph of deep green vineyard rows at dusk: a translucent floating left navigation with a wordmark and an active gold pill, a top search field, gold pill map pins such as \"Block 03 · Ripely\" and \"Winery · Cellar 68%\", and bottom glass cards with a three-lobe donut \"Varietal Mix\" centred on \"86 HECTARES\" and a \"Harvest Forecast\" bar chart",
        ko: "해 질 녘 짙은 초록 포도밭 항공사진을 가득 깐 위에 얹은 유리 패널 대시보드 — 워드마크와 골드 활성 알약이 있는 반투명 플로팅 왼쪽 내비, 상단 검색 필드, \"Block 03 · Ripely\"·\"Winery · Cellar 68%\" 같은 골드 알약 지도 핀, 가운데 \"86 HECTARES\"를 둔 세 호박 도넛 \"Varietal Mix\"와 \"Harvest Forecast\" 막대 차트가 있는 하단 유리 카드"
      },
      layout: {
        en: "a full-bleed aerial photograph with floating frosted panels: a slim translucent navigation on the left, glass cards anchored bottom-left and bottom-right, and gold pill map pins scattered over the crop rows",
        ko: "화면을 가득 채운 항공사진 위에 떠 있는 프로스트 패널 — 왼쪽의 얇은 반투명 내비게이션, 왼쪽 아래와 오른쪽 아래에 고정된 유리 카드, 재배 줄 위에 흩어진 골드 알약 지도 핀"
      },
      components: {
        en: "frosted translucent panels with a 22 px blur, a 1 px white border and an inner top highlight; gold pill pins with short status labels; a three-lobe concentric donut with the centre figure \"86 HECTARES\" and a legend reading \"Cabernet 48%\", \"Merlot 32%\" and \"Chardonnay 20%\"; a harvest forecast bar chart with the first three months tall; a top search field; and an active navigation pill",
        ko: "22px 블러와 1px 흰 테두리, 윗면 안쪽 하이라이트를 둔 프로스트 반투명 패널, 짧은 상태 라벨이 붙은 골드 알약 핀, 가운데 수치 \"86 HECTARES\"와 범례 \"Cabernet 48%\", \"Merlot 32%\", \"Chardonnay 20%\"를 둔 세 호박 동심원 도넛, 앞 세 달만 높은 수확 예측 막대 차트, 상단 검색 필드, 활성 내비게이션 알약"
      },
      typography: {
        en: "an elegant grotesk with a 34 px wordmark, 16 px labels and 12 px tracked uppercase map-pin labels in tabular numerals",
        ko: "우아한 그로테스크 — 34px 워드마크, 16px 라벨, 고정폭 숫자로 쓴 12px 자간 넓은 대문자 지도 핀 라벨"
      },
      labels: {
        en: "\"Overview\", \"Blocks\", \"Ripeness\", \"Harvest\", \"Messages\", \"Insights\", \"Search blocks, rows, varietals…\", \"Block 03 · Ripely\", \"Winery · Cellar 68%\", \"Varietal Mix\", \"86 HECTARES\", \"Harvest Forecast\"",
        ko: "\"Overview\", \"Blocks\", \"Ripeness\", \"Harvest\", \"Messages\", \"Insights\", \"Search blocks, rows, varietals…\", \"Block 03 · Ripely\", \"Winery · Cellar 68%\", \"Varietal Mix\", \"86 HECTARES\", \"Harvest Forecast\""
      },
      texture: {
        en: "a photographic aerial background softly darkened at the edges; glass panels with blur, a thin white hairline border and an inner top highlight; the accent colour only on the active tab and the map pills; a soft glow inside the donut",
        ko: "가장자리를 살짝 어둡게 누른 항공사진 배경, 블러와 가는 흰 테두리·안쪽 하이라이트가 있는 유리 패널, 활성 탭과 지도 알약에만 쓰는 강조색, 도넛 안쪽의 은은한 글로우"
      },
      choreo: {
        en: "a slow parallax drift on the aerial photo; glass panels ease in with a 40 ms stagger; the donut arcs sweep to their share over 700 ms; the harvest forecast bars grow bottom-up with a 60 ms stagger; gold map pins pulse gently once",
        ko: "항공사진이 아주 느리게 시차를 두고 흐르고, 유리 패널이 40ms 간격으로 떠오르며, 도넛 호가 700ms 동안 비율만큼 쓸고 차오릅니다. 수확 예측 막대는 60ms 간격으로 아래에서 위로 자라고, 골드 지도 핀이 한 번 은은하게 맥동합니다."
      }
    }
  ];

  const PRESET_BY_ID = {};
  PRESETS.forEach((p) => (PRESET_BY_ID[p.id] = p));

  /* ---------- 텍스트 조립 도우미 ---------- */
  function palOf(ctx) {
    return PAL_BY_ID[ctx.get("palette").id] || PALETTES[0];
  }
  function paletteLineEn(p) {
    const r = p.roles;
    return `Palette: ${p.name} six-step ramp — background ${r.bg}, surface ${r.surface}, ink ${r.ink}, accent ${r.accent}, tint ${r.tint}, deep ${r.deep}. Give the page 60 percent, surface and ink 30 percent, and let the accent cover no more than 10 percent; keep the tint for small chips and hairline borders and put the deep tone on hero panels or the sidebar.`;
  }
  function paletteLineKo(p) {
    const r = p.roles;
    return `팔레트: ${p.name} 6단 램프 — 배경 ${r.bg}, 서피스 ${r.surface}, 잉크 ${r.ink}, 강조 ${r.accent}, 틴트 ${r.tint}, 딥 ${r.deep}. 화면의 60퍼센트는 배경, 30퍼센트는 서피스와 잉크, 강조는 10퍼센트 이하로 쓰고, 틴트는 작은 칩과 가는 테두리에만, 딥은 히어로 패널이나 사이드바에 쓴다.`;
  }
  const dot = (s) => H.stripDot(String(s || "").trim()) + ".";

  /* ---------- 프롬프트 빌더 ---------- */
  const build = {
    /* ── 이미지(영문) ── */
    imageEn(ctx) {
      const p = ctx.preset;
      const ratio = ctx.get("ratio");
      const pal = palOf(ctx);
      const th = THEMES[ctx.get("theme").id] || THEMES.light;
      const vp = VIEWPORTS[ctx.get("viewport").id] || VIEWPORTS.desktop;
      const opening = `A premium product-interface screenshot key frame for a modern web app, ${ratio.en} — ${p.nameEn}. Straight-on flat UI capture at ${vp.shortEn}, crisp vector-sharp edges and a clear information hierarchy, not a photograph, not a 3D render, no device frame and no browser chrome.`;
      const lines = [
        `Scene: ${dot(ctx.scene("en"))}`,
        `Layout: ${dot(p.layout.en)}`,
        `Components: ${dot(p.components.en)}`,
        `Typography: ${dot(p.typography.en)}`,
        `Labels: ${dot(p.labels.en)}`,
        `Theme: ${dot(th.en)}`,
        paletteLineEn(pal),
        `Texture: ${dot(p.texture.en)}`
      ];
      const tail = [
        `Output: one still UI key frame, ${ratio.en}, high resolution, pixel-crisp vector edges with perfectly legible interface labels.`,
        AVOID.en
      ];
      if (ctx.brief) {
        return [opening, `Style: ${dot(STYLE.en)}`, ...lines, ...tail].join(" ");
      }
      return [opening, ...lines, ...tail].join("\n\n");
    },

    /* ── 이미지(국문) ── */
    imageKo(ctx) {
      const p = ctx.preset;
      const ratio = ctx.get("ratio");
      const pal = palOf(ctx);
      const th = THEMES[ctx.get("theme").id] || THEMES.light;
      const vp = VIEWPORTS[ctx.get("viewport").id] || VIEWPORTS.desktop;
      const opening = `실제 출시 수준의 제품 UI 화면 키 프레임 한 장, ${ratio.ko} — ${p.label}. ${vp.shortKo}에서 바로 찍은 듯한 평면 정면 캡처, 벡터처럼 선명한 모서리와 분명한 정보 위계, 사진도 3D 렌더도 아니고 기기 프레임과 브라우저 창 테두리도 없습니다.`;
      const lines = [
        `장면: ${dot(ctx.scene("ko"))}`,
        `배치: ${dot(p.layout.ko)}`,
        `컴포넌트: ${dot(p.components.ko)}`,
        `타이포: ${dot(p.typography.ko)}`,
        `화면 문구: ${dot(p.labels.ko)}`,
        `테마: ${dot(th.ko)}`,
        paletteLineKo(pal),
        `질감: ${dot(p.texture.ko)}`
      ];
      const tail = [
        `출력: 정지 UI 화면 키 프레임 한 장, ${ratio.ko}, 고해상도, 픽셀처럼 선명한 벡터 모서리와 완벽히 읽히는 화면 라벨.`,
        AVOID.ko
      ];
      if (ctx.brief) {
        return [opening, `화풍: ${dot(STYLE.ko)}`, ...lines, ...tail].join(" ");
      }
      return [opening, ...lines, ...tail].join("\n\n");
    },

    /* ── 영상 모션(영문) ── */
    motionEn(ctx) {
      const p = ctx.preset;
      const ratio = ctx.get("ratio");
      const pal = palOf(ctx);
      const th = THEMES[ctx.get("theme").id] || THEMES.light;
      const vp = VIEWPORTS[ctx.get("viewport").id] || VIEWPORTS.desktop;
      const mo = MOTIONS[ctx.get("motion").id] || MOTIONS.standard;
      const dur = Number(ctx.get("duration").id) || 8;
      const frames = dur * FPS;
      const opening = `Animate this product interface as a seamless ${dur}-second UI motion piece, ${ratio.en}, ${FPS} fps, ${frames} frames — the screen comes alive with the choreography below, built from transform and opacity so it can be rendered in code. Straight-on flat screen capture at ${vp.shortEn}.`;
      const choreo = `Choreography: ${dot(p.choreo.en)}`;
      const timing = `Timing and easing: ${H.stripDot(mo.en)}; cards enter with a 40 to 60 ms stagger, a hovered card lifts 4 to 5 px over 160 to 200 ms, and every state change also changes its wording so colour is never the only signal.`;
      const a11y = `Accessibility: under prefers-reduced-motion remove wipes, shakes, springs and count-ups and switch state instantly; keep every interactive control at least 44 px tall and text contrast at 4.5 to 1 or better.`;
      const loop = `Loop: the clip ends on a settled, fully readable interface and the last frame matches the first so it can loop without a visible cut.`;
      const out = `Output: a ${ratio.en} video of ${dur} seconds at ${FPS} fps, ${frames} frames, H.264 MP4 with no audio, plus the HTML, CSS and JavaScript or Remotion source that builds this exact screen.`;
      const lines = [
        `Scene: ${dot(ctx.scene("en"))}`,
        `Layout: ${dot(p.layout.en)}`,
        `Components: ${dot(p.components.en)}`,
        `Theme: ${dot(th.en)}`,
        paletteLineEn(pal),
        `Typography: ${dot(p.typography.en)}`,
        `Labels: ${dot(p.labels.en)}`,
        choreo,
        timing,
        a11y,
        loop,
        out,
        AVOID_M.en
      ];
      if (ctx.brief) {
        return [opening, `Style: ${dot(STYLE.en)}`, ...lines].join(" ");
      }
      return [opening, ...lines].join("\n\n");
    },

    /* ── 영상 모션(국문) ── */
    motionKo(ctx) {
      const p = ctx.preset;
      const ratio = ctx.get("ratio");
      const pal = palOf(ctx);
      const th = THEMES[ctx.get("theme").id] || THEMES.light;
      const vp = VIEWPORTS[ctx.get("viewport").id] || VIEWPORTS.desktop;
      const mo = MOTIONS[ctx.get("motion").id] || MOTIONS.standard;
      const dur = Number(ctx.get("duration").id) || 8;
      const frames = dur * FPS;
      const opening = `이 제품 인터페이스를 ${dur}초짜리 끊김 없는 UI 모션 영상으로 움직입니다, ${ratio.ko}, ${FPS}fps, ${frames}프레임 — 아래 안무대로 화면이 살아 움직이며, 코드로 렌더할 수 있게 모든 전환을 transform과 opacity로 만듭니다. ${vp.shortKo}에서 바로 찍은 평면 정면 화면입니다.`;
      const choreo = `안무: ${dot(p.choreo.ko)}`;
      const timing = `타이밍과 이징: ${H.stripDot(mo.ko)}; 카드는 40~60ms 간격으로 들어오고, 가리킨 카드는 160~200ms에 4~5px 떠오르며, 모든 상태 변화는 색뿐 아니라 문구도 함께 바꿔 색만으로 신호하지 않습니다.`;
      const a11y = `접근성: prefers-reduced-motion에서는 와이프·흔들림·스프링·카운트업을 끄고 즉시 상태를 바꿉니다. 누르는 컨트롤은 최소 44px 높이, 글자 대비는 4.5 대 1 이상을 지킵니다.`;
      const loop = `루프: 마지막은 자리 잡힌 읽기 좋은 화면으로 끝나고 첫 프레임과 같아서 컷 없이 반복됩니다.`;
      const out = `출력: ${dur}초 ${ratio.ko} 영상(초당 ${FPS}프레임, ${frames}프레임, 소리 없는 H.264 MP4)과 이 화면을 그대로 만드는 HTML·CSS·JavaScript 또는 Remotion 전체 소스.`;
      const lines = [
        `장면: ${dot(ctx.scene("ko"))}`,
        `배치: ${dot(p.layout.ko)}`,
        `컴포넌트: ${dot(p.components.ko)}`,
        `테마: ${dot(th.ko)}`,
        paletteLineKo(pal),
        `타이포: ${dot(p.typography.ko)}`,
        `화면 문구: ${dot(p.labels.ko)}`,
        choreo,
        timing,
        a11y,
        loop,
        out,
        AVOID_M.ko
      ];
      if (ctx.brief) {
        return [opening, `화풍: ${dot(STYLE.ko)}`, ...lines].join(" ");
      }
      return [opening, ...lines].join("\n\n");
    }
  };

  MPS.register({
    id: "uidash",
    order: 15,
    name: "UIDASH",
    engName: "UIDASH",
    tab: "UI·대시보드 모션",
    tabSub: "대시보드 · PIN·OTP · 액체 UI",
    accent: "#1579E6",
    accentSoft: "#EAF6FF",
    accentDeep: "#0D3E7C",
    ink: "#0F172A",
    tagline: "화면이 결정을 말하게",
    summary:
      "실제 출시 수준의 제품 인터페이스가 살아 움직이는 UI·대시보드 모션 스타일. 행동 우선 결정 대기열 대시보드(#9), 한국어 타이밍 판단 카드(#21), 뉴모피즘 OTP 진행 링(#4), 지문 링 로그인과 3점 스텝(#13), 리퀴드 글래스 로그인(#2), 행 단위 사인 물결로 패널이 바뀌는 액체 폼(#8), goo 액체 알약 탭 바(#16), 12종 차트 소프트 루프(#17), 테마 프리셋 대시보드(#1), 사진 위 유리 패널 대시보드(#3·#6) 열 가지 화면을 담았습니다. 화면 구성·테마(라이트·다크·아이리스 와이프)·화면 크기·모션 밀도·길이와 함께, 2026-12-26 검증한 22종 6단 램프 팔레트를 고르면 영문·국문 × 이미지·영상 네 가지 프롬프트에 배경·서피스·잉크·강조·틴트·딥 역할 HEX가 자동으로 들어갑니다.",
    facts: [
      { k: "화면", v: "10가지 UI 프리셋", d: "대시보드 5 · 인증 3 · 모션 2" },
      { k: "팔레트", v: "22종 6단 램프", d: "UI 16 · 자연 6 · 역할별 HEX" },
      { k: "모션", v: "transform · opacity", d: "표준 · 생동감 · 절제 · 6/8/12초" },
      { k: "화면 폭", v: "1440 · 800 · 390", d: "데스크톱 · 폴드·태블릿 · 모바일" }
    ],
    hero: {
      src: "uidash/hero.svg",
      alt: "Glacier Blue 6단 램프로 그린 대시보드 목업 — 큰 숫자 340, 델타 칩, 결정 대기열 카드와 원형 진행 링",
      pos: "center 50%"
    },
    dna: [
      {
        tag: "01 · 행동 우선", swatch: "#D4FC58", title: "대시보드는 보고서가 아니라 결정하는 곳",
        body: "큰 숫자 하나와 델타 칩으로 오늘의 상태를 말하고, 결정이 필요한 일은 화면 한쪽 'Needs you N' 대기열에 승인·거절 버튼과 ↵·Esc 키 힌트로 모읍니다(#9). 숫자에는 반드시 비교 기준을 붙입니다(\"↑ 20.4% vs last Wednesday\").",
        spec: "히어로 숫자 1개 · 비교 칩 1개 · 결정 대기열 + 키 힌트"
      },
      {
        tag: "02 · 판단 카드", swatch: "#FFE9B8", title: "점수·조건 점·경고 콜아웃 한 장에",
        body: "한국어 판단 대시보드는 크림 히어로 카드에 큰 판정(\"관망 · 현금 사수\")과 점수 28/100, 상태 칩 두 개, 2×2 지표 타일, ●●●○ 조건 도트, 경고 콜아웃을 담습니다(#21). 틴트 배경 위 글자는 검정이 아니라 같은 색조의 짙은 잉크를 씁니다.",
        spec: "판정 + XX/100 · 조건 도트 ●●●○ · 2×2 지표 · 경고 콜아웃"
      },
      {
        tag: "03 · PIN·OTP", swatch: "#9671F6", title: "주인공은 박스가 아니라 원형 진행 링",
        body: "자리별 박스 위의 원형 링 하나가 대기·입력 중·오류·성공을 모두 말합니다(#4). 오류엔 빨간 링과 320ms 흔들림 뒤 자동 초기화, 성공엔 체크와 글로우와 문구 변경(\"You're verified\"). 색만으로 상태를 알리지 않습니다.",
        spec: "6칸 박스 · 3×4 키패드 · 링 진행 · 흔들림 · 체크 글로우"
      },
      {
        tag: "04 · 로그인", swatch: "#FF7A59", title: "지문 링과 3점 스텝, 코랄 하나",
        body: "입력할수록 지문 링 호가 차오르고, 세그먼트(Sign in/Join), 3점 스텝, 원형 화살표 버튼이 한 카드에 모입니다(#13). 라이트↔다크는 아이리스 와이프로 바꾸며 다크는 순검정이 아닌 짙은 차콜입니다.",
        spec: "지문 링 · 플로팅 라벨 · 3점 스텝 · 아이리스 와이프"
      },
      {
        tag: "05 · 유리·액체", swatch: "#00C2FF", title: "유리는 경계선이 흔들리고 원형으로 피어난다",
        body: "리퀴드 글래스는 점에서 커져 두 패널로 갈라지고(#2), 액체 폼은 행마다 0~1 오프셋을 사인 파동(sin(a + i × 0.13))으로 나눠 물결치듯 스왑합니다(#8). 유리는 backdrop-blur + 1px 흰 테두리 + 안쪽 하이라이트가 전부입니다.",
        spec: "점→카드 확대 · 행 단위 사인 스태거 · 프로스트 패널"
      },
      {
        tag: "06 · goo 탭", swatch: "#34DCC7", title: "액체 알약 인디케이터 네 가지 변주",
        body: "활성 탭 아래 민트 언덕이 미끄러지고, 스포트라이트 빛줄기, 액체 목으로 이어진 원형 배지, 프로스트 골드 변주로 이어집니다(#16). 두 원을 합치는 것은 SVG blur+contrast(goo) 필터 하나면 됩니다.",
        spec: "goo 필터 · 스프링 이동 380~480ms · 스포트라이트"
      },
      {
        tag: "07 · 차트", swatch: "#FF7A59", title: "차트 12개가 강조색 하나를 함께 굴린다",
        body: "뉴모픽 타일 3×4에 막대·선·링·도넛·히트맵·게이지·버블·캔들·레이더·바 레이스·스트림·산점도를 하나씩 두고, 강조색 변수를 오렌지→블루→그린으로 굴리며 12차트가 값을 다시 보간합니다(#17). 진짜 값만 그립니다.",
        spec: "3×4 타일 · 12차트 · 색 롤 · 650ms 값 보간"
      },
      {
        tag: "08 · 팔레트", swatch: "#1579E6", title: "22종 6단 램프 — 강조는 10% 이하",
        body: "Glacier Blue부터 Pink Hibiscus까지 검증한 22종 램프를 배경·서피스·잉크·강조·틴트·딥 여섯 역할로 씁니다. 60-30-10 비율을 지키고 강조색 한 계열만 채도 높게 두며, 강조는 화면의 10%를 넘기지 않습니다.",
        spec: "UI 16종 · 자연 6종 · 역할별 HEX 자동 반영"
      }
    ],
    controls: [
      { key: "scene", type: "text", label: "장면 직접 입력", placeholder: "예: 주간 매출 대시보드, 큰 숫자 하나와 승인 대기열",
        hint: "비우면 위에서 고른 프리셋의 장면 문장을 씁니다" },
      { key: "palette", type: "swatch", label: "팔레트 · 6단 램프 (22종)", options: PAL_OPTIONS },
      { key: "theme", type: "chips", label: "테마", options: Object.entries(THEMES).map(([id, v]) => ({ id, label: v.label })) },
      { key: "viewport", type: "chips", label: "화면 크기", options: Object.entries(VIEWPORTS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "motion", type: "chips", label: "모션 밀도", options: Object.entries(MOTIONS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "duration", type: "chips", label: "영상 길이", options: Object.entries(DURATIONS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "ratio", type: "chips", label: "화면 비율", options: MPS.RATIOS }
    ],
    defaults: {
      palette: "glacier-blue",
      theme: "light",
      viewport: "desktop",
      motion: "standard",
      duration: "8",
      ratio: "16:9"
    },
    presets: PRESETS,
    samples: PRESETS.map((p) => ({
      file: p.thumb,
      title: p.label,
      caption: p.caption,
      preset: p.id,
      seed: Object.assign({}, p.seed)
    })),
    /* 직접 변경(custom.js 엔진용) — 문단 이름 */
    customSlots: {
      subject: { ko: ["장면"], en: ["Scene"] },
      elements: { ko: ["컴포넌트", "화면 요소"], en: ["Components", "UI elements"] },
      mood: { ko: ["팔레트", "색"], en: ["Palette", "Colour", "Color"] },
      text: { ko: ["화면 문구"], en: ["Labels"] },
      motionDrop: { ko: ["장면"], en: ["Scene"] }
    },
    textGuard: {
      en: "No date stamp, no time stamp, no signature, no watermark, no logo, and no @ username or social media handle anywhere in the frame; no text beyond the interface labels this prompt already names.",
      ko: "화면 안에 날짜·시간·서명·워터마크·로고·@ 계정명을 넣지 마세요. 이 프롬프트가 이미 적은 화면 라벨 밖의 다른 글자도 넣지 마세요."
    },
    build,
    /* 랜덤 영감 — 프리셋과 팔레트·테마·모션을 함께 섞습니다 */
    randomize(ctx) {
      const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
      const pick = (obj) => Object.keys(obj)[Math.floor(Math.random() * Object.keys(obj).length)];
      const ratios = ["16:9", "16:9", "4:5", "9:16", "1:1"];
      return {
        preset: p.id,
        seed: Object.assign({}, p.seed, {
          palette: pick(PAL_BY_ID),
          theme: pick(THEMES),
          viewport: pick(VIEWPORTS),
          motion: pick(MOTIONS),
          duration: pick(DURATIONS),
          ratio: ratios[Math.floor(Math.random() * ratios.length)]
        })
      };
    }
  });
})();
