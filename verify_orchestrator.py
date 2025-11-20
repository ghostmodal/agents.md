from playwright.sync_api import Page, expect, sync_playwright
import time

def verify_orchestrator(page: Page):
    print("Navigating to home...")
    page.goto("http://localhost:3000")

    print("Clicking link...")
    link = page.get_by_text("Try Orchestrator")
    expect(link).to_be_visible()
    link.click()

    print("Waiting for URL...")
    expect(page).to_have_url("http://localhost:3000/orchestrator")

    print("Checking header...")
    # Check for specific elements on the new page
    expect(page.get_by_role("heading", name="Orchestrator")).to_be_visible()
    expect(page.get_by_text("Live Simulation")).to_be_visible()

    print("Checking columns...")
    expect(page.get_by_text("To Do", exact=False)).to_be_visible()
    expect(page.get_by_text("In Progress", exact=False)).to_be_visible()

    print("Waiting for simulation...")
    time.sleep(3)

    print("Taking screenshot...")
    page.screenshot(path="/home/jules/verification/orchestrator.png", full_page=True)

if __name__ == "__main__":
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        page = browser.new_page()
        try:
            verify_orchestrator(page)
            print("Verification successful!")
        except Exception as e:
            print(f"Verification failed: {e}")
            page.screenshot(path="/home/jules/verification/error.png")
        finally:
            browser.close()
