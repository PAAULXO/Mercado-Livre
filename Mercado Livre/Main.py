from playwright.sync_api import sync_playwright

playwright = sync_playwright().start()

navegador = playwright.chromium.launch_persistent_context(
    user_data_dir="user_data",
    headless=False,
    slow_mo=500,
    viewport={"width": 1280, "height": 960}
)

pagina = navegador.new_page()
pagina.goto("https://www.mercadolivre.com.br")

pagina.locator("//input[@name='as_word']").fill("Tenis nike masculino")
pagina.keyboard.press("Enter")

pagina.wait_for_selector("input[data-testid='Minimum-price']")

pagina.locator("input[data-testid='Minimum-price']").fill("200")
pagina.locator("input[data-testid='Maximum-price']").fill("800")

pagina.locator("input[data-testid='Maximum-price']").locator("xpath=ancestor::form//button").click()

pagina.wait_for_load_state("networkidle")

pagina.evaluate("window.scrollTo(0,0)")

pagina.wait_for_selector("li.ui-search-layout__item")
pagina.locator("li.ui-search-layout__item").first.locator("a").first.click()

input("Pressione ENTER para fechar...")