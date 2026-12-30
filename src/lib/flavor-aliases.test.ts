import { expect, it } from 'vitest';
import { getWebsiteFlavorFromParam, toWebsiteFlavor } from './flavor';

it.each(['constructor', '__proto__'])('ignores inherited flavor alias %s', (value) => {
	expect(getWebsiteFlavorFromParam(value)).toBeUndefined();
	expect(toWebsiteFlavor(value)).toBe('food');
});
