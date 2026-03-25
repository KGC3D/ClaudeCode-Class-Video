import { test, expect } from "@playwright/test";
import path from "path";

test("Capture CodexBar Auth Flow Graph", async ({ page }) => {
  const filePath = path.resolve(__dirname, "../codexbar-auth-graph.html");
  await page.goto(`file://${filePath}`);

  // Wait for the page to fully render
  await page.waitForLoadState("networkidle");

  // Set viewport wide enough for the full layout
  await page.setViewportSize({ width: 1500, height: 2400 });

  // Screenshot the full page
  await page.screenshot({
    path: "codexbar-auth-flow.png",
    fullPage: true,
  });

  // Verify the key sections are visible
  await expect(page.locator("h1")).toContainText("CodexBar");
  await expect(page.locator(".provider-col.claude h2")).toContainText("Claude Code");
  await expect(page.locator(".provider-col.codex h2")).toContainText("OpenAI Codex");
  await expect(page.locator(".shared-layer h2")).toContainText("Shared Infrastructure");
});
