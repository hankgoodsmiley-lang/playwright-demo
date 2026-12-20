import { test, expect } from '@playwright/test';
test('home page heading', async ({ page }) => { await page.goto('/'); await expect(page.locator('h1')).toHaveText('Hank Demo'); });
