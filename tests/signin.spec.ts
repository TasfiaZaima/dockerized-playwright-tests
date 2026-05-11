import { test, expect } from "@playwright/test";


test("Opens Homepage of AiAxio and Signs In", async ({ page }) => {
    await page.goto("https://aiaxio.com/");

    // Expect a title "to contain" a substring.
    await expect(page).toHaveTitle(/AIAXIO - AI Matched To Your Need/);
    await page.getByRole("button", { name: "Sign In" }).click();
    await page.getByTestId('email-input').fill('tawoma1083@ametitas.com');
    await page.getByTestId('password-input').fill('You123!@@@');
    await page.getByTestId('submit-button').click();
    await page.waitForTimeout(5000);
});



