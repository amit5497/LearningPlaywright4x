// Navigate to URL: https://app.thetestingacademy.com/playwright/multiple_element_filter
// Fill Email Address and Password and click on Login to Practice Account
// Identify the elements using CSS selector.

import {test, expect, Locator } from '@playwright/test';

test('Verify login through css', async({page}) =>{
    await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter');

    let inputEmail: Locator = page.locator("#email");
    await inputEmail.fill("amitkumar@gmail.com");
    let inputPassword: Locator = page.locator("#password");
    await inputPassword.fill("Password1");

    await page.locator('button[type="submit"]').click();
});