// Copyright (c) 2024-2026 Testsmith. All rights reserved.
// See LICENSE for details.

import {test, expect} from '@playwright/test';

test.describe('Login Feature', () => {

    test('Login_withValidUserCredentials_dasboardIsDisplayed', async ({page}) => {
        await page.goto('');

        await page.locator('[data-test="nav-sign-in"]').click();

        await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');
        await page.locator('[data-test="password"]').fill('welcome01');
        await page.locator('[data-test="login-submit"]').click();

        await expect(page.locator('[data-test="page-title"]')).toContainText('My account');
    });

    test('Login_withInvalidCredentials_errorIsShown', async ({page}) => {
        await page.goto('');

        await page.locator('[data-test="nav-sign-in"]').click();

        await page.locator('[data-test="email"]').fill('customer@practicesoftwaretesting.com');
        await page.locator('[data-test="password"]').fill('wrongpassword123');
        await page.locator('[data-test="login-submit"]').click();

        // Wrong credentials show an inline error and keep us on the login page
        await expect(page.locator('[data-test="login-error"]')).toBeVisible();
        await expect(page.locator('[data-test="login-error"]')).toContainText('Invalid email or password');
        await expect(page).toHaveURL(/\/auth\/login/);
    });

});