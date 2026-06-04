// Copyright (c) 2024-2026 Testsmith. All rights reserved.
// See LICENSE for details.

import {test, expect} from '@playwright/test';

test.describe('Product Catalog', () => {

    test('Catalog_whenHomePageOpened_productsAreDisplayed', async ({page}) => {
        await page.goto('');

        // Главная = каталог: карточки товаров имеют data-test="product-<id>"
        const products = page.locator('[data-test^="product-"]');
        await expect(products.first()).toBeVisible();
        expect(await products.count()).toBeGreaterThan(0);

        // У каждой карточки есть название и цена
        await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
        await expect(page.locator('[data-test="product-price"]').first()).toBeVisible();
    });

    test('Search_withMatchingTerm_resultsAreShown', async ({page}) => {
        await page.goto('');

        await page.locator('[data-test="search-query"]').fill('hammer');
        await page.locator('[data-test="search-submit"]').click();

        await expect(page.locator('[data-test="search-term"]')).toContainText('hammer');
        await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();
    });

    test('Search_withNonExistingTerm_noResultsIsShown', async ({page}) => {
        await page.goto('');

        await page.locator('[data-test="search-query"]').fill('zzzznonexistentproduct');
        await page.locator('[data-test="search-submit"]').click();

        // Сначала убедиться, что поиск выполнился (подпись с искомым словом),
        // затем дождаться блока "ничего не найдено" (рендерится после ответа API)
        await expect(page.locator('[data-test="search-term"]')).toContainText('zzzznonexistentproduct');
        await expect(page.locator('[data-test="no-results"]')).toBeVisible({timeout: 10000});
    });

    test('Sort_byPriceDescending_firstPriceIsNotLowerThanSecond', async ({page}) => {
        await page.goto('');
        await expect(page.locator('[data-test="product-name"]').first()).toBeVisible();

        await page.locator('[data-test="sort"]').selectOption('price,desc');

        // Дождаться перерисовки списка после сортировки
        await expect(page.locator('[data-test="product-price"]').first()).toBeVisible();

        const prices = await page.locator('[data-test="product-price"]').allInnerTexts();
        const toNumber = (s: string) => parseFloat(s.replace(/[^0-9.]/g, ''));
        const first = toNumber(prices[0]);
        const second = toNumber(prices[1]);

        expect(first).toBeGreaterThanOrEqual(second);
    });

});
