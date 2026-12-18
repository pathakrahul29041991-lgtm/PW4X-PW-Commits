import { test as setup, expect } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('Authenticate', async ({ page }) => {
  await page.goto('https://bstackdemo.com/signin');

  await page.locator('#username').click();
  await page.getByText('demouser', { exact: true }).click();

  await page.locator('#password').click();
  await page.getByText('testingisfun99', { exact: true }).click();

  await page.getByRole('button', { name: 'Log In' }).click();
  await expect(
    page.locator('xpath=//*[@id="__next"]/div/div/main/div[2]/div[1]'),
  ).toBeVisible();

  await page.context().storageState({ path: authFile });
});