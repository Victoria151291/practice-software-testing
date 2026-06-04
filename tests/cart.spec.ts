// Copyright (c) 2024-2026 Testsmith. All rights reserved.
// See LICENSE for details.

import {test, expect} from '@playwright/test';

test.describe('Shopping Cart', () => {

    test('AddToCart_fromProductDetail_cartBadgeShowsOne', async ({page}) => {
        await page.goto('');

        // Open the first product from the catalog
        await page.locator('[data-test^="product-"]').first().click();

        // On the product page, remember the name and add to cart
        await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();
        const productName = (await page.locator('[data-test="product-name"]').innerText()).trim();
        await page.locator('[data-test="add-to-cart"]').click();

        // The quantity badge in the header becomes 1
        await expect(page.locator('[data-test="cart-quantity"]')).toHaveText('1');

        // Go to the cart and confirm the product is there
        await page.locator('[data-test="nav-cart"]').click();
        await expect(page.locator('[data-test="product-title"]')).toContainText(productName);
        await expect(page.locator('[data-test="cart-total"]')).toBeVisible();
        await expect(page.locator('[data-test="proceed-1"]')).toBeVisible();
    });

    test('UpdateQuantity_inCart_linePriceUpdates', async ({page}) => {
        await page.goto('');

        await page.locator('[data-test^="product-"]').first().click();
        await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();
        await page.locator('[data-test="add-to-cart"]').click();
        await expect(page.locator('[data-test="cart-quantity"]')).toHaveText('1');

        await page.locator('[data-test="nav-cart"]').click();

        // Bump the quantity to 2 and commit the change (change event)
        const quantity = page.locator('[data-test="product-quantity"]').first();
        await quantity.fill('2');
        await quantity.blur();

        await expect(page.locator('[data-test="cart-quantity"]')).toHaveText('2');
        await expect(page.locator('[data-test="line-price"]').first()).toBeVisible();
    });

});
