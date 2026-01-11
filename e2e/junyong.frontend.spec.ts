import { test, expect } from '@playwright/test';
import './playwright-coverage.js';

test.describe('Frontend Tests - viewPost()', () => {

    test('loads and displays blog posts in table', async ({ page }) => {

        await page.route('**/view-posts', route => {
            route.fulfill({
                contentType: 'application/json',
                body: JSON.stringify([
                    {
                        id: 1,
                        title: 'Playwright Post',
                        author: 'Tester',
                        publishedDate: '2026-01-01',
                        description: 'Frontend test'
                    }
                ])
            });
        });

        await page.goto('http://localhost:5050/index.html');

        await page.evaluate(() => {
            (window as any).viewPost();
        });

        await page.waitForSelector('#tableContent tr');

        const rowText = await page.locator('#tableContent').innerText();

        expect(rowText).toContain('Playwright Post');
        expect(rowText).toContain('Tester');
    });

});
