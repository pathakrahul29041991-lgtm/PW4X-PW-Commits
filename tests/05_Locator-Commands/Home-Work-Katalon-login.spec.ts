import {test, expect} from '@playwright/test'

test("Launch and Login Katalon Page", async ({page})=>{

    await page.goto('https://katalon-demo-cura.herokuapp.com/');

    await page.waitForTimeout(1000);

    page.locator('#btn-make-appointment').click();

    await page.waitForTimeout(1000);

    page.locator('#txt-username').fill('John Doe');

    await page.waitForTimeout(1000);

    page.locator('#txt-password').fill('ThisIsNotAPassword');

    await page.waitForTimeout(1000);

    page.locator('#btn-login').click();

    await page.waitForTimeout(1000);

    await expect(page.getByRole('heading', { name: 'Make Appointment', exact: true })).toBeVisible();

});