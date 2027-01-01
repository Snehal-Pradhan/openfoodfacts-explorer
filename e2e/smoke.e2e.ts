import { expect, test } from '@playwright/test';

test('home page loads without page errors when statistics are unavailable', async ({ page }) => {
	const errors: string[] = [];
	page.on('pageerror', (err) => errors.push(err.message));

	const response = await page.goto('/');

	expect(response?.ok()).toBe(true);
	await expect(page.locator('main, body')).toBeVisible();
	await expect(page.getByRole('heading', { name: '--', exact: true })).toHaveCount(2);
	expect(errors).toEqual([]);
});
