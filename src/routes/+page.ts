import { createProductsApi } from '#lib/api.js';
import { API_HOST } from '#lib/const.js';
import { fetchRequired } from '#lib/promises.js';
import type { PageLoad } from './$types';

async function getNumberOfProducts(fetch: typeof window.fetch): Promise<number | null> {
	// The API doesn't provide a dedicated endpoint for getting the total number of products,
	// so we fetch the first page of products and read the "count" property from the response.

	const data = await fetchRequired(fetch, new URL('.json', API_HOST));
	return readCount(data);
}

function readCount(data: unknown): number | null {
	return typeof data === 'object' &&
		data !== null &&
		'count' in data &&
		typeof data.count === 'number' &&
		Number.isFinite(data.count) &&
		data.count >= 0
		? data.count
		: null;
}

async function getNumberOfContributors(fetch: typeof window.fetch): Promise<number | null> {
	const api = createProductsApi(fetch);
	const data = await api.getFacet('contributors');
	return readCount(data);
}

export const load: PageLoad = async ({ fetch }) => {
	const productCount = getNumberOfProducts(fetch).catch(() => null);
	const contributorCount = getNumberOfContributors(fetch).catch(() => null);
	return {
		productCount,
		contributorCount
	};
};
