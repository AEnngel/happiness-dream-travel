#!/usr/bin/env python3
"""김몽’s 여행기 정적 사이트 빌드 — src/ 조각을 index.html로 합칩니다."""
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent
SRC = ROOT / "src"

CHAPTERS = [
    ("home", "🏠", "홈", "김몽’s 여행기", "#2f6b5f"),
    ("ch1", "🇨🇳", "중국", "챕터 1 · 다음 중국 여행 가이드", "#c94f43"),
    ("ch2", "🥟", "상하이", "챕터 2 · 상하이 3박 4일 기록과 중국어", "#c07a33"),
    ("ch3", "🇰🇿", "카자흐스탄", "챕터 3 · 2027 카자흐스탄 알마티·아스타나", "#2f8fa4"),
    ("ch4", "🎨", "현대미술", "챕터 4 · 2027 유럽 4대 현대미술 투어", "#7257c0"),
    ("ch5", "🌊", "남유럽 50일", "챕터 5 · 남유럽 4개국 50일", "#2a76ad"),
    ("ch6", "🎟️", "박람회·출국", "챕터 6 · 2027 박람회와 출국 준비", "#b4517b"),
    ("ch7", "✨", "위시", "챕터 7 · 가고 싶은 곳 · 위시리스트", "#b8862f"),
    ("ch8", "🇵🇹🇪🇸", "포르투갈·스페인", "챕터 8 · 포르투갈·스페인 10일", "#a8492e"),
    ("ch9", "🍽️", "국내 맛집", "챕터 9 · 국내 맛집 118곳 — 서울·대전·부산·수원·파주·전주·창원·강릉·구미", "#c2703a"),
    ("ch10", "🦘", "서호주 퍼스", "챕터 10 · 서호주 퍼스 10박 11일", "#5c7f42"),
    ("ch11", "🇹🇼", "대만", "챕터 11 · 대만 — 가오슝과 지역별 로컬 여행", "#2f7d7a"),
    ("ch12", "🇻🇳", "나트랑", "챕터 12 · 나트랑·깜란 리조트 5곳", "#1f8a70"),
]


def chips_html() -> str:
    out = []
    for i, (cid, emoji, short, _title, acc) in enumerate(CHAPTERS):
        sel = "true" if cid == "home" else "false"
        num = "" if cid == "home" else f'<span class="n">{i:02d}</span>'
        out.append(
            f'    <button class="chip" type="button" role="tab" aria-selected="{sel}" '
            f'data-target="{cid}">{num}'
            f'<span class="e">{emoji}</span>{short}</button>'
        )
    return "\n".join(out)


def main() -> None:
    tpl = (SRC / "template.html").read_text(encoding="utf-8")
    body = []
    for cid, emoji, _short, title, acc in CHAPTERS:
        path = SRC / "chapters" / f"{cid}.html"
        inner = path.read_text(encoding="utf-8").strip()
        body.append(
            f'<section class="chapter" id="{cid}" data-title="{title}" '
            f'data-emoji="{emoji}" style="--acc:{acc}">\n{inner}\n</section>'
        )
    html = tpl.replace("{{CHIPS}}", chips_html()).replace("{{CHAPTERS}}", "\n\n".join(body))
    html = re.sub(r"\n{3,}", "\n\n", html)
    (ROOT / "index.html").write_text(html, encoding="utf-8")

    assets = ROOT / "assets"
    assets.mkdir(exist_ok=True)
    for p in (SRC / "assets").rglob("*"):
        if p.is_file():
            dst = assets / p.relative_to(SRC / "assets")
            dst.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(p, dst)
    print(f"built index.html ({len(html):,} bytes)")


if __name__ == "__main__":
    main()
