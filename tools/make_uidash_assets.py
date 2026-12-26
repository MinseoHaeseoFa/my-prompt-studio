#!/usr/bin/env python3
"""UIDASH 스타일 썸네일·히어로 SVG 목업을 직접 그립니다.

원본 인스타그램 캡처를 자르거나 복제하지 않고, 2026-12-26 정리본의 검증 팔레트와
실측 레이아웃(큰 숫자·결정 대기열·진행 링·차트 타일 등)만 보고 새로 그린
추상 목업 카드입니다. 출력: assets/uidash/*.svg (960×540)
"""
import pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "assets" / "uidash"
OUT.mkdir(parents=True, exist_ok=True)

FONT = "'Pretendard','Noto Sans KR','Apple SD Gothic Neo',system-ui,sans-serif"


def svg(body, bg):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 540" width="960" height="540" role="img">'
        f'<rect width="960" height="540" fill="{bg}"/>{body}</svg>'
    )


def r(x, y, w, h, rx, fill, stroke=None, sw=1, extra=""):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{fill}"{st}{extra}/>'


def c(cx, cy, rad, fill, stroke=None, sw=1, extra=""):
    st = f' stroke="{stroke}" stroke-width="{sw}"' if stroke else ""
    return f'<circle cx="{cx}" cy="{cy}" r="{rad}" fill="{fill}"{st}{extra}/>'


def t(x, y, s, size, fill, weight=600, anchor="start", ls="0", opacity=1):
    s = s.replace("&", "&amp;").replace("<", "&lt;")
    return (
        f'<text x="{x}" y="{y}" font-family="{FONT}" font-size="{size}" font-weight="{weight}" '
        f'fill="{fill}" text-anchor="{anchor}" letter-spacing="{ls}" opacity="{opacity}">{s}</text>'
    )


def line(x1, y1, x2, y2, stroke, sw=1, opacity=1):
    return f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{stroke}" stroke-width="{sw}" opacity="{opacity}"/>'


def ring(cx, cy, rad, color, bg, pct, sw=7):
    """진행 링 — 바탕 원 + 호(둘레 조각)"""
    import math
    circ = 2 * math.pi * rad
    dash = circ * pct
    return (
        c(cx, cy, rad, "none", bg, sw)
        + f'<circle cx="{cx}" cy="{cy}" r="{rad}" fill="none" stroke="{color}" stroke-width="{sw}" '
        f'stroke-linecap="round" stroke-dasharray="{dash:.1f} {circ - dash:.1f}" transform="rotate(-90 {cx} {cy})"/>'
    )


# ─────────────────────────────────────────────────────────────
# 01 queue — Fieldnote 결정 대기열 (Modern Neutral + lime)
# ─────────────────────────────────────────────────────────────
def thumb_queue():
    bg, card, line_c, ink, sub, lime = "#F9FAFB", "#FFFFFF", "#E5E7EB", "#111827", "#6B7280", "#D4FC58"
    b = ""
    b += r(24, 24, 128, 492, 18, card, line_c)
    b += t(44, 60, "FIELDNOTE", 11, sub, 700, ls="1.5")
    for i, lab in enumerate(["Overview", "Workflows", "Queues", "Reports", "Settings"]):
        y = 96 + i * 34
        if i == 0:
            b += r(36, y - 17, 104, 26, 13, ink)
        b += t(48, y + 1, lab, 10.5, "#FFFFFF" if i == 0 else sub, 600 if i == 0 else 500)
    # 상단 바
    b += t(176, 66, "Overview", 26, ink, 800)
    b += r(470, 42, 174, 32, 16, card, line_c)
    b += t(486, 63, "Today   7 days   30 days", 10.5, sub, 600)
    b += r(790, 40, 146, 34, 17, ink)
    b += t(812, 62, "+ New workflow", 11, "#FFFFFF", 700)
    # 히어로 숫자 카드
    b += r(176, 96, 480, 196, 22, card, line_c)
    b += t(200, 128, "Runs today", 11, sub, 700, ls="1.2")
    b += t(198, 212, "340", 74, ink, 800)
    b += r(360, 168, 168, 30, 15, lime)
    b += t(374, 188, "↑ 20.4% vs last Wed", 11, ink, 700)
    # 점 히스토그램
    import random
    random.seed(9)
    for i in range(19):
        for row in range(random.randint(1, 4)):
            b += c(206 + i * 22, 262 - row * 12, 4, "#111827" if i < 17 else ("#C62828" if i == 18 else "#D1D5DB"))
    b += t(200, 282, "Success 99.4%   ·   Median 4.1s   ·   Peak 09:00", 10, sub, 500)
    # 워크플로 목록
    b += r(176, 308, 480, 196, 22, card, line_c)
    b += t(200, 336, "Workflows", 12, ink, 700)
    for i, (nm, chip, w) in enumerate([("Invoice sync", "Healthy", 0.62), ("Lead router", "Waiting on you", 0.48), ("Daily digest", "Next 11:05", 0.71)]):
        y = 356 + i * 46
        b += t(200, y + 14, nm, 11.5, ink, 600)
        for k in range(14):
            h = 6 + ((k * 7 + i * 3) % 13)
            b += r(316 + k * 6, y + 16 - h, 4, h, 1.5, "#9CA3AF" if chip != "Waiting on you" else "#B8D93F")
        b += r(420, y - 2, 108 if chip == "Waiting on you" else 78, 22, 11, lime if chip == "Waiting on you" else "#F3F4F6")
        b += t(430, y + 13, chip, 9.5, ink if chip == "Waiting on you" else sub, 700)
    b += r(664, 240, 0, 0, 0, card)
    # 결정 대기열 카드 (오른쪽)
    b += r(672, 96, 264, 408, 22, card, line_c)
    b += t(694, 132, "Needs you", 16, ink, 800)
    b += r(838, 112, 30, 26, 13, lime)
    b += t(853, 130, "3", 14, ink, 800, anchor="middle")
    rows = [("AR-214", "Approve refund", "12m"), ("AR-219", "Publish post", "8m"), ("AR-221", "Invite guest", "3m")]
    for i, (code, title, ago) in enumerate(rows):
        y = 156 + i * 104
        b += r(688, y, 232, 92, 14, "#F9FAFB", line_c)
        b += t(702, y + 24, code, 10, sub, 700, ls="1")
        b += t(702, y + 44, title, 12.5, ink, 700)
        b += t(904, y + 24, ago, 10, sub, 600, anchor="end")
        b += r(702, y + 56, 96, 26, 13, ink)
        b += t(750, y + 73, "Approve", 10, "#FFFFFF", 700, anchor="middle")
        b += r(806, y + 56, 98, 26, 13, "none", line_c)
        b += t(855, y + 73, "Decline", 10, sub, 700, anchor="middle")
    b += t(694, 486, "↵ approve  ·  Esc decline", 10, sub, 600)
    return svg(b, bg)


