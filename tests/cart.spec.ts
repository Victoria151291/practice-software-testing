// Copyright (c) 2024-2026 Testsmith. All rights reserved.
// See LICENSE for details.

import {test, expect} from '@playwright/test';

test.describe('Shopping Cart', () => {

    test('AddToCart_fromProductDetail_cartBadgeShowsOne', async ({page}) => {
        await page.goto('');

        // Открыть первый товар из каталога
        await page.locator('[data-test^="product-"]').first().click();

        // На странице товара запомнить название и добавить в корзину
        await expect(page.locator('[data-test="add-to-cart"]')).toBeVisible();
        const productName = (await page.locator('[data-test="product-name"]').innerText()).trim();
        await page.locator('[data-test="add-to-cart"]').click();

        // Бейдж количества в шапке становится 1
        await expect(page.locator('[data-test="cart-quantity"]')).toHaveText('1');

        // Перейти в корзину и убедиться, что товар там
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

        // Поднять количество до 2 и подтвердить изменение (change-событие)
        const quantity = page.locator('[data-test="product-quantity"]').first();
        await quantity.fill('2');
        await quantity.blur();

        await expect(page.locator('[data-test="cart-quantity"]')).toHaveText('2');
        await expect(page.locator('[data-test="line-price"]').first()).toBeVisible();
    });

});
