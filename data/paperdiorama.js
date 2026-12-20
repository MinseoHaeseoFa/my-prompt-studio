/* ============================================================
   PicturePrompt Studio · data/paperdiorama.js
   ⑫ PAPERDIORAMA — 레이어드 페이퍼 디오라마 (겹겹이 살아 움직이는 종이 세상)
   오려 낸 색지와 인쇄 카드를 6~12겹으로 쌓아 흰 벽 위에 액자 없이
   붙인 입체 종이 풍경. 바다 절벽·숲 계곡·호수·설산·마을·정원·한옥·
   도심·야경·카페·서재·기차역까지 장소를 넓게 고르고, 계절·시간·
   날씨·움직임·카메라를 얹으면 환경 루프 영상 프롬프트가 나옵니다.
   글자·간판·로고·워터마크는 넣지 않습니다.
   ============================================================ */

(function () {
  const H = MPS.helpers;

  /* ---------- 스타일 문장 ---------- */
  const STYLE = {
    en: "a layered paper-cut diorama — a small three-dimensional scene built from cut coloured card and printed paper, stacked in six to twelve separate sheets with visible torn white edges, 2 to 5 mm gaps of foam tape and soft grey shadows between the layers, richly saturated storybook illustration printed on matte cardstock, mounted frameless against a plain white wall",
    ko: "겹겹이 쌓아 만든 종이 디오라마 — 오려 낸 색지와 인쇄한 카드 6~12겹을 2~5mm 폼 테이프로 띄워 쌓고, 찢은 흰 종이 단면과 겹 사이의 부드러운 회색 그림자가 살아 있으며, 무광 카드지에 선명한 스토리북 일러스트가 인쇄되어 액자 없이 깨끗한 흰 벽에 바로 붙은 입체 풍경"
  };

  /* ---------- 장소 (환경 · 배경) ---------- */
  const PLACES = {
    sea: {
      label: "바다 절벽",
      en: "a sea coast: a layered rocky cliff crowned with pine trees on one side, turquoise water rolling in stacked tiers of white-capped waves, a few jagged sea stacks and a low island on the horizon",
      ko: "바다 절벽 — 소나무가 얹힌 겹겹의 바위 절벽이 한쪽에 솟고, 청록색 바다가 흰 물보라를 인 겹겹의 물결로 밀려오며, 수평선에는 뾰족한 바위섬과 낮은 섬이 놓입니다"
    },
    lake: {
      label: "호수 오두막",
      en: "a lakeside: a small timber cabin with a stone chimney on the shore, a short wooden jetty with a rowing boat, reeds at the water's edge and layered hills across the still lake",
      ko: "호숫가 — 돌 굴뚝이 달린 작은 목조 오두막이 물가에 서고, 짧은 나무 부두에는 조각배가 묶여 있으며, 물가에 갈대가 자라고 잔잔한 호수 너머로 겹겹의 산이 이어집니다"
    },
    forest: {
      label: "숲 계곡",
      en: "a forest valley: tall trees in several depths, a stream stepping down over rock shelves in white paper ribbons, a low wooden footbridge, ferns and mushrooms along the mossy banks",
      ko: "숲 계곡 — 여러 깊이의 키 큰 나무들이 겹겹이 서고, 시냇물이 바위 턱을 따라 흰 종이 띠처럼 단계적으로 흘러내리며, 낮은 나무다리와 이끼 낀 물가의 고사리와 버섯이 놓입니다"
    },
    snow: {
      label: "설산 산장",
      en: "an alpine valley: a range of layered snow peaks behind a stand of frosted pines, a timber chalet with a steep roof covered in snow and a frozen stream crossing the valley floor",
      ko: "설산 계곡 — 겹겹의 눈 덮인 봉우리 앞에 눈 옷을 입은 소나무 숲이 서고, 눈이 소복한 지붕의 목조 산장과 얼어붙은 개울이 계곡을 가로지릅니다"
    },
    village: {
      label: "시골 마을",
      en: "a countryside village: small cottages with tiled and thatched roofs along a winding lane, low stone walls, a little bridge over a stream, a water wheel, and a few farm animals such as chickens, ducks and a cow by the water",
      ko: "시골 마을 — 구불구불한 길을 따라 기와와 초가 지붕의 작은 집들이 늘어서고, 낮은 돌담과 시냇물을 건너는 작은 다리, 물레방아, 물가의 닭과 오리, 소 같은 농장 동물 몇 마리가 어울립니다"
    },
    garden: {
      label: "정원",
      en: "a garden: flowerbeds in stacked bands of colour, a small wooden arbour covered in climbing flowers, a stone path, a birdbath, a garden bench and clipped hedges framing the scene",
      ko: "정원 — 색 띠를 이루며 겹친 꽃밭, 덩굴꽃이 오른 작은 나무 아치, 돌길, 작은 새 목욕 그릇, 정원 벤치와 다듬어진 생울타리가 장면을 감쌉니다"
    },
    hanok: {
      label: "한옥 마당",
      en: "a Korean hanok courtyard: a sweeping tiled roof with upturned eaves over a timber hall, a carved wooden gate in a stone-and-tile wall, a paved courtyard, one large tree and a row of onggi jars on a stone terrace",
      ko: "한옥 마당 — 처마가 부드럽게 들린 넓은 기와지붕 아래 목조 전각이 서고, 돌과 기와를 얹은 담장에 나무 대문이 있으며, 마당에는 큰 나무 한 그루와 장독대가 놓입니다"
    },
    city: {
      label: "도심 거리",
      en: "a city street: a row of narrow shop fronts with striped awnings and blank signboards bare of any letters, a tram or a double-decker bus on the road, iron street lamps, street trees and a striped crossing in the foreground",
      ko: "도심 거리 — 줄무늬 차양과 글자 없는 빈 간판을 단 좁은 상점들이 늘어서고, 도로 위로 트램이나 2층 버스가 달리고, 철제 가로등과 가로수, 앞쪽에는 줄무늬 횡단보도가 놓입니다"
    },
    nightcity: {
      label: "도심 야경",
      en: "a night city: a skyline of layered towers with hundreds of tiny lit windows, a river crossed by an arched bridge, a waterfront promenade with lamps, and reflections broken into paper strips across the water",
      ko: "도심 야경 — 작은 불 켜진 창문이 수백 개 박힌 겹겹의 빌딩 숲이 솟고, 아치 다리가 강을 가로지르며, 가로등이 선 수변이 있고, 물 위로 반짝이는 불빛이 종이 띠로 나뉘어 비칩니다"
    },
    cafe: {
      label: "카페 실내",
      indoor: true,
      en: "a cosy café interior framed like a window opening: a wooden table with a cup and a plate of pastries beside a big mullioned window, a shelf of glass jars and a coffee pot, hanging plants, and the street or garden seen softly through the glass",
      ko: "카페 실내 — 창문처럼 뚫린 구도로, 큰 격자 창가의 나무 테이블 위에 컵과 접시에 담긴 페이스트리, 유리병과 커피 포트가 놓인 선반, 매달린 화분, 그리고 창밖으로 부드럽게 보이는 거리나 정원"
    },
    study: {
      label: "서재",
      indoor: true,
      en: "a warm study framed like a slice of a room: tall shelves packed with unlettered book spines, a worn armchair, a desk with a reading lamp and an open book, a round window looking out onto the chosen weather, and a sleeping cat on the rug",
      ko: "서재 — 방 한 조각처럼 잘린 구도로, 글자 없는 책등이 빼곡한 높은 책장, 낡은 안락의자, 독서등과 펼친 책이 놓인 책상, 바깥 날씨를 비추는 둥근 창, 양탄자 위에서 자는 고양이"
    },
    station: {
      label: "기차역",
      en: "a vintage railway station: a small platform with a canopy on iron posts, a steam locomotive with brass fittings and puffs of white paper steam, rails curving away through the chosen landscape, a signal post and a luggage cart",
      ko: "옛 기차역 — 철기둥 위에 지붕을 얹은 작은 승강장, 놋쇠 장식과 흰 종이 증기를 내뿜는 증기기관차, 고른 풍경 속으로 굽어 뻗은 선로, 신호등과 짐수레가 놓입니다"
    }
  };

  /* ---------- 계절 ---------- */
  const SEASONS = {
    spring: {
      label: "봄 · 꽃 피는",
      hex: "#F0B6C6",
      en: "spring foliage — fresh yellow-green leaves, blossoming trees in soft pink and white, and flower clusters scattered through the scene",
      ko: "봄 수목 — 연둣빛 새잎, 분홍과 흰색으로 핀 꽃나무, 장면 곳곳에 흩어진 꽃송이",
      airEn: "A few pale petals drift and turn slowly across the open air.",
      airKo: "옅은 꽃잎 몇 장이 허공을 천천히 흩날리며 돕니다.",
      floatEn: "pale petals and dandelion fluff",
      floatKo: "옅은 꽃잎과 민들레 홀씨"
    },
    summer: {
      label: "여름 · 짙은 초록",
      hex: "#3E9B5F",
      en: "deep summer foliage — full leafy canopies, tall meadow grasses and garden flowers in bright bloom, with strong green shadows",
      ko: "짙은 여름 초록 — 잎이 무성한 수관, 키 큰 풀과 밝게 핀 정원 꽃, 짙은 초록 그림자",
      airEn: "A couple of small white seeds and pollen motes drift through the warm air.",
      airKo: "작은 흰씨와 꽃가루 몇 점이 따뜻한 공기를 떠다닙니다.",
      floatEn: "grass seeds and dandelion fluff",
      floatKo: "풀씨와 민들레 홀씨"
    },
    autumn: {
      label: "가을 · 단풍",
      hex: "#D4582E",
      en: "autumn foliage — crimson, rust and amber canopies of maple, ginkgo and zelkova, with fallen leaves carpeting the ground in warm layers",
      ko: "가을 단풍 — 진홍과 녹슨빛, 호박색의 단풍나무·은행나무·느티나무 수관, 따뜻한 색으로 바닥을 덮은 낙엽",
      airEn: "A few red and amber leaves tumble down and rock sideways through the air.",
      airKo: "붉고 호박색인 잎 몇 장이 공중을 천천히 회전하며 떨어집니다.",
      floatEn: "red and amber leaves",
      floatKo: "붉고 호박색인 낙엽"
    },
    winter: {
      label: "겨울 · 눈",
      hex: "#CFE0EA",
      en: "winter — bare dark branches dusted with white, evergreens carrying snow on every tier, snow-capped roofs and pale frosted ground",
      ko: "겨울 — 흰 눈이 얹힌 앙상한 검은 가지, 겹마다 눈을 이고 있는 소나무, 눈 덮인 지붕과 옅은 서리 낀 바닥",
      airEn: "Fine snow dust sifts slowly through the cold air.",
      airKo: "고운 눈가루가 차가운 공기 속을 천천히 내려앉습니다.",
      floatEn: "powdered snow dust",
      floatKo: "고운 눈가루"
    }
  };

  /* ---------- 시간대 · 빛 ---------- */
  const TIMES = {
    dawn: {
      label: "새벽 여명",
      hex: "#F2B8A2",
      en: "first dawn light — pale peach and lavender spreading over a hushed scene, soft long shadows and a low pink sun just touching the horizon",
      ko: "새벽 여명 — 고요한 장면 위로 옅은 복숭아빛과 라벤더빛이 번지고, 길게 누운 부드러운 그림자와 수평선에 막 닿은 낮은 분홍 해가 놓입니다"
    },
    morning: {
      label: "아침",
      hex: "#F7D98B",
      en: "clear morning light — cool fresh sunlight from one side, crisp pale shadows and bright clean colours",
      ko: "맑은 아침 빛 — 한쪽에서 드는 서늘하고 싱그러운 햇살, 또렷하고 옅은 그림자, 밝고 깨끗한 색"
    },
    day: {
      label: "한낮",
      hex: "#8FC9E8",
      en: "bright midday light — even, clear daylight with short shadows and fully saturated colours",
      ko: "환한 한낮 빛 — 고르고 맑은 낮빛, 짧은 그림자, 충만한 색"
    },
    golden: {
      label: "오후 햇살",
      hex: "#F2A93B",
      en: "warm golden-hour light — low amber sunlight from the side, long honey-coloured shadows and a soft glow on every paper edge",
      ko: "골든아워 — 옆에서 비스듬히 드는 낮은 호박색 햇살, 길게 누운 꿀빛 그림자, 종이 가장자리마다 번지는 부드러운 빛"
    },
    sunset: {
      label: "노을",
      hex: "#E2663F",
      en: "sunset light — a deep rose and amber sky with a low glowing red-orange sun, backlit paper edges rimmed with light and long purplish shadows",
      ko: "노을 빛 — 짙은 장미빛과 호박색 하늘, 낮게 타오르는 주황 해, 빛을 받아 테두리가 밝아진 종이 가장자리와 길게 누운 보랏빛 그림자"
    },
    night: {
      label: "밤",
      hex: "#2E3A5C",
      en: "night light — a deep indigo atmosphere lit by a pale moon and warm golden windows, lamps and firelight, with cool blue shadows",
      ko: "밤 빛 — 짙은 남색 공기 속에 옅은 달빛과 따뜻한 노란 창문·등불·모닥불이 번지고, 서늘한 푸른 그림자"
    }
  };

  /* ---------- 날씨 ---------- */
  const WEATHERS = {
    clear: {
      label: "맑음",
      en: "clear sky, clean transparent air, no precipitation",
      ko: "맑은 하늘, 투명한 공기, 내리는 것 없음"
    },
    rain: {
      label: "비",
      en: "rain — thin silver threads of rain fall steadily across the scene, puddles show small ring ripples, and every surface gleams wet",
      ko: "비 — 가느다란 은빛 실 같은 빗줄기가 꾸준히 내리고, 웅덩이에 작은 동심원이 번지며, 겉면마다 젖어 반짝입니다"
    },
    snow: {
      label: "눈",
      en: "snowfall — soft flakes drift slowly down and settle on roofs, branches and edges, and the air looks thick and quiet",
      ko: "눈 — 부드러운 눈송이가 천천히 내려앉아 지붕과 가지, 가장자리에 쌓이고 공기는 도톰하고 조용합니다"
    },
    mist: {
      label: "안개",
      en: "mist — thin layers of pale fog drift between the paper layers and soften the far distance while the foreground stays crisp",
      ko: "안개 — 옅은 물안개 겹이 종이 층 사이를 천천히 흐르며 먼 풍경을 부드럽게 가리고, 앞쪽은 선명합니다"
    },
    afterrain: {
      label: "비 갠 뒤",
      en: "after a shower — the sky has cleared, every surface is wet and glittering, puddles hold tiny ripples and drops slide slowly off leaves",
      ko: "비 갠 뒤 — 하늘이 갠 뒤 겉면마다 젖어 반짝이고, 웅덩이에 잔물결이 남아 있으며, 잎끝의 물방울이 천천히 떨어집니다"
    },
    windy: {
      label: "바람",
      en: "brisk wind — branches, curtains and laundry billow and sway, and loose bits of the season spin across the front of the scene",
      ko: "바람 — 나뭇가지와 커튼, 빨랫감이 나부끼며 흔들리고, 그 계절의 마른 조각들이 앞쪽을 가로질러 회오리칩니다"
    }
  };

  /* ---------- 영상 움직임 ---------- */
  const MOTIONS = {
    living: {
      label: "생동 루프",
      note: "물·연기·구름·새 고루",
      en: "a balanced living loop in which every part of the scene keeps moving in small seamless cycles — water slides, smoke and steam curl, clouds drift, leaves sway and birds glide",
      ko: "균형 잡힌 생동 루프 — 물이 흐르고 연기와 김이 피어오르며 구름이 흐르고 잎이 흔들리고 새가 활공하는 작은 순환이 끊임없이 이어집니다"
    },
    water: {
      label: "물결 중심",
      note: "파도·폭포·잔물결",
      en: "a water-led loop — every water surface is the main mover: waves roll in and draw back in stacked paper tiers, falls and streams run without pause, ripples spread in rings and reflections wobble",
      ko: "물결 중심 루프 — 파도가 겹겹의 종이 층으로 밀려왔다 빠지고, 폭포와 시내가 쉼 없이 흐르며, 물결이 동심원으로 번지고 수면의 반사가 일렁입니다"
    },
    wind: {
      label: "바람 중심",
      note: "나부끼고 흩날림",
      en: "a wind-led loop — gusts sweep through in slow waves, branches, grasses and curtains bend together",
      ko: "바람 중심 루프 — 돌풍이 느린 파도처럼 지나가고, 가지와 풀, 커튼이 함께 기울며"
    },
    bustle: {
      label: "분주한 하루",
      note: "기차·배·동물·불빛",
      en: "a busy little day — wherever the scene has them, vehicles, boats, carts or trains roll along their paths once per loop, animals hop and wander, lamps and windows blink on and off, and every moving thing trails a little paper-dust or steam",
      ko: "분주한 하루 — 장면에 있는 기차·배·수레·차량이 한 바퀴에 한 번씩 길을 따라 지나가고, 동물들이 뛰어다니며, 등불과 창문이 깜빡 켜지고, 움직이는 것마다 종이 먼지나 증기 자국이 따라붙습니다"
    },
    quiet: {
      label: "고요한 잔상",
      note: "작은 것만 살짝",
      en: "a nearly still loop — apart from whatever the weather brings, only the smallest things move: a thin curl of smoke or steam, one slow ripple, a single leaf turning and a bird crossing far off",
      ko: "거의 멈춘 듯한 루프 — 날씨가 데려오는 것 말고는 가장 작은 것들만 움직입니다. 가는 연기 한 줄기, 느린 물결 하나, 나뭇잎 한 장이 뒤집히고, 먼 하늘을 새 한 마리가 지나갑니다"
    }
  };

  /* ---------- 카메라 무브 ---------- */
  const CAMERAS = {
    locked: {
      label: "고정",
      en: "the camera is locked off on a tripod — no pan, no tilt, no zoom and no push-in; the frame stays perfectly still while the scene moves",
      ko: "삼각대에 고정된 카메라 — 팬도 틸트도 줌도 없이 프레임은 꼼짝 않고, 장면만 움직입니다"
    },
    push: {
      label: "느린 푸시인",
      en: "a very slow push-in — the camera glides straight toward the heart of the diorama over the whole clip, about 8 percent closer by the last frame, with nearer paper layers growing faster than far ones",
      ko: "아주 느린 푸시인 — 카메라가 클립 내내 디오라마 중심을 향해 곧게 다가가고, 마지막 프레임에서 약 8퍼센트 가까워지며, 가까운 종이 겹이 먼 겹보다 빠르게 커집니다"
    },
    pull: {
      label: "느린 풀아웃",
      en: "a very slow pull-back — the camera eases backwards from a close detail to reveal the whole diorama and the clean white wall around it, about 10 percent further by the end",
      ko: "아주 느린 풀아웃 — 클로즈업 디테일에서 시작해 카메라가 천천히 물러나 디오라마 전체와 그 둘레의 깨끗한 흰 벽을 드러내고, 끝에는 약 10퍼센트 멀어집니다"
    },
    pan: {
      label: "좌우 패럴랙스",
      en: "a slow sideways truck — the camera slides horizontally across the diorama while the paper layers pass at different speeds, the closest layer moving most and the farthest sky barely moving, giving clear parallax depth",
      ko: "느린 좌우 트럭 — 카메라가 디오라마를 가로질러 옆으로 미끄러지고, 종이 겹마다 다른 속도로 지나갑니다. 가장 앞 겹이 가장 많이 움직이고 가장 먼 하늘은 거의 움직이지 않아 또렷한 시차 깊이를 만듭니다"
    },
    orbit: {
      label: "원호 궤도",
      en: "a gentle arc orbit — the camera sweeps a few degrees to one side around the diorama, revealing the thickness of the paper stack and the gaps between the layers, with the near edge turning slightly faster",
      ko: "부드러운 원호 궤도 — 카메라가 디오라마 주위를 한쪽으로 몇 도쯤 돌며 종이 겹이 쌓인 두께와 겹 사이 틈을 드러내고, 가까운 모서리가 조금 더 빠르게 돕니다"
    },
    rise: {
      label: "상승 틸트업",
      en: "a slow rising crane move — the camera starts low at the front layers and lifts smoothly upward to settle on the sky, revealing the stacked layers one after another",
      ko: "느린 상승 크레인 무브 — 카메라가 앞쪽 겹의 낮은 위치에서 시작해 하늘에 닿을 때까지 부드럽게 올라가며, 쌓인 겹을 하나씩 차례로 드러냅니다"
    }
  };

  /* ---------- 프리셋 (상황 카드) ---------- */
  const PRESETS = [
    {
      id: "cliff-sunset",
      emoji: "🧡",
      label: "노을 절벽 바다",
      thumb: "paperdiorama/cliff-sunset.jpg",
      thumbPos: "center 50%",
      caption: "파도는 겹겹이, 노을은 한 겹 더 깊게.",
      scene: {
        en: "a wide, straight-on view of the whole diorama, the main feature slightly left of centre with open space on the right and a generous margin of white wall around it",
        ko: "디오라마 전체를 정면에서 넓게 본 구도로, 주된 볼거리가 살짝 왼쪽에 놓이고 오른쪽에 열린 공간과 넉넉한 흰 벽 여백이 있습니다"
      },
      seed: { place: "sea", season: "summer", time: "sunset", weather: "clear", motion: "water", camera: "push", ratio: "9:16" }
    },
    {
      id: "maple-creek",
      emoji: "🍁",
      label: "단풍 숲 계곡",
      thumb: "paperdiorama/maple-creek.jpg",
      thumbPos: "center 50%",
      caption: "빨간 잎 사이로 종이 물결이 흐른다.",
      scene: {
        en: "a gentle view looking slightly down into the scene, a leading line winding from the front edge toward the centre",
        ko: "장면을 살짝 내려다보는 구도로, 앞쪽 모서리에서 중심을 향해 굽어 들어가는 유도선이 있습니다"
      },
      seed: { place: "forest", season: "autumn", time: "golden", weather: "clear", motion: "water", camera: "pan", ratio: "9:16" }
    },
    {
      id: "lakeside-cabin",
      emoji: "🏕️",
      label: "호숫가 오두막",
      thumb: "paperdiorama/lakeside-cabin.jpg",
      thumbPos: "center 50%",
      caption: "굴뚝 연기가 하늘을 한 겹 더한다.",
      scene: {
        en: "a calm horizontal view across the middle of the diorama, a quiet horizon line sitting in the upper third",
        ko: "디오라마 중간을 가로지르는 잔잔한 수평 구도로, 조용한 수평선이 위쪽 3분의 1에 놓입니다"
      },
      seed: { place: "lake", season: "summer", time: "sunset", weather: "clear", motion: "living", camera: "push", ratio: "9:16" }
    },
    {
      id: "alpine-snow",
      emoji: "🏔️",
      label: "설산 산장",
      thumb: "paperdiorama/alpine-snow.jpg",
      thumbPos: "center 50%",
      caption: "눈은 종이 위에 가장 조용히 내린다.",
      scene: {
        en: "a low view looking slightly upward so the tallest layers rise against the white wall",
        ko: "가장 높은 겹들이 흰 벽을 배경으로 솟아오르는, 살짝 올려다보는 낮은 구도입니다"
      },
      seed: { place: "snow", season: "winter", time: "morning", weather: "snow", motion: "quiet", camera: "pull", ratio: "9:16" }
    },
    {
      id: "tropical-village",
      emoji: "🌴",
      label: "물오른 시골 마을",
      thumb: "paperdiorama/tropical-village.jpg",
      thumbPos: "center 50%",
      caption: "비 갠 마을, 물이 먼저 길을 연다.",
      scene: {
        en: "a lively diagonal view with the action stepping from the lower left toward the middle right",
        ko: "움직임이 왼쪽 아래에서 오른쪽 중간으로 이어지는, 활기찬 대각선 구도입니다"
      },
      seed: { place: "village", season: "summer", time: "day", weather: "afterrain", motion: "bustle", camera: "push", ratio: "9:16" }
    },
    {
      id: "hanok-court",
      emoji: "🏮",
      label: "단풍 든 한옥 마당",
      thumb: "paperdiorama/hanok-court.jpg",
      thumbPos: "center 50%",
      caption: "기와 위로 가을이 한 줄로 내려앉는다.",
      scene: {
        en: "a centred, symmetrical view with the main structure standing in the middle of the frame",
        ko: "주된 건물이 화면 가운데에 서는, 중심을 맞춘 좌우대칭 구도입니다"
      },
      seed: { place: "hanok", season: "autumn", time: "golden", weather: "clear", motion: "wind", camera: "pan", ratio: "9:16" }
    },
    {
      id: "night-city",
      emoji: "🌃",
      label: "불 켜진 도심 야경",
      thumb: "paperdiorama/night-city.jpg",
      thumbPos: "center 50%",
      caption: "종이로 오린 창문마다 작은 불이 산다.",
      scene: {
        en: "a wide skyline view, the tallest layers stacked in the upper half and calm open space below",
        ko: "가장 높은 겹들이 위쪽 절반에 쌓이고 아래로 조용한 여백이 열린, 넓은 스카이라인 구도입니다"
      },
      seed: { place: "nightcity", season: "summer", time: "night", weather: "clear", motion: "bustle", camera: "rise", ratio: "9:16" }
    },
    {
      id: "cafe-rain",
      emoji: "☕",
      label: "비 오는 카페 창가",
      thumb: "paperdiorama/cafe-rain.jpg",
      thumbPos: "center 50%",
      caption: "창밖은 비, 창안은 따뜻한 종이.",
      scene: {
        en: "an intimate close view with the scene filling the lower two thirds and calm space above",
        ko: "장면이 아래쪽 3분의 2를 채우고 위로 조용한 여백이 남는, 가까이 들여다보는 구도입니다"
      },
      seed: { place: "cafe", season: "spring", time: "day", weather: "rain", motion: "quiet", camera: "locked", ratio: "9:16" }
    },
    {
      id: "study-night",
      emoji: "📚",
      label: "눈 오는 밤 서재",
      thumb: "paperdiorama/study-night.jpg",
      thumbPos: "center 50%",
      caption: "책장 너머로 밤눈이 소리 없이 쌓인다.",
      scene: {
        en: "a close corner view with the nearest layers entering from the lower right",
        ko: "가장 가까운 겹이 오른쪽 아래에서 들어오는, 가까운 모서리 구도입니다"
      },
      seed: { place: "study", season: "winter", time: "night", weather: "snow", motion: "quiet", camera: "pull", ratio: "4:5" }
    },
    {
      id: "steam-train",
      emoji: "🚂",
      label: "단풍 속 증기기차",
      thumb: "paperdiorama/steam-train.jpg",
      thumbPos: "center 50%",
      caption: "증기를 뿜으며 기차가 종이 숲을 지난다.",
      scene: {
        en: "a view down a curving line that leads from the far centre to the near lower left",
        ko: "먼 중심에서 가까운 왼쪽 아래로 이어지는 굽은 선을 따라 내려다보는 구도입니다"
      },
      seed: { place: "station", season: "autumn", time: "golden", weather: "clear", motion: "bustle", camera: "pan", ratio: "9:16" }
    }
  ];

  /* ---------- 빌더 도우미 ---------- */
  function sceneText(ctx, lang) {
    return H.stripDot(ctx.scene(lang));
  }

  function airLine(ctx, lang) {
    const place = PLACES[ctx.get("place").id];
    const season = SEASONS[ctx.get("season").id];
    if (place.indoor) {
      return lang === "en"
        ? "A few dust motes drift slowly through the light from the glass."
        : "유리창에서 드는 빛 속으로 먼지 몇 점이 천천히 떠다닙니다.";
    }
    return lang === "en" ? season.airEn : season.airKo;
  }

  function motionText(ctx, lang, season) {
    const motionId = ctx.get("motion").id;
    const motion = MOTIONS[motionId];
    if (motionId === "wind") {
      return lang === "en"
        ? `${motion.en}, and ${season.floatEn} rides the current across the frame`
        : `${motion.ko}, ${season.floatKo}가 기류를 타고 화면을 가로지릅니다`;
    }
    return lang === "en" ? motion.en : motion.ko;
  }

  MPS.register({
    id: "paperdiorama",
    order: 12,
    name: "PAPERDIORAMA",
    engName: "PAPERDIORAMA",
    tab: "페이퍼 디오라마",
    tabSub: "겹겹이 살아 움직이는 종이 풍경",
    accent: "#2b8c89",
    accentSoft: "#dcf1ee",
    accentDeep: "#1c615f",
    ink: "#1f2422",
    tagline: "종이로 쌓은 세상이 숨을 쉽니다",
    summary:
      "오려 낸 색지와 인쇄 카드를 6~12겹으로 쌓아 만든 입체 종이 디오라마가 흰 벽 위에서 살아 움직이는 영상 스타일. 인쇄물처럼 선명한 스토리북 색과 찢은 흰 종이 단면, 겹 사이 그림자, 그리고 물결·연기·구름·새·나뭇잎의 환경 루프가 핵심입니다. 바다 절벽·호수 오두막·숲 계곡·설산 산장·시골 마을·정원·한옥 마당·도심 거리·도심 야경·카페 실내·서재·기차역까지 배경을 넓게 고르고, 계절·시간대·날씨·영상 움직임·카메라 무브를 얹으면 이미지 프롬프트와 8초 환경 루프 영상 프롬프트가 영문·국문 네 가지로 나옵니다.",
    facts: [
      { k: "재료", v: "색지 · 인쇄 카드", d: "무광 · 찢은 흰 단면" },
      { k: "겹", v: "6~12겹", d: "2~5mm 띄운 그림자" },
      { k: "환경", v: "실외 10 · 실내 2", d: "계절 4 · 시간 6 · 날씨 6" },
      { k: "영상", v: "환경 루프 8초", d: "24fps · 겹별 시차 카메라" }
    ],
    hero: {
      src: "paperdiorama/cliff-sunset.jpg",
      alt: "노을 빛 바다 절벽을 겹겹이 쌓은 색지로 만든 입체 종이 디오라마",
      pos: "center 50%"
    },
    dna: [
      {
        tag: "01 · 재료", swatch: "#C8653C", title: "오려 낸 색지와 인쇄 카드",
        body: "하늘도 물도 바위도 전부 오려 낸 색지와 인쇄한 카드가 겹겹이 쌓인 것입니다. 무광 카드지 위에 인쇄된 선명한 스토리북 그림이 바탕이고, 그 위에 가위와 칼로 오린 겹이 한 장씩 앞으로 나옵니다. 납작한 벡터나 매끈한 3D 렌더가 아닙니다.",
        spec: "색지·인쇄 카드 · 무광 · 오린 단면 · 벡터 0 · 3D 0"
      },
      {
        tag: "02 · 가장자리", swatch: "#F2EDE2", title: "찢은 흰 단면이 빛을 받는다",
        body: "구름과 물보라, 이끼 같은 부드러운 겹은 가위가 아니라 손으로 찢어 가장자리가 거칠고 흰 섬유가 삐죽 나와 빛을 받습니다. 돌과 건물처럼 단단한 겹은 칼로 오려 단면이 또렷합니다. 어떤 겹이든 오린 단면마다 카드의 흰 속이 드러납니다.",
        spec: "찢은 가장자리 · 흰 섬유 · 오린 단면의 흰 속"
      },
      {
        tag: "03 · 깊이", swatch: "#6E7F8C", title: "겹 사이 2~5mm, 부드러운 그림자",
        body: "겹과 겹 사이는 2~5mm 폼 테이프로 띄웁니다. 앞쪽 겹일수록 간격이 조금씩 넓어져, 각 겹이 뒤 겹 위에 부드러운 회색 그림자를 지고 비스듬히 보면 종이의 두께가 드러납니다. 이 그림자가 없으면 그냥 인쇄 그림이 됩니다.",
        spec: "6~12겹 · 2~5mm 간격 · 부드러운 회색 그림자"
      },
      {
        tag: "04 · 배경", swatch: "#E9E5DC", title: "흰 벽 위에 액자 없이",
        body: "디오라마는 액자나 유리 없이 깨끗한 흰 벽에 바로 붙어 있습니다. 벽은 장식이 아니라 여백이고, 화면 가장자리에는 벽의 빈 면이 넉넉히 남습니다. 겹의 바깥 윤곽은 물결처럼 굽거나 계단처럼 꺾여 벽에서 솟은 듯 보입니다.",
        spec: "흰 벽 · 액자 0 · 유리 0 · 여백 20% 이상"
      },
      {
        tag: "05 · 색", swatch: "#2F8C89", title: "인쇄처럼 선명한 스토리북 색",
        body: "청록 바다, 호박빛 노을, 진홍 단풍처럼 채도 높은 색이 겹마다 또렷하게 나뉩니다. 색은 칠한 그라데이션이 아니라 인쇄된 색면이고, 겹과 겹 사이에서만 그림자로 농도가 달라집니다. 광택 없이 무광인 카드지의 색입니다.",
        spec: "고채도 스토리북 팔레트 · 무광 · 그라데이션 0"
      },
      {
        tag: "06 · 환경", swatch: "#D4582E", title: "어디에나 세우는 미니 세상",
        body: "바다 절벽, 호수 오두막, 숲 계곡, 설산 산장, 시골 마을, 정원, 한옥 마당, 도심 거리, 도심 야경, 카페 실내, 서재, 기차역까지 열두 환경을 고를 수 있습니다. 장소가 바뀌어도 색지 겹·흰 단면·그림자 규칙은 그대로라 어떤 풍경이든 같은 스타일로 지어집니다.",
        spec: "실외 10 · 실내 2 · 계절 4 · 시간 6 · 날씨 6"
      },
      {
        tag: "07 · 움직임", swatch: "#E9A23B", title: "겹마다 다른 속도의 환경 루프",
        body: "물은 겹겹의 종이 물결 띠가 서로 어긋나게 흐르고, 연기와 증기는 말린 종이 가닥이 피었다 사라지며, 구름은 찢은 종이 조각이 하늘 띠를 천천히 지나갑니다. 새·배·기차·동물은 자기 겹 위에서만 움직이고, 가까운 겹이 먼 겹보다 빠르게 흘러 시차가 생깁니다.",
        spec: "환경 루프 8초 · 24fps · 겹별 시차 속도"
      },
      {
        tag: "08 · 금기", swatch: "#3A3A3A", title: "글자도 액자도 사람도 없다",
        body: "화면에는 글자·숫자·간판·로고·워터마크·@ 계정명을 넣지 않습니다. 액자와 유리, 사진 배경, 광택 플라스틱, 3D 렌더, 평면 벡터처럼 납작한 그림도 금지입니다. 사람과 동물은 장면이 직접 요청할 때만 등장합니다.",
        spec: "글자 0 · 액자 0 · 사진 배경 0 · 3D 렌더 0"
      }
    ],

    controls: [
      { key: "scene", type: "text", label: "장면 직접 입력", placeholder: "예: 비 오는 밤, 한옥 마당의 장독대와 등불",
        hint: "비우면 위에서 고른 프리셋의 구도 문장을 씁니다" },
      { key: "place", type: "chips", label: "환경 · 배경", options: Object.entries(PLACES).map(([id, v]) => ({ id, label: v.label })) },
      { key: "season", type: "swatch", label: "계절", options: Object.entries(SEASONS).map(([id, v]) => ({ id, label: v.label, hex: v.hex })) },
      { key: "time", type: "swatch", label: "시간대 · 빛", options: Object.entries(TIMES).map(([id, v]) => ({ id, label: v.label, hex: v.hex })) },
      { key: "weather", type: "chips", label: "날씨", options: Object.entries(WEATHERS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "motion", type: "chips", label: "영상 움직임", options: Object.entries(MOTIONS).map(([id, v]) => ({ id, ...v })) },
      { key: "camera", type: "chips", label: "카메라 무브", options: Object.entries(CAMERAS).map(([id, v]) => ({ id, label: v.label })) },
      { key: "ratio", type: "chips", label: "화면 비율", options: MPS.RATIOS }
    ],

    defaults: {
      place: "sea",
      season: "summer",
      time: "golden",
      weather: "clear",
      motion: "living",
      camera: "push",
      ratio: "9:16"
    },

    presets: PRESETS,

    samples: PRESETS.map((p) => ({
      file: p.thumb,
      title: p.label,
      caption: p.caption,
      pos: p.thumbPos,
      preset: p.id,
      seed: Object.assign({}, p.seed)
    })),

    /* 직접 변경(custom.js 엔진용) — 장면=Scene, 환경·배경=Setting, 빛·색=Light.
       글자는 원래 없는 스타일이라, 요청이 있으면 오려 낸 종이 글자 한 줄만 허용합니다. */
    customSlots: {
      subject: { ko: ["장면"], en: ["Scene"] },
      elements: { ko: ["환경", "배경"], en: ["Setting"] },
      mood: { ko: ["빛"], en: ["Light"] },
      motionDrop: { ko: ["배경", "계절", "빛", "날씨", "장면"], en: ["Setting", "Season", "Light", "Weather", "Scene"] },
      text: {
        insert: { ko: "종이 글자", en: "Paper letters" },
        template: {
          ko: (v) => `종이 글자: "${v}"를 색지를 오려 만든 글자 한 줄로 한 겹에만 넣고, 그 밖의 글자·숫자·간판·깃발은 넣지 않습니다.`,
          en: (v) => `Paper letters: one line reading "${v}" cut from coloured card and mounted on a single paper layer; no other letters, numbers, signs or flags.`
        }
      },
      ban: {
        text: {
          ko: [["글자·숫자·간판·로고·워터마크", "지정한 종이 글자 밖의 글자·숫자·간판·로고·워터마크"]],
          en: [["any text, letters, numbers, signs, logos or flags", "any text other than the specified paper letters, and no numbers, signs, logos or flags"]]
        }
      },
      motionFix: {
        ko: [
          {
            when: ["subject", "elements"],
            label: "장면",
            text: "장면: 위에서 직접 지정한 내용을 그대로 따르고, 그 내용에 맞는 종이 겹과 자연 요소만 움직입니다."
          }
        ],
        en: [
          {
            when: ["subject", "elements"],
            label: "Scene",
            text: "Scene: follow the user-specified content above exactly, and move only the paper layers and natural elements that belong to that content."
          }
        ]
      }
    },

    /* ---------------- 프롬프트 빌더 ---------------- */
    build: {
      imageEn(ctx) {
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const ratio = ctx.get("ratio");
        const sceneEn = sceneText(ctx, "en");

        if (ctx.brief) {
          return [
            `A layered paper-cut diorama on a plain white wall, frameless, ${ratio.en}.`,
            `Scene: ${sceneEn}.`,
            `Setting: ${place.en}.`,
            `Season: ${season.en}.`,
            `Light: ${time.en}.`,
            `Weather: ${weather.en}.`,
            `Six to twelve stacked cut-paper layers with torn white edges, 2 to 5 mm gaps and soft grey shadows, saturated printed storybook colours on matte card, straight-on 50 mm view.`,
            `No frame, no text, no letters, no logo, no watermark, no people unless the scene asks for them.`
          ].join(" ");
        }

        return [
          `A layered paper-cut diorama artwork — one finished papercraft scene, ${ratio.en} — photographed straight on against a plain white wall. ${H.cap(STYLE.en)}.`,
          `Scene: ${sceneEn}.`,
          `Setting: ${place.en}.`,
          `Season: ${season.en}.`,
          `Light: ${time.en}.`,
          `Weather: ${weather.en}.`,
          `Paper layers: every element is cut from its own sheet — six to twelve stacked layers from the far sky to the front edge, separated by 2 to 5 mm of foam tape, each sheet casting a soft grey shadow on the one behind it; cut and torn edges show the pale white core of the card; the printed illustration carries crisp shapes and saturated storybook colour with a fine matte paper grain and no gloss anywhere; the piece sits frameless in the middle of the clean white wall with a generous margin of blank wall around it.`,
          `Camera: straight on and level with the centre of the diorama, 50 mm equivalent, the whole stack in sharp focus from the far sky to the front edge, no tilt and no shallow depth of field.`,
          `Output: one still artwork, ${ratio.en}, high resolution, real paper texture, no frame and no border.`,
          `Avoid: any text, letters, numbers, signs, logos or flags; photographs or real skies behind the paper; glossy or plastic surfaces; painted gradients, airbrush shading, digital glow or flat vector shapes; 3D-rendered plastic or clay; extra props that are not paper; a picture frame, glass or drop shadow around the whole picture; watermark or @ username; people and animals unless the scene explicitly asks for them.`
        ].join("\n\n");
      },

      imageKo(ctx) {
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const ratio = ctx.get("ratio");
        const sceneKo = sceneText(ctx, "ko");

        if (ctx.brief) {
          return [
            `깨끗한 흰 벽 위에 액자 없이 붙은 겹겹의 종이 디오라마, ${ratio.ko}.`,
            `장면: ${sceneKo}.`,
            `배경: ${place.ko}.`,
            `계절: ${season.ko}.`,
            `빛: ${time.ko}.`,
            `날씨: ${weather.ko}.`,
            `찢은 흰 단면이 보이는 색지 6~12겹을 2~5mm씩 띄우고 겹 사이에 부드러운 회색 그림자, 무광 카드지에 인쇄된 선명한 스토리북 색, 정면 50mm 구도.`,
            `액자·글자·로고·워터마크 없음, 장면이 요청하지 않으면 사람과 동물 없음.`
          ].join(" ");
        }

        return [
          `겹겹이 쌓아 만든 종이 디오라마 작품 한 점 — 완성된 입체 종이 공예 장면을 깨끗한 흰 벽 앞 정면에서 찍은 사진입니다. ${ratio.ko}. ${STYLE.ko}.`,
          `장면: ${sceneKo}.`,
          `배경: ${place.ko}.`,
          `계절: ${season.ko}.`,
          `빛: ${time.ko}.`,
          `날씨: ${weather.ko}.`,
          `종이 겹: 모든 요소가 각각 한 장의 색지 또는 인쇄 카드로 오려져 있습니다 — 먼 하늘부터 맨 앞 겹까지 6~12겹을 2~5mm 두께의 폼 테이프로 띄워 쌓고, 각 겹이 뒤 겹 위에 부드러운 회색 그림자를 지며, 오리고 찢은 단면마다 카드의 옅은 흰 속이 드러납니다. 인쇄된 그림은 형태가 또렷하고 색이 선명한 스토리북 팔레트이며, 표면은 고운 무광 종이 결만 있고 광택이 없습니다. 작품은 액자 없이 흰 벽 가운데 붙어 있고 둘레에 빈 벽 여백이 넉넉합니다.`,
          `카메라: 디오라마 중심 높이에서 정면으로, 50mm 상당, 먼 하늘부터 맨 앞 겹까지 모두 선명한 초점, 기울임도 얕은 심도도 없습니다.`,
          `출력: 정지 작품 한 점, ${ratio.ko}, 고해상도, 실제 종이 질감, 액자와 테두리 없음.`,
          `금지: 글자·숫자·간판·로고·깃발, 종이 뒤에 깔린 사진이나 실제 하늘, 광택 나는 플라스틱 표면, 칠한 그라데이션·에어브러시 음영·디지털 발광·납작한 벡터 도형, 3D 렌더 플라스틱이나 점토, 종이가 아닌 여분 소품, 액자·유리·전체 그림자, 워터마크·@ 계정명, 장면이 명시적으로 요청하지 않은 사람과 동물.`
        ].join("\n\n");
      },

      motionEn(ctx) {
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const camera = CAMERAS[ctx.get("camera").id];
        const ratio = ctx.get("ratio");
        const sceneEn = sceneText(ctx, "en");
        const motionEn = motionText(ctx, "en", season);

        if (ctx.brief) {
          return [
            `${ratio.en}, an 8-second seamless environmental loop at 24 fps — the finished layered paper-cut diorama on a plain white wall comes alive. ${H.cap(STYLE.en)}.`,
            `Scene: ${sceneEn}. Setting: ${place.en}. Season: ${season.en}. Light: ${time.en}. Weather: ${weather.en}.`,
            `Camera: ${camera.en}.`,
            `Motion: ${motionEn}. ${airLine(ctx, "en")} Only elements of the scene move, each on its own paper layer at its own depth speed.`,
            `Loop: first and last frames identical, no cuts, no text, no letters, no logo, no watermark.`
          ].join(" ");
        }

        return [
          `Animate the finished layered paper-cut diorama into a seamless environmental loop, ${ratio.en}, 8 seconds at 24 fps — the same papercraft scene photographed against the plain white wall, coming alive. ${H.cap(STYLE.en)}.`,
          `Scene: ${sceneEn}.`,
          `Setting: ${place.en}.`,
          `Season: ${season.en}.`,
          `Light: ${time.en}.`,
          `Weather: ${weather.en}.`,
          `Layers: the paper stack stays exactly as built — six to twelve sheets, 2 to 5 mm apart, torn white edges and soft grey shadows between the layers; no layer flattens, melts or turns into another material, and nothing new enters the frame.`,
          `Camera: ${camera.en}.`,
          `Motion: ${motionEn}. ${airLine(ctx, "en")} Only things that belong to this scene move — any water surface runs and ripples, any smoke, steam or fire curls and flickers, any cloud drifts, any foliage sways, and any vehicle, boat, animal or bird named in the scene follows its own path; each moving element is a cut-paper piece mounted on its own depth layer, so nearer pieces travel faster across the frame than far ones.`,
          `Light stability: the light stays exactly as set — ${time.en} — with no flicker, no colour shift and no shadow creeping across the paper.`,
          `Loop: the last frame matches the first exactly and the loop restarts invisibly; no fade, no title card, no sound and no cuts.`,
          `Text: no text, letters, numbers, signs, logos, flags or watermarks appear at any point, and no people or animals are added unless the scene names them.`
        ].join("\n\n");
      },

      motionKo(ctx) {
        const place = PLACES[ctx.get("place").id];
        const season = SEASONS[ctx.get("season").id];
        const time = TIMES[ctx.get("time").id];
        const weather = WEATHERS[ctx.get("weather").id];
        const camera = CAMERAS[ctx.get("camera").id];
        const ratio = ctx.get("ratio");
        const sceneKo = sceneText(ctx, "ko");
        const motionKo = motionText(ctx, "ko", season);

        if (ctx.brief) {
          return [
            `${ratio.ko}, 24fps 8초 무한 반복 환경 루프 — 흰 벽 위 완성된 겹겹의 종이 디오라마가 움직이기 시작합니다. ${STYLE.ko}.`,
            `장면: ${sceneKo}. 배경: ${place.ko}. 계절: ${season.ko}. 빛: ${time.ko}. 날씨: ${weather.ko}.`,
            `카메라: ${camera.ko}.`,
            `움직임: ${motionKo}. ${airLine(ctx, "ko")} 장면에 속한 요소만 자기 종이 겹 위에서 깊이에 따른 속도로 움직입니다.`,
            `루프: 첫 프레임과 마지막 프레임 동일, 컷·글자·로고·워터마크 없음.`
          ].join(" ");
        }

        return [
          `완성된 겹겹의 종이 디오라마를 ${ratio.ko} 8초 무한 반복 환경 루프 영상으로 만듭니다. 24fps, 깨끗한 흰 벽 앞의 같은 종이 공예 장면이 그 자리에서 살아 움직입니다. ${STYLE.ko}.`,
          `장면: ${sceneKo}.`,
          `배경: ${place.ko}.`,
          `계절: ${season.ko}.`,
          `빛: ${time.ko}.`,
          `날씨: ${weather.ko}.`,
          `종이 겹: 쌓인 종이 층은 만들어진 그대로 유지됩니다 — 6~12겹, 2~5mm 간격, 찢은 흰 단면과 겹 사이의 부드러운 회색 그림자. 어떤 겹도 납작해지거나 녹아서 다른 재질로 변하지 않고, 화면에 새 요소가 들어오지 않습니다.`,
          `카메라: ${camera.ko}.`,
          `움직임: ${motionKo}. ${airLine(ctx, "ko")} 이 장면에 속한 것만 움직입니다 — 물이 있으면 물결이 흐르고 잔물결이 번지며, 연기·증기·불이 있으면 피어오르고 일렁이고, 구름이 있으면 흐르고, 나뭇잎이 있으면 흔들리며, 장면이 이름을 부른 차량·배·동물·새는 각자의 길을 따라 움직입니다. 모든 움직이는 요소는 각자 자기 깊이의 종이 겹 위에 얹혀 있어, 가까운 겹이 먼 겹보다 화면을 가로질러 더 빠르게 지나갑니다.`,
          `빛 일정: 빛은 설정된 그대로 일정합니다 — ${time.ko} — 깜빡임도, 색 변이도, 종이 위로 그림자가 기어가는 것도 없습니다.`,
          `루프: 마지막 프레임이 첫 프레임과 똑같고 반복이 보이지 않습니다. 페이드도, 타이틀 카드도, 소리도, 컷도 없습니다.`,
          `글자: 화면 어느 순간에도 글자·숫자·간판·로고·깃발·워터마크가 나타나지 않으며, 장면이 이름을 부르지 않은 사람과 동물은 더하지 않습니다.`
        ].join("\n\n");
      },

      randomize(ctx) {
        const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
        const pick = (obj) => Object.keys(obj)[Math.floor(Math.random() * Object.keys(obj).length)];
        return {
          preset: p.id,
          seed: Object.assign({}, p.seed, {
            place: pick(PLACES),
            season: pick(SEASONS),
            time: pick(TIMES),
            weather: pick(WEATHERS),
            motion: pick(MOTIONS),
            camera: pick(CAMERAS),
            ratio: ["9:16", "9:16", "4:5", "1:1", "16:9"][Math.floor(Math.random() * 5)]
          })
        };
      }
    }
  });
})();