# ─────────────────────────────────────────────────────────────
# 02 timing — 한국어 타이밍 대시보드 (Glacier Blue + cream/amber)
# ─────────────────────────────────────────────────────────────
def thumb_timing():
    bg, line_c = "#F8FAFF", "#DBEAFE"
    navy, deep, accent, tint = "#0F172A", "#1D4ED8", "#3B82F6", "#93C5FD"
    cream, amber_ink, red = "#FFF4DF", "#805800", "#B82848"
    b = ""
    # 헤더
    b += r(28, 26, 24, 24, 7, deep)
    b += t(62, 46, "타이밍 대시보드", 20, navy, 800)
    b += t(826, 44, "23:44:12", 13, navy, 700, anchor="end")
    b += r(846, 26, 86, 28, 14, "#FFFFFF", line_c)
    b += t(889, 45, "🌙 다크", 11, navy, 600, anchor="middle")
    # 검색 + 종목 칩 + 5탭
    b += r(28, 66, 560, 38, 19, "#FFFFFF", line_c)
    b += t(48, 90, "종목명 또는 티커 검색 (예: 삼성전자, AAPL)", 11.5, "#64748B", 500)
    b += r(600, 68, 120, 32, 16, deep)
    b += t(620, 89, "삼성전자 ×", 12, "#FFFFFF", 700)
    tabs = ["종합", "차트", "매크로", "스코어", "추천"]
    b += r(28, 114, 560, 34, 17, "#FFFFFF", line_c)
    for i, lab in enumerate(tabs):
        x = 32 + i * 110
        if i == 0:
            b += r(x + 4, 118, 102, 26, 13, "#FFFFFF", tint, 1.5)
        b += t(x + 55, 136, lab, 11.5, navy if i == 0 else "#64748B", 700 if i == 0 else 500, anchor="middle")
    # 크림 히어로 카드
    b += r(28, 162, 560, 252, 22, cream)
    b += t(52, 194, "3초 판단", 11, amber_ink, 700, ls="1.2")
    b += t(50, 246, "관망 · 현금 사수", 38, amber_ink, 800)
    b += t(564, 226, "28/100", 36, amber_ink, 800, anchor="end")
    b += t(564, 250, "위험 회피", 11, amber_ink, 600, anchor="end")
    b += r(52, 264, 112, 26, 13, "#FDE8E8")
    b += t(64, 281, "탈출 3/4 경고", 10.5, red, 700)
    b += r(172, 264, 120, 26, 13, "#FEF3C7")
    b += t(184, 281, "회복 2/3 미회복", 10.5, amber_ink, 700)
    # 2×2 지표 타일
    tiles = [("1차 진입가", "₩168,744", "-8.1%"), ("손절가", "₩147,295", "-19.8%"),
             ("1차 목표가", "₩187,200", "손익비 1:1.6"), ("권장 비중", "≤12.1%", "ATR 5.0%")]
    for i, (k, v, d) in enumerate(tiles):
        x, y = 52 + (i % 2) * 262, 300 + (i // 2) * 52
        b += r(x, y, 250, 44, 12, "#FFFFFF", line_c)
        b += t(x + 12, y + 18, k, 9.5, "#64748B", 600)
        b += t(x + 12, y + 36, v, 15, navy, 800)
        b += t(x + 238, y + 30, d, 9.5, "#64748B", 600, anchor="end")
    # 조건 도트 + 경고 콜아웃
    b += t(52, 436, "매수 조건 3/4", 12, navy, 700)
    for i in range(4):
        b += c(156 + i * 18, 432, 6, accent if i < 3 else "none", accent, 1.5)
    b += r(28, 448, 560, 66, 14, "#FEF3C7")
    b += r(28, 448, 4, 66, 2, "#D97706")
    b += t(48, 476, "물타기 금지", 12, amber_ink, 800)
    b += t(48, 496, "탈출 3단계에서는 평단 아래 추가 매수를 하지 않습니다.", 10, amber_ink, 500)
    # 오른쪽 추천 카드
    b += r(608, 66, 328, 448, 22, "#FFFFFF", line_c)
    b += t(630, 100, "👀 임박 관심", 14, navy, 800)
    b += t(630, 122, "조건 2~3/4 또는 손익비 1:2.0+", 10, "#64748B", 500)
    for i, (nm, sc, st) in enumerate([("삼성전자", "40점", "관망 · 현금 사수"), ("삼성SDI", "37점", "관망 · 현금 사수")]):
        y = 138 + i * 172
        b += r(626, y, 292, 156, 16, "#F8FAFF", line_c)
        b += t(644, y + 28, nm, 14, navy, 800)
        b += r(760, y + 14, 40, 20, 10, tint)
        b += t(780, y + 28, "국장", 9.5, navy, 700, anchor="middle")
        b += t(902, y + 28, sc, 12, navy, 700, anchor="end")
        b += t(644, y + 54, st, 11.5, amber_ink, 700)
        b += t(644, y + 84, "매수 조건 3/4", 10.5, navy, 600)
        for k in range(4):
            b += c(736 + k * 15, y + 80, 4.5, accent if k < 3 else "none", accent, 1.3)
        b += t(644, y + 114, "손익비 1:1.3", 10.5, "#64748B", 600)
        b += t(644, y + 138, "RSI 43.5 매도 우위", 10.5, red, 600)
    return svg(b, bg)


# ─────────────────────────────────────────────────────────────
# 03 otp — 뉴모피즘 OTP 진행 링 (Lavender)
# ─────────────────────────────────────────────────────────────
def thumb_otp():
    bg, surface, accent, tint, ink = "#F5F2FF", "#DDD0FF", "#9671F6", "#BCA6FF", "#4B2E83"
    soft = "#6C44D9"
    b = ""
    # 왼쪽: 라이트 화면 목업
    b += r(0, 0, 480, 540, 0, bg)
    b += r(250, 30, 60, 26, 13, surface)
    b += c(296, 43, 8, accent)
    # 방패 링
    b += ring(240, 138, 52, accent, "#E9E3FB", 0.8, 8)
    b += '<path d="M240 112 l22 9 v18 c0 16 -10 27 -22 33 c-12 -6 -22 -17 -22 -33 v-18 z" fill="none" stroke="' + soft + '" stroke-width="4" stroke-linejoin="round"/>'
    b += t(240, 230, "The softest OTP screen", 19, ink, 800, anchor="middle")
    b += t(240, 256, "you'll see today", 17, accent, 700, anchor="middle")
    b += t(240, 286, "Enter the code", 13, "#1F2937", 800, anchor="middle")
    b += t(240, 306, "Sent to +1 (555) ···-0142", 10, "#8B8B99", 500, anchor="middle")
    # 6 boxes (3 filled + active caret)
    for i in range(6):
        x = 98 + i * 50
        on = i == 3
        b += r(x, 320, 42, 54, 13, "#F5F2FF" if not on else "#FFFFFF", accent if on else "#D9D2F0", 1.6 if on else 1)
        if i < 3:
            b += t(x + 21, 357, str([7, 3, 9][i]), 24, ink, 800, anchor="middle")
        if on:
            b += line(x + 21, 336, x + 21, 358, accent, 2)
    b += t(240, 398, "Resend code in 0:23", 10.5, "#8B8B99", 500, anchor="middle")
    # keypad 3×4
    keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "☝", "0", "⌫"]
    for i, k in enumerate(keys):
        x = 138 + (i % 3) * 70
        y = 412 + (i // 3) * 30
        b += r(x, y, 62, 26, 9, "#FBF9FF", "#DDD3F7", 1)
        b += t(x + 31, y + 18, k, 12, ink, 700, anchor="middle")
    # 오른쪽: 오류→성공 상태
    b += r(480, 0, 480, 540, 0, "#FFFFFF")
    b += t(510, 54, "오류 → 초기화 → 성공", 13, "#6B7280", 700, ls="0.4")
    # 오류 카드
    b += r(510, 78, 420, 196, 20, "#FFF6F6", "#FFD3D3")
    b += ring(586, 140, 34, "#C0524E", "#F7E0E0", 0.45, 6)
    b += t(586, 148, "⚠", 22, "#C0524E", 800, anchor="middle")
    b += t(640, 128, "That code didn't work", 17, "#C0524E", 800)
    b += t(640, 152, "1초 뒤 자동 초기화", 11, "#9A6A6A", 500)
    for i in range(6):
        b += r(640 + i * 40, 176, 32, 42, 10, "#FFFFFF", "#C0524E", 1.4)
        b += t(656 + i * 40, 204, "•", 18, "#C0524E", 800, anchor="middle")
    b += t(524, 246, "흔들림 320ms  ·  링·숫자·문구가 함께 빨강", 10, "#9A6A6A", 500)
    # 성공 카드
    b += r(510, 292, 420, 220, 20, "#F5F2FF", "#E2D9FB")
    b += ring(586, 358, 34, accent, "#E7E0FB", 1.0, 6)
    b += t(586, 366, "✓", 22, soft, 800, anchor="middle")
    b += t(640, 346, "You're verified", 18, ink, 800)
    b += t(640, 370, "Welcome back, it's really you", 11, "#8B8B99", 500)
    b += r(530, 408, 380, 30, 15, "#FFFFFF", "#E2D9FB")
    b += t(548, 428, "From Messages  739 204", 11, ink, 600)
    b += r(774, 414, 124, 18, 9, accent)
    b += t(836, 427, "탭하면 채움", 9, "#FFFFFF", 700, anchor="middle")
    b += t(510, 534, "라이트 ↔ 다크는 원형 아이리스 와이프", 10, "#9CA3AF", 500)
    return svg(b, "#FFFFFF")


# ─────────────────────────────────────────────────────────────
# 04 softlogin — Softest 로그인 (Peach Sorbet)
# ─────────────────────────────────────────────────────────────
def thumb_softlogin():
    b = ""
    # 왼쪽 라이트
    b += r(0, 0, 480, 540, 0, "#FFF4EF")
    b += r(240, 24, 52, 26, 13, "#FFD6C2")
    b += c(278, 37, 8, "#FF7A59")
    b += r(190, 300, 100, 40, 20, "#FFD6C2")
    b += t(204, 325, "Sign in", 12, "#7A2E1E", 700)
    b += t(266, 325, "Join", 12, "#C24D33", 500)
    b += ring(240, 132, 44, "#FF7A59", "#FFE1D2", 0.9, 7)
    b += t(240, 140, "☝", 26, "#FF7A59", 700, anchor="middle")
    b += t(240, 224, "Welcome back", 22, "#7A2E1E", 800, anchor="middle")
    b += t(240, 248, "Sign in to your space", 11, "#C24D33", 500, anchor="middle")
    b += r(146, 270, 0, 0, 0, "#FFD6C2")
    b += r(130, 356, 220, 40, 14, "#FFF9F6", "#FFD6C2")
    b += t(148, 381, "Email", 11, "#C24D33", 600)
    b += r(130, 404, 220, 40, 14, "#FFF9F6", "#FF7A59", 1.6)
    b += t(148, 429, "Password", 11, "#7A2E1E", 700)
    for i in range(3):
        b += r(196 + i * 32, 462, 26 if i == 1 else 14, 10, 5, "#FF7A59" if i == 1 else "#FFD6C2")
    b += c(240, 502, 22, "#FF7A59")
    b += t(240, 510, "→", 20, "#FFFFFF", 800, anchor="middle")
    # 오른쪽 다크 + 성공
    b += r(480, 0, 480, 540, 0, "#1A1E21")
    b += t(510, 52, "라이트 ↔ 다크 와이프  ·  체크 글로우", 12, "#9CA3AF", 600)
    b += r(520, 74, 400, 220, 20, "#23282C")
    b += ring(600, 140, 34, "#F44C3C", "#3A3F45", 1.0, 6)
    b += t(600, 148, "✓", 20, "#F44C3C", 800, anchor="middle")
    b += t(652, 126, "You're in", 20, "#F4F4F2", 800)
    b += t(652, 150, "Signed in securely", 11, "#A9B0B5", 500)
    for i in range(3):
        b += r(640 + i * 34, 172, 28 if i == 2 else 14, 9, 5, "#F44C3C")
    b += r(540, 206, 360, 32, 16, "#2D3338", "#3A4046")
    b += t(558, 227, "litonhossan607@gmail.com", 11, "#D7DBDF", 500)
    b += r(540, 248, 360, 32, 16, "#2D3338", "#3A4046")
    b += t(558, 269, "••••••••", 11, "#D7DBDF", 600)
    # 3점 스텝 크게
    b += r(520, 314, 400, 196, 20, "#23282C")
    b += t(544, 348, "단계 점(● ● ▬) — 지금 몇 단계인지", 12, "#E5E7EB", 700)
    for i in range(3):
        x = 560 + i * 56
        if i == 1:
            b += r(x - 16, 378, 42, 14, 7, "#F44C3C")
        else:
            b += c(x + 5, 385, 7, "#5B6268")
    b += t(544, 434, "지문 링 진행률  ·  3점 스텝  ·  원형 화살표 버튼", 11, "#A9B0B5", 500)
    b += t(544, 462, "다크는 순검정이 아닌 짙은 차콜", 11, "#7D879B", 500)
    b += t(544, 490, "강조색은 코랄 하나", 11, "#7D879B", 500)
    return svg(b, "#1A1E21")


# ─────────────────────────────────────────────────────────────
# 05 liquidglass — 리퀴드 글래스 로그인 (Electric Cyan · dark)
# ─────────────────────────────────────────────────────────────
def thumb_liquidglass():
    bg, deep, ink_c, accent, tint, surf = "#001F2E", "#003E5C", "#007EA7", "#00C2FF", "#7BEFFF", "#A6F4EA"
    b = ""
    # 노을 사진 대용 그라데이션 (새로 그린 추상 배경)
    b += f'<defs><linearGradient id="dusk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#123B5C"/><stop offset="0.55" stop-color="#1E6E8C"/><stop offset="1" stop-color="#0B2238"/></linearGradient>' \
         f'<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.34"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.10"/></linearGradient></defs>'
    b += r(0, 0, 960, 540, 0, "url(#dusk)")
    b += c(760, 120, 130, "#3FA7C9", None, 1, ' opacity="0.25"')
    b += c(150, 430, 170, "#0E4E6E", None, 1, ' opacity="0.5"')
    # 두 유리 패널
    b += r(150, 110, 310, 320, 28, "url(#glass)", "#FFFFFF", 1.4)
    b += r(500, 110, 310, 320, 28, "url(#glass)", "#FFFFFF", 1.4)
    b += r(182, 148, 120, 20, 10, "rgba(255,255,255,0.25)")
    b += t(182, 186, "Pick up where", 17, "#FFFFFF", 700)
    b += t(182, 208, "you left off", 17, "#FFFFFF", 700)
    b += r(182, 236, 246, 42, 21, "rgba(255,255,255,0.18)", "#FFFFFF", 1)
    b += t(202, 262, "Email", 11, "#E6FCFF", 600)
    b += r(182, 290, 246, 42, 21, "rgba(255,255,255,0.18)", "#FFFFFF", 1)
    b += t(202, 316, "Password", 11, "#E6FCFF", 600)
    b += r(182, 350, 246, 44, 22, "#007EA7")
    b += t(305, 378, "Continue", 12, "#FFFFFF", 800, anchor="middle")
    b += t(532, 186, "Join us", 17, "#FFFFFF", 700)
    b += t(532, 208, "Start your journey", 12, "#E6FCFF", 500)
    b += r(532, 236, 246, 42, 21, "rgba(255,255,255,0.18)", "#FFFFFF", 1)
    b += t(552, 262, "Your name", 11, "#E6FCFF", 600)
    b += r(532, 290, 246, 42, 21, "rgba(255,255,255,0.18)", "#FFFFFF", 1)
    b += t(552, 316, "Email", 11, "#E6FCFF", 600)
    b += r(532, 350, 246, 44, 22, "rgba(255,255,255,0.22)", "#FFFFFF", 1)
    b += t(655, 378, "Continue with Google", 11, "#FFFFFF", 700, anchor="middle")
    # 점 → 카드 → 패널 타임라인
    b += r(70, 462, 820, 46, 23, "rgba(0,31,46,0.55)", "#7BEFFF", 1)
    b += t(92, 490, "● 점 → 0.7s 카드 확대 → 1.8s 두 패널 분리 → 2.9s Join us 교체 → 4.3s You are in", 12, "#E6FCFF", 600)
    return svg(b, bg)


# ─────────────────────────────────────────────────────────────
# 06 liquidform — 액체 폼 스태거 로그인 (Nordic Blue)
# ─────────────────────────────────────────────────────────────
def thumb_liquidform():
    bg, deep, ink_c, accent, tint, surf = "#0F172A", "#1D4ED8", "#3B82F6", "#93C5FD", "#DBEAFE", "#F8FAFF"
    b = ""
    # 왼쪽 파란 패널 + 블롭
    b += r(0, 0, 480, 540, 0, deep)
    b += c(170, 190, 150, accent, None, 1, ' opacity="0.55"')
    b += c(310, 360, 120, "#60A5FA", None, 1, ' opacity="0.5"')
    b += c(120, 420, 70, tint, None, 1, ' opacity="0.35"')
    b += c(250, 220, 46, tint)
    b += c(230, 200, 16, "#EFF6FF", None, 1, ' opacity="0.8"')
    b += t(60, 90, "Lumen", 30, "#FFFFFF", 800)
    # 경계 물결선 (행 단위 오프셋을 닮은 곡선)
    pts = "480,0 " + " ".join(f"{480 + (14 if i % 2 else -10)},{i * 36}" for i in range(1, 16)) + " 480,540"
    b += f'<polyline points="{pts}" fill="none" stroke="{tint}" stroke-width="0"/>'
    b += r(480, 0, 480, 540, 0, "#FFFFFF")
    # 오른쪽 폼
    b += t(560, 128, "WELCOME BACK", 12, accent, 800, ls="2.4")
    b += t(560, 172, "Sign in to your account", 26, "#0F172A", 800)
    b += r(560, 210, 320, 46, 10, "#F8FAFF", "#93C5FD", 1.2)
    b += t(578, 238, "Email", 12, "#64748B", 600)
    b += r(560, 270, 320, 46, 10, "#F8FAFF", "#93C5FD", 1.2)
    b += t(578, 298, "Password", 12, "#64748B", 600)
    b += r(560, 334, 320, 48, 24, deep)
    b += t(720, 364, "Sign in", 13, "#FFFFFF", 800, anchor="middle")
    # 스왑 타임라인
    b += r(560, 408, 320, 86, 14, "#F8FAFF", "#DBEAFE")
    b += t(578, 432, "행 단위 사인 스태거 스왑", 12, "#0F172A", 800)
    b += t(578, 456, "offset = sin(a + i × 0.13) → 0~1", 10.5, "#1D4ED8", 600)
    b += t(578, 478, "transition-delay = offset × 240ms", 10.5, "#1D4ED8", 600)
    return svg(b, bg)


# ─────────────────────────────────────────────────────────────
# 07 gotabs — goo 액체 알약 탭 바 (Tropical Aqua · dark)
# ─────────────────────────────────────────────────────────────
def thumb_gotabs():
    bg, deep, ink_c, accent, tint, surf = "#004D4D", "#007E7A", "#00B3A6", "#34DCC7", "#A6F4EA", "#E8FFFB"
    b = ""
    b += r(0, 0, 960, 540, 0, bg)
    states = ["Liquid hill", "Spotlight", "Liquid neck", "Frosted gold"]
    for i, name in enumerate(states):
        y = 40 + i * 124
        # 컨테이너
        b += r(90, y, 780, 78, 39, "#012F2F", "#0B5A5A", 1.5)
        tabs = ["Home", "Search", "Add", "Inbox", "Profile"]
        active = [1, 2, 3, 1][i]
        tx = 130 + active * 146
        if i == 2:
            b += c(tx + 55, y - 8, 24, accent)
            b += r(tx + 44, y + 10, 22, 18, 8, accent)
        else:
            b += r(tx, y + 12, 110, 54, 27, accent if i != 3 else "#D9B85A")
            b += r(tx + 14, y + 6, 82, 18, 9, accent if i != 3 else "#D9B85A")
        for k, tab in enumerate(tabs):
            x = 186 + k * 146
            col = "#042F2F" if k == active else tint
            b += c(x, y + 30, 9, "none", col, 2.4)
            b += t(x, y + 56, tab, 10.5, col, 700 if k == active else 500, anchor="middle")
        b += t(92, y - 8, f"0{i + 1} · {name}", 12, "#8FEAD9", 700, ls="0.6")
    b += t(90, 528, "goo = SVG feGaussianBlur + feColorMatrix · 인디케이터 이동 420ms 스프링", 11, "#8FEAD9", 600)
    return svg(b, bg)


# ─────────────────────────────────────────────────────────────
# 08 charts — 12종 차트 소프트 루프 (Peach Sorbet)
# ─────────────────────────────────────────────────────────────
def thumb_charts():
    bg, deep, ink_c, accent, tint, surf = "#FFF4EF", "#7A2E1E", "#C24D33", "#FF7A59", "#FFA98A", "#FFD6C2"
    b = ""
    b += t(40, 44, "Data That Moves · 12 charts", 20, deep, 800)
    b += r(740, 22, 180, 30, 15, "#FFFFFF", tint)
    b += t(758, 42, "accent → blue → green", 10.5, ink_c, 700)
    names = ["Bars", "Line", "Rings", "Donut", "Heatmap", "Gauge", "Bubbles", "Candles", "Radar", "Bar race", "Stream", "Scatter"]
    for i, nm in enumerate(names):
        cx, cy = 40 + (i % 4) * 226, 66 + (i // 4) * 150
        b += r(cx, cy, 208, 132, 20, "#FFF9F6", "#FFD6C2", 1.2)
        # 그리지 않은 위쪽 면을 밝게, 아래를 살짝 어둡게 (뉴모픽 단서)
        b += r(cx + 12, cy + 12, 184, 12, 6, "#FFE9DC")
        b += t(cx + 14, cy + 118, nm, 10.5, ink_c, 700)
        # 미니 차트
        gx, gy = cx + 16, cy + 36
        if i % 12 == 0:
            for k in range(7):
                h = 14 + ((k * 13) % 46)
                b += r(gx + k * 22, gy + 56 - h, 14, h, 4, accent if k % 2 else tint)
        elif i % 12 == 1:
            b += f'<polyline points="0,48 26,34 52,40 78,20 104,28 130,10 156,16" fill="none" stroke="{accent}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round" transform="translate({gx},{gy})"/>'
        elif i % 12 == 2:
            b += ring(gx + 26, gy + 28, 20, accent, "#FFE4D6", 0.7, 5)
            b += ring(gx + 74, gy + 28, 20, tint, "#FFE4D6", 0.45, 5)
            b += ring(gx + 122, gy + 28, 20, "#FFD43B", "#FFE4D6", 0.25, 5)
        elif i % 12 == 3:
            b += ring(gx + 48, gy + 28, 26, accent, "#FFE4D6", 0.62, 12)
        elif i % 12 == 4:
            for rr in range(3):
                for cc in range(7):
                    b += r(gx + cc * 20, gy + rr * 18, 16, 14, 4, [accent, tint, "#FFD43B", "#F4A261"][(rr + cc) % 4], None, 1, f' opacity="{(0.4 + ((rr * cc) % 5) / 10):.1f}"')
        elif i % 12 == 5:
            b += ring(gx + 48, gy + 30, 26, accent, "#FFE4D6", 0.72, 9)
            b += t(gx + 48, gy + 35, "72", 14, deep, 800, anchor="middle")
        elif i % 12 == 6:
            for k, (dx, dy, rd) in enumerate([(20, 30, 12), (54, 20, 8), (84, 38, 15), (124, 24, 9), (150, 44, 7)]):
                b += c(gx + dx, gy + dy, rd, accent if k % 2 else tint, None, 1, ' opacity="0.75"')
        elif i % 12 == 7:
            for k in range(8):
                up = k % 3 != 1
                y0 = gy + 12 + (k * 7) % 20
                col = "#20B878" if up else accent
                b += line(gx + 10 + k * 19, y0, gx + 10 + k * 19, y0 + 32, col, 2)
                b += r(gx + 5 + k * 19, y0 + (4 if up else 14), 10, 14, 2, col)
        elif i % 12 == 8:
            import math
            pts = []
            for k in range(6):
                ang = -math.pi / 2 + k * math.pi / 3
                rr = 28 if k % 2 == 0 else 20
                pts.append(f"{gx + 48 + rr * math.cos(ang):.1f},{gy + 30 + rr * math.sin(ang):.1f}")
            b += f'<polygon points="{" ".join(pts)}" fill="{tint}" fill-opacity="0.55" stroke="{accent}" stroke-width="2.6"/>'
        elif i % 12 == 9:
            for k, w in enumerate([110, 88, 70, 52, 34]):
                b += r(gx + 60 - k * 10, gy + 6 + k * 10, w, 7, 3.5, [accent, "#F57C00", "#FFD43B", "#20B878", tint][k])
                b += t(gx + 60 - k * 10 - 6, gy + 12 + k * 10, str(k + 1), 8, ink_c, 700, anchor="end")
        elif i % 12 == 10:
            b += f'<path d="M{gx},{gy + 20} C{gx + 30},{gy + 4} {gx + 44},{gy + 50} {gx + 74},{gy + 30} S{gx + 118},{gy + 12} {gx + 156},{gy + 34} L{gx + 156},{gy + 56} L{gx},{gy + 56} Z" fill="{tint}" fill-opacity="0.7"/>'
            b += f'<path d="M{gx},{gy + 32} C{gx + 30},{gy + 20} {gx + 54},{gy + 56} {gx + 84},{gy + 40} S{gx + 124},{gy + 26} {gx + 156},{gy + 44}" fill="none" stroke="{accent}" stroke-width="3"/>'
        else:
            for k, (dx, dy) in enumerate([(16, 40), (38, 22), (60, 44), (84, 16), (104, 34), (130, 26), (148, 46)]):
                b += c(gx + dx, gy + dy, 5, accent if k % 2 else tint)
    return svg(b, bg)


# ─────────────────────────────────────────────────────────────
# 09 flight — 항공 예약 대시보드 (Olive Luxe + gold)
# ─────────────────────────────────────────────────────────────
def thumb_flight():
    bg, deep, ink_c, accent, tint, surf = "#F5FAE6", "#2B3A0A", "#4D6B17", "#7A9F2A", "#B4D658", "#D9EC9A"
    gold = "#C9A53A"
    b = ""
    # 상단 검색 바
    b += r(28, 24, 904, 50, 25, "#FFFFFF", "#E2ECC6")
    b += t(52, 54, "From London LHR   ⇄   Mumbai BOM", 12, deep, 700)
    b += t(360, 54, "18 DEC 2026", 11, ink_c, 600)
    b += t(490, 54, "2 TRAVELLERS", 11, ink_c, 600)
    b += r(780, 32, 134, 34, 17, gold)
    b += t(847, 54, "SEARCH", 11, "#FFFFFF", 800, anchor="middle")
    # 사이드바
    b += r(28, 90, 150, 426, 18, "#FFFFFF", "#E2ECC6")
    b += c(58, 122, 14, surf)
    b += t(80, 120, "Leila Haddad", 10.5, deep, 700)
    b += t(80, 134, "GOLD · 87%", 9, "#7A8A50", 600)
    for i, lab in enumerate(["DASHBOARD", "FLIGHTS", "WALLET", "REPORTS", "SETTINGS"]):
        y = 166 + i * 34
        if i == 0:
            b += r(40, y - 16, 126, 26, 13, "#FFFFFF", "#B4D658", 1)
        b += t(52, y + 1, lab, 9.5, deep if i == 0 else "#7A8A50", 700 if i == 0 else 500)
    # 히어로 NEXT FLIGHT
    b += r(190, 90, 470, 250, 22, deep)
    b += t(214, 118, "NEXT FLIGHT", 10.5, tint, 700, ls="1.6")
    # 점 세계지도 (추상 점 격자)
    for yy in range(6):
        for xx in range(15):
            if (xx * 3 + yy * 5) % 7 not in (0, 3):
                b += c(228 + xx * 26, 150 + yy * 18, 2.2, "#8FA36A")
    b += f'<path d="M300,200 C380,120 470,140 560,180" fill="none" stroke="{gold}" stroke-width="2.4" stroke-dasharray="6 4"/>'
    b += c(300, 200, 5, "#FFFFFF")
    b += c(560, 180, 5, gold)
    b += t(430, 256, "18 DAYS TO GO", 30, "#FFFFFF", 800, anchor="middle")
    b += t(430, 280, "Solenne Air", 11, "#B4D658", 600, anchor="middle")
    # 스테퍼
    for i, lab in enumerate(["Booked", "Check-in", "Boarding", "Landed"]):
        x = 240 + i * 108
        b += c(x, 306, 5, gold if i == 0 else "#6B7F3A")
        b += t(x, 326, lab, 8.5, "#C9D9A0", 600, anchor="middle")
    # 2×2 KPI
    kpis = [("WALLET", "£2,481.72", "+ live"), ("MILES 2026", "32,169", "▲ 24%"), ("FLIGHTS", "17", "34 since joined"), ("CO₂ THIS YEAR", "7.6 t", "live")]
    for i, (k, v, d) in enumerate(kpis):
        x, y = 676 + (i % 2) * 126, 90 + (i // 2) * 126
        b += r(x, y, 118, 116, 16, "#FFFFFF", "#E2ECC6")
        b += t(x + 10, y + 22, k, 8.5, "#7A8A50", 700, ls="0.6")
        b += t(x + 10, y + 56, v, 18, deep, 800)
        b += t(x + 10, y + 80, d, 9, accent, 700)
        for s in range(6):
            b += r(x + 10 + s * 15, y + 96 - (s % 3) * 4, 10, 12 + (s % 3) * 4, 3, tint)
    # APPEARANCE 패널
    b += r(190, 356, 722, 160, 20, "#FFFFFF", "#E2ECC6")
    b += t(214, 386, "APPEARANCE — Make Aviro yours: theme, colours, shape and motion", 12, deep, 800)
    b += r(214, 400, 120, 26, 13, "#F1F6E2")
    b += t(228, 418, "Light   Dark   System", 8.5, ink_c, 600)
    for i, (nm, col) in enumerate([("Brass & Pine", gold), ("Harbour", "#2F6E8E"), ("Terracotta", "#B85C3A"), ("Runway", "#3A3A3A"), ("Lagoon", "#1E8E8A")]):
        x = 360 + i * 104
        b += r(x, 398, 96, 30, 15, "#F7FAEF" if i == 0 else "#FFFFFF", "#B4D658" if i == 0 else "#E2ECC6")
        b += c(x + 16, 413, 7, col)
        b += c(x + 26, 413, 7, deep, "#FFFFFF", 1.5)
        b += t(x + 38, 416, nm, 8.3, deep, 700 if i == 0 else 500)
    # Primary/Secondary/Tint + preview
    b += t(214, 458, "Primary #d5a42c", 10.5, deep, 800)
    b += t(214, 476, "Buttons, active icons, focus ring", 8.5, "#7A8A50", 500)
    b += t(404, 458, "Secondary #405b53", 10.5, deep, 800)
    b += t(404, 476, "Sidebar, route panel, selected tabs", 8.5, "#7A8A50", 500)
    b += t(594, 458, "Tint #e8e8e5", 10.5, deep, 800)
    b += t(594, 476, "The page's hue", 8.5, "#7A8A50", 500)
    b += r(730, 398, 166, 104, 14, "#F7FAEF", "#B4D658")
    b += t(742, 418, "PREVIEW — live tokens", 8.5, ink_c, 700)
    b += t(742, 442, "LHR → BOM", 14, deep, 800)
    b += r(742, 452, 54, 18, 9, "#B4D658")
    b += r(802, 452, 46, 18, 9, "#FFFFFF", "#B4D658", 1)
    b += r(742, 478, 138, 14, 7, gold)
    return svg(b, bg)


# ─────────────────────────────────────────────────────────────
# 10 glassdash — 유리 패널 대시보드 (Olive Luxe · dark + glass)
# ─────────────────────────────────────────────────────────────
def thumb_glassdash():
    bg, deep, ink_c, accent, tint, surf = "#2B3A0A", "#4D6B17", "#7A9F2A", "#B4D658", "#D9EC9A", "#F5FAE6"
    b = ""
    b += f'<defs><linearGradient id="vine" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0E2208"/><stop offset="0.5" stop-color="#24501C"/><stop offset="1" stop-color="#0A1606"/></linearGradient>' \
         f'<linearGradient id="gpanel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF" stop-opacity="0.26"/><stop offset="1" stop-color="#FFFFFF" stop-opacity="0.08"/></linearGradient></defs>'
    b += r(0, 0, 960, 540, 0, "url(#vine)")
    # 포도밭 줄 (추상)
    for i in range(9):
        y0 = 120 + i * 44
        b += f'<path d="M-20,{y0} C240,{y0 - 26} 640,{y0 + 30} 980,{y0 - 10}" fill="none" stroke="#3F6B2A" stroke-width="14" opacity="0.5"/>'
    # 왼쪽 내비 유리 패널
    b += r(20, 26, 150, 300, 20, "url(#gpanel)", "#FFFFFF", 1.2, ' stroke-opacity="0.4"')
    b += t(42, 60, "Vinora.", 20, "#FFFFFF", 800)
    for i, lab in enumerate(["Overview", "Blocks", "Ripeness", "Harvest", "Insights"]):
        y = 92 + i * 40
        if i == 2:
            b += r(34, y - 20, 122, 30, 15, accent)
        b += t(48, y, lab, 11, deep if i == 2 else "#E8F2D0", 700 if i == 2 else 500)
    # 검색 필
    b += r(190, 26, 300, 36, 18, "url(#gpanel)", "#FFFFFF", 1.1, ' stroke-opacity="0.4"')
    b += t(206, 49, "Search blocks, rows, varietals…", 11, "#DDEBC0", 500)
    # 지도 핀
    pins = [(300, 210, "Block 03 · Ripely"), (520, 150, "Winery · Cellar 68%"), (650, 260, "Block 05"), (420, 330, "Block 04 · Ready")]
    for x, y, lab in pins:
        b += r(x, y, 132 if len(lab) > 14 else 84, 28, 14, accent)
        b += t(x + 12, y + 18, lab, 10, deep, 800)
    # 도넛 유리 카드
    b += r(190, 318, 360, 196, 20, "url(#gpanel)", "#FFFFFF", 1.2, ' stroke-opacity="0.4"')
    b += t(210, 348, "Varietal Mix", 13, "#FFFFFF", 800)
    b += ring(300, 424, 52, accent, "rgba(255,255,255,0.16)", 0.62, 14)
    b += ring(300, 424, 36, "#6FD6C8", "rgba(255,255,255,0.10)", 0.45, 10)
    b += ring(300, 424, 20, "#FFFFFF", "none", 1, 7)
    b += t(300, 430, "86", 20, "#FFFFFF", 800, anchor="middle")
    b += t(300, 448, "HECTARES", 7.5, "#DDEBC0", 700, anchor="middle", ls="1")
    for i, (nm, pct, col) in enumerate([("Cabernet", "48%", accent), ("Merlot", "32%", "#6FD6C8"), ("Chardonnay", "20%", "#FFFFFF")]):
        y = 392 + i * 30
        b += c(388, y, 6, col)
        b += t(402, y + 4, f"{nm}  {pct}", 11, "#E8F2D0", 600)
    # 막대 차트 유리 카드
    b += r(570, 318, 350, 196, 20, "url(#gpanel)", "#FFFFFF", 1.2, ' stroke-opacity="0.4"')
    b += t(592, 348, "Harvest Forecast", 13, "#FFFFFF", 800)
    b += t(904, 348, "tons · next 12", 9, "#DDEBC0", 500, anchor="end")
    hs = [64, 58, 46, 22, 14, 10, 12, 18, 26, 34, 44, 40]
    for i, h in enumerate(hs):
        b += r(594 + i * 26, 490 - h, 16, h, 5, accent if i < 3 else "rgba(255,255,255,0.35)")
    b += line(592, 490, 906, 490, "rgba(255,255,255,0.35)", 1)
    b += t(20, 522, "사진은 배경, 데이터는 유리 위 — 반투명 패널 · 1px 흰 테두리 · 강조 알약 핀", 11, "#DDEBC0", 600)
    return svg(b, bg)


# ─────────────────────────────────────────────────────────────
# hero — Glacier Blue 6단 램프 + 결정 대기열 + 진행 링 (16:9)
# ─────────────────────────────────────────────────────────────
def hero():
    bg, deep, ink_c, accent, tint, surf = "#EAF6FF", "#0A1F44", "#0D3E7C", "#1579E6", "#5BAFF9", "#B9DEFF"
    b = ""
    b += f'<rect x="0" y="0" width="960" height="540" fill="{bg}"/>'
    # 왼쪽 내비
    b += r(24, 24, 150, 492, 20, deep)
    b += t(46, 60, "UIDASH", 17, "#FFFFFF", 800, ls="1.4")
    for i, lab in enumerate(["Overview", "Queues", "Charts", "Palette", "Motion"]):
        y = 100 + i * 40
        if i == 0:
            b += r(38, y - 20, 122, 30, 15, accent)
        b += t(52, y, lab, 11, "#FFFFFF" if i == 0 else surf, 700 if i == 0 else 500)
    b += t(46, 492, "22 palettes · 10 UIs", 9, surf, 600)
    # 히어로 숫자
    b += t(200, 72, "Runs today", 12, ink_c, 700, ls="1.2")
    b += t(198, 148, "340", 76, deep, 800)
    b += r(360, 104, 150, 30, 15, "#D4FC58")
    b += t(374, 124, "↑ 20.4% vs last Wed", 11, deep, 700)
    # 도트 히스토그램
    import random
    random.seed(4)
    for i in range(22):
        for row in range(random.randint(1, 4)):
            b += c(204 + i * 20, 196 - row * 13, 4.2, accent if i < 20 else "#C62828")
    # KPI 작은 카드 3개
    for i, (k, v) in enumerate([("Success rate", "99.4%"), ("Median run", "4.1s"), ("Peak", "09:00")]):
        x = 200 + i * 152
        b += r(x, 218, 140, 64, 14, "#FFFFFF", surf, 1.2)
        b += t(x + 14, 240, k, 9.5, accent, 700)
        b += t(x + 14, 268, v, 20, deep, 800)
    # 결정 대기열 카드
    b += r(656, 40, 280, 460, 22, "#FFFFFF", surf, 1.4)
    b += t(678, 78, "Needs you", 17, deep, 800)
    b += r(848, 56, 34, 28, 14, accent)
    b += t(865, 75, "3", 15, "#FFFFFF", 800, anchor="middle")
    rows = [("AR-214", "Approve refund", "12m"), ("AR-219", "Publish post", "8m"), ("AR-221", "Invite guest", "3m")]
    for i, (code, title, ago) in enumerate(rows):
        y = 102 + i * 104
        b += r(672, y, 248, 92, 14, bg, surf, 1.2)
        b += t(686, y + 24, code, 10, accent, 700, ls="1")
        b += t(686, y + 44, title, 12.5, deep, 700)
        b += t(906, y + 24, ago, 10, accent, 600, anchor="end")
        b += r(686, y + 56, 100, 26, 13, deep)
        b += t(736, y + 73, "Approve", 10, "#FFFFFF", 700, anchor="middle")
        b += r(794, y + 56, 98, 26, 13, "none", surf, 1.2)
        b += t(843, y + 73, "Decline", 10, ink_c, 700, anchor="middle")
    b += t(678, 482, "↵ approve  ·  Esc decline", 10, ink_c, 600)
    # 진행 링 + 차트 타일 (왼쪽 아래)
    b += r(200, 302, 436, 198, 22, "#FFFFFF", surf, 1.4)
    b += ring(262, 400, 46, accent, surf, 0.78, 9)
    b += t(262, 408, "78%", 20, deep, 800, anchor="middle")
    b += t(330, 356, "Softest OTP ring", 13, deep, 800)
    b += t(330, 380, "6 boxes · 3×4 keypad · shake · check", 10, accent, 600)
    for k in range(6):
        on = k < 4
        b += r(330 + k * 46, 402, 38, 48, 12, bg if not on else "#FFFFFF", accent if on else surf, 1.6 if on else 1.2)
        if k < 3:
            b += t(349 + k * 46, 432, str([7, 3, 9][k]), 20, deep, 800, anchor="middle")
    b += t(330, 480, "Palette: Glacier Blue 6단 램프", 10, ink_c, 700)
    # 6단 램프 스트립
    ramp = ["#0A1F44", "#0D3E7C", "#1579E6", "#5BAFF9", "#B9DEFF", "#EAF6FF"]
    for i, col in enumerate(ramp):
        b += r(24 + 0, 0, 0, 0, 0, col)
    for i, col in enumerate(ramp):
        b += r(200 + i * 46, 344, 0, 0, 0, col)
    # 상단 램프 미니 바 (히어로 상단 여백)
    for i, col in enumerate(ramp):
        b += r(656 + i * 46, 16, 46, 10, 5, col)
    return svg(b, bg)


THUMBS = {
    "queue.svg": thumb_queue,
    "timing.svg": thumb_timing,
    "otp.svg": thumb_otp,
    "softlogin.svg": thumb_softlogin,
    "liquidglass.svg": thumb_liquidglass,
    "liquidform.svg": thumb_liquidform,
    "gotabs.svg": thumb_gotabs,
    "charts.svg": thumb_charts,
    "flight.svg": thumb_flight,
    "glassdash.svg": thumb_glassdash,
    "hero.svg": hero,
}


def main():
    for name, fn in THUMBS.items():
        (OUT / name).write_text(fn(), encoding="utf-8")
        print("wrote", OUT / name, (OUT / name).stat().st_size)


if __name__ == "__main__":
    main()
