import { expect, test } from '@playwright/test';
import { blockExternalHosts, loginAs } from './helpers';

test('reports a packaging error after the product save succeeds', async ({ page }) => {
	await loginAs(page);
	await blockExternalHosts(page);
	await page.route('**/cgi/product_jqm2.pl', (route) =>
		route.fulfill({ json: { status: 1, status_verbose: 'fields saved' } })
	);
	await page.route('**/api/v3/product/3017620422003*', (route) =>
		route.request().method() === 'PATCH'
			? route.fulfill({ status: 500, json: { status: 'failure' } })
			: route.fallback()
	);

	await page.goto('/products/3017620422003/edit');
	await page.getByRole('button', { name: /save/i }).click();
	await expect(
		page.getByRole('alert').filter({ hasText: 'Failed to save packaging' })
	).toBeVisible();
	await expect(page).toHaveURL(/\/products\/3017620422003\/edit$/);
});
