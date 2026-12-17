import { expect, test } from "@playwright/test";

const publicRoutes = [
  "/",
  "/about",
  "/services",
  "/services/web-application-development",
  "/services/mobile-application-development",
  "/services/custom-software-development",
  "/services/ai-and-machine-learning",
  "/services/iot-and-embedded-systems",
  "/services/saas-product-development",
  "/services/ui-ux-design",
  "/services/api-and-system-integration",
  "/services/cloud-deployment-and-maintenance",
  "/products",
  "/solutions",
  "/technologies",
  "/academy",
  "/insights",
  "/careers",
  "/contact",
  "/privacy-policy",
  "/terms-and-conditions",
];

test.describe("Website routes, accessibility, and SEO checks", () => {
  for (const route of publicRoutes) {
    test(`renders ${route} with HTTP 200 and valid heading hierarchy`, async ({
      page,
    }) => {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);

      const h1Count = await page.locator("h1").count();
      expect(h1Count).toBe(1);

      const h1Text = (await page.locator("h1").textContent())?.trim() ?? "";
      expect(h1Text.length).toBeGreaterThan(2);

      // Verify skip-to-content link exists
      const skipLink = page.locator('a[href="#main-content"]');
      await expect(skipLink).toHaveCount(1);

      // Verify confidential internal product concepts never leak publicly
      const bodyText = await page.locator("body").innerText();
      expect(bodyText.toLowerCase()).not.toContain("fitsync");
    });
  }

  test("returns 404 for unpublished product routes", async ({ page }) => {
    const response1 = await page.goto("/products/internal-concept-01");
    expect(response1?.status()).toBe(404);

    const response2 = await page.goto("/products/fitsync-ai");
    expect(response2?.status()).toBe(404);
  });

  test("supports Services dropdown open and Escape close on desktop", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto("/", { waitUntil: "networkidle" });

    const toggle = page.getByRole("button", { name: "Toggle Services menu" });
    await toggle.click();

    const dropdown = page.locator("#services-desktop-dropdown");
    await expect(dropdown).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dropdown).toBeHidden();
  });

  test("disables contact submission cleanly when email provider is not configured", async ({
    page,
  }) => {
    await page.goto("/contact");

    await expect(
      page.getByText("Online enquiry delivery is currently paused")
    ).toBeVisible();

    const submitButton = page.getByRole("button", {
      name: /Submissions Paused Until Configured/i,
    });
    await expect(submitButton).toBeDisabled();
  });

  test("serves robots.txt disallowing indexing by default and sets security headers", async ({
    request,
  }) => {
    const robotsRes = await request.get("/robots.txt");
    expect(robotsRes.status()).toBe(200);
    const robotsBody = await robotsRes.text();
    expect(robotsBody).toContain("Disallow: /");

    const homeRes = await request.get("/");
    expect(homeRes.headers()["x-content-type-options"]).toBe("nosniff");
    expect(homeRes.headers()["x-frame-options"]).toBe("DENY");
  });
});

test.describe("Responsive layout checks (no horizontal overflow)", () => {
  const viewports = [320, 375, 480, 768, 1024, 1280, 1440];

  for (const width of viewports) {
    test(`homepage has zero horizontal overflow at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/");

      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(hasOverflow).toBe(false);
    });
  }

  test("mobile navigation drawer opens and closes on 375px viewport", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    await page.getByRole("button", { name: "Open navigation menu" }).click();
    const drawer = page.getByRole("dialog", { name: "Site navigation" });
    await expect(drawer).toBeVisible();

    await page.getByRole("button", { name: "Close navigation menu" }).click();
    await expect(drawer).toBeHidden();
  });
});
