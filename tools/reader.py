"""检查一屏读图、答题和翻页。运行前安装 Playwright 和 Chromium。"""
from pathlib import Path

from playwright.sync_api import sync_playwright

home = (Path(__file__).resolve().parents[1] / "index.html").as_uri()


def check(page, stage):
    fits = page.evaluate("""() => {
      const rect = sel => document.querySelector(sel).getBoundingClientRect();
      const lead = rect('.lead'), art = rect('.experiment'), nav = rect('.turn');
      const book = rect('.paperbook'), print = rect('.print'), value = rect('.readout');
      const panel = document.querySelector('.block:not([hidden])');
      return document.documentElement.scrollWidth <= innerWidth && nav.bottom <= innerHeight + 1
        && (panel ? panel.scrollHeight <= panel.clientHeight + 1 :
          print.width >= 75 && (lead.right <= art.left || lead.bottom <= art.top)
          && (!value.width || print.bottom <= value.top || print.right <= value.left)
          && book.width > 3 * book.height && book.height > 0 && book.top > art.top
          && Math.max(lead.bottom, art.bottom, book.bottom) <= nav.top + 1);
    }""")
    assert fits, f"{page.url.split('#')[-1]} {page.viewport_size} {stage} 版面异常，请检查插画与读数、平放书页的倾角和翻页栏间距"


with sync_playwright() as pw:
    browser = pw.chromium.launch()
    for width, height in [(375, 667), (1280, 720)]:
        page = browser.new_page(viewport=dict(width=width, height=height), reduced_motion="reduce")
        page.goto(home)
        for card in page.evaluate("CARDS.map(({id, correct}) => ({id, correct}))"):
            page.evaluate("id => location.hash = id", card["id"])
            page.wait_for_function("id => document.querySelector('#contents')?.value === id", arg=card["id"])
            check(page, "观察")
            steps = page.locator(".steps button")
            steps.nth(1).click()
            check(page, "讲解")
            steps.nth(2).click()
            page.locator(".reveal").nth(int(card["correct"] == 0)).click()
            check(page, "答错提示")
            page.locator(".show-answer").click()
            check(page, "查看答案")
        page.close()
    browser.close()
