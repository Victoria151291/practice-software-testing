// Copyright (c) 2024-2026 Testsmith. All rights reserved.
// See LICENSE for details.

import {test, expect} from '@playwright/test';
import {faker} from '@faker-js/faker';

test.describe('Registration', () => {

    test('Register_withValidUniqueData_redirectsToLogin', async ({page}) => {
        // Unique data per run so the test never collides with an existing account.
        const email = `qa.${faker.string.alphanumeric(12).toLowerCase()}@example.com`;
        // Random password meeting the complexity rules; being random keeps it out
        // of the breach list the site checks against.
        const password = `${faker.string.alpha({length: 6, casing: 'lower'})}`
            + `${faker.string.alpha({length: 2, casing: 'upper'})}`
            + `${faker.number.int({min: 100, max: 999})}!`;

        await page.goto('/auth/register');

        await page.locator('[data-test="first-name"]').fill(faker.person.firstName());
        await page.locator('[data-test="last-name"]').fill(faker.person.lastName());
        await page.locator('[data-test="dob"]').fill('1990-01-15');

        // Country + postcode + house number trigger a postcode lookup that
        // auto-fills street/city/state; we still fill them as a fallback.
        await page.locator('[data-test="country"]').selectOption('Australia');
        await page.locator('[data-test="postal_code"]').fill('2000');
        await page.locator('[data-test="house_number"]').fill('42');
        await page.locator('[data-test="street"]').fill(faker.location.streetAddress());
        await page.locator('[data-test="city"]').fill(faker.location.city());
        await page.locator('[data-test="state"]').fill(faker.location.state());

        await page.locator('[data-test="phone"]').fill('0123456789');
        await page.locator('[data-test="email"]').fill(email);
        await page.locator('[data-test="password"]').fill(password);

        await page.locator('[data-test="register-submit"]').click();

        // On success the app redirects to the login page.
        await expect(page).toHaveURL(/\/auth\/login/);
    });

});
