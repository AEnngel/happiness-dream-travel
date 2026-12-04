#!/usr/bin/env python3
"""꿈의 여행 — 배포된 라이브 사이트 390px 검증 · 스크린샷."""
import os
from playwright.sync_api import sync_playwright

URL = "https://aenngel.github.io/happiness-dream-travel/"
OUT = "/workspace/downloads/"

with sync_playwright() as p:
    b = p.chromium.launch(args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 390, "height": 844}, device_scale_factor=2)
    errs = []
    pg.on("pageerror", lambda e: errs.append(str(e)))
    pg.goto(URL, wait_until="networkidle")
    pg.wait_for_timeout(800)

    print("title:", pg.title())
    print("chips:", pg.eval_on_selector_all(".chip", "els=>els.map(e=>e.textContent.trim())"))
    print("hero meta:", pg.eval_on_selector_all("#home .meta span", "els=>els.map(e=>e.textContent.trim())"))
    print("home cards:", pg.eval_on_selector_all(".hcard .t", "els=>els.map(e=>e.textContent.trim())"))
    print("overflow home:", pg.evaluate("[document.documentElement.scrollWidth, window.innerWidth]"))
    pg.screenshot(path=OUT + "꿈의여행_390_홈_7챕터.png")
    pg.evaluate("document.getElementById('home-chapters').scrollIntoView()")
    pg.wait_for_timeout(300)
    pg.screenshot(path=OUT + "꿈의여행_390_홈_챕터카드.png")

    pg.click('.chip[data-target="ch7"]')
    pg.wait_for_timeout(600)
    print("hash:", pg.evaluate("location.hash"), "| doc title:", pg.title())
    print("ch7 toc:", pg.eval_on_selector_all("#ch7 .toc ol li", "els=>els.map(e=>e.textContent.trim())"))
    print("ch7 visible:", pg.is_visible("#ch7"))
    pg.screenshot(path=OUT + "꿈의여행_390_위시_top.png")

    pg.evaluate("document.getElementById('c7-2').scrollIntoView()")
    pg.wait_for_timeout(400)
    pg.screenshot(path=OUT + "꿈의여행_390_위시_핀란드.png")

    pg.evaluate("document.getElementById('c7-3').scrollIntoView()")
    pg.wait_for_timeout(400)
    pg.screenshot(path=OUT + "꿈의여행_390_위시_핀란드2.png")

    pg.evaluate("document.getElementById('c7-5').scrollIntoView()")
    pg.wait_for_timeout(400)
    pg.screenshot(path=OUT + "꿈의여행_390_위시_일본.png")

    pg.evaluate("document.getElementById('c7-6').scrollIntoView()")
    pg.wait_for_timeout(300)
    n = pg.eval_on_selector_all("#ch7 .checklist input", "els=>els.length")
    print("ch7 checkboxes:", n, "| progress:", pg.inner_text("#ch7 [data-prog] .lab"))
    print("overflow ch7:", pg.evaluate("[document.documentElement.scrollWidth, window.innerWidth]"))
    pg.locator("#ch7 .checklist label").nth(8).click()
    pg.wait_for_timeout(300)
    print("after 1 check:", pg.inner_text("#ch7 [data-prog] .lab"))
    pg.screenshot(path=OUT + "꿈의여행_390_위시_체크리스트.png")
    pg.locator("#ch7 .checklist label").nth(8).click()  # 원상 복구

    pg.click("#searchBtn")
    pg.fill("#searchInput", "핀란드")
    pg.wait_for_timeout(400)
    print("search:", pg.eval_on_selector_all("#searchRes button", "els=>els.map(e=>e.textContent.trim()).slice(0,4)"))
    pg.screenshot(path=OUT + "꿈의여행_390_검색_핀란드.png")

    print("page errors:", errs)
    b.close()

print("files:", sorted(f for f in os.listdir(OUT) if f.startswith("꿈의여행_390")))
