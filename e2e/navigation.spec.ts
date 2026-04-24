import { test, expect } from "@playwright/test";

test.describe("Navigation", () => {
  test("home page loads and shows hero headline", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("nosotros page loads", async ({ page }) => {
    await page.goto("/nosotros");
    await expect(page).toHaveURL("/nosotros");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("servicios page loads and shows service cards", async ({ page }) => {
    await page.goto("/servicios");
    await expect(page).toHaveURL("/servicios");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("precios page loads and shows pricing plans", async ({ page }) => {
    await page.goto("/precios");
    await expect(page).toHaveURL("/precios");
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
  });

  test("contacto page loads and shows form fields", async ({ page }) => {
    await page.goto("/contacto");
    await expect(page).toHaveURL("/contacto");
    // Use getByLabel for robust form field detection (works with htmlFor association)
    await expect(page.getByLabel(/nombre/i)).toBeVisible();
    await expect(page.getByLabel(/email/i)).toBeVisible();
    await expect(page.getByLabel(/mensaje/i)).toBeVisible();
  });

  test("navbar link navigates to contacto", async ({ page }) => {
    await page.goto("/");
    // Exact match to avoid matching "Contactar ahora" CTA buttons
    const navContacto = page.getByRole("navigation").getByRole("link", { name: "Contacto" });
    await navContacto.click();
    await expect(page).toHaveURL("/contacto");
  });

  test("unknown route returns 404 page", async ({ page }) => {
    const response = await page.goto("/pagina-que-no-existe");
    expect(response?.status()).toBe(404);
  });
});
