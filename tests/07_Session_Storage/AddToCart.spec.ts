import { test, expect } from '@playwright/test';

test('Add to cart', async ({ page }) => {
  await page.goto('https://bstackdemo.com/');

  const addToCartButton = page.locator(
    "xpath=//div[@id='__next']/div/div/main/div[2]/div[3]/div[4]",
  );
  await expect(addToCartButton).toBeVisible();

  await page.waitForTimeout(3000);
  await addToCartButton.click();
});