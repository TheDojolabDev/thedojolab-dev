import { expect, test } from '@playwright/test';

test('has expected h1', async ({ page }) => {
	await page.goto('/');
	await expect(page.locator('h1')).toBeVisible();
});

test.describe('on a phone', () => {
	test.use({ viewport: { width: 390, height: 844 } });

	test('menu navigates to a section and closes', async ({ page }) => {
		await page.goto('/', { waitUntil: 'networkidle' });
		await page.getByRole('button', { name: 'Menu' }).click();

		const menu = page.getByRole('dialog', { name: 'Menu' });
		await menu.getByRole('link', { name: 'Engagements' }).click();

		await expect(menu).toBeHidden();
		await expect(page.getByRole('heading', { name: 'Our engagements' })).toBeInViewport();
	});

	test('menu leads to How we work and back to a section', async ({ page }) => {
		await page.goto('/', { waitUntil: 'networkidle' });
		const menu = page.getByRole('dialog', { name: 'Menu' });

		await page.getByRole('button', { name: 'Menu' }).click();
		await menu.getByRole('link', { name: 'How we work' }).click();
		await expect(page.getByRole('heading', { level: 1, name: 'How we work' })).toBeVisible();

		await page.getByRole('button', { name: 'Menu' }).click();
		await menu.getByRole('link', { name: 'Engagements' }).click();
		await expect(page.getByRole('heading', { name: 'Our engagements' })).toBeInViewport();
	});
});

test('header links replace the menu button on wide screens', async ({ page }) => {
	// 1280px is the narrowest width that shows the links
	await page.setViewportSize({ width: 1280, height: 768 });
	await page.goto('/', { waitUntil: 'networkidle' });
	await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();

	const contact = page.getByRole('banner').getByRole('link', { name: 'Contact' });
	await expect(contact).toBeInViewport({ ratio: 1 });

	await page.getByRole('banner').getByRole('link', { name: 'How we work' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'How we work' })).toBeVisible();
});

test('section links land with the label clear of the sticky header', async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 720 });
	await page.emulateMedia({ reducedMotion: 'reduce' });
	await page.goto('/', { waitUntil: 'networkidle' });
	const header = page.getByRole('banner');

	for (const [link, label] of [
		['Software factory', '/ Software factory'],
		['Engagements', '/ Engagements']
	]) {
		await header.getByRole('link', { name: link }).click();
		await expect
			.poll(async () => {
				const top = (await page.locator('main').getByText(label).boundingBox())!.y;
				const bottom = (await header.boundingBox())!.height;
				return Math.round(top - bottom);
			})
			.toBe(32);
	}
});

test('header contact link opens the page with the form', async ({ page }) => {
	await page.goto('/', { waitUntil: 'networkidle' });
	await page.getByRole('banner').getByRole('link', { name: 'Contact' }).click();

	await expect(page).toHaveURL('/contact');
	await expect(page.getByRole('textbox', { name: 'Message' })).toBeVisible();
});

test('the header marks where you are', async ({ page }) => {
	await page.goto('/how-we-work', { waitUntil: 'networkidle' });
	const header = page.getByRole('banner');
	// The language switcher marks the language too, so look in the menu only
	const current = header.getByRole('navigation').locator('[aria-current]');
	await expect(current).toHaveText('How we work');

	await header.getByRole('link', { name: 'Engagements' }).click();
	await expect(current).toHaveText('Engagements');

	await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
	await expect(current).toHaveCount(0);
});

test('every page has its own link preview text', async ({ page }) => {
	const titles = new Set<string>();

	for (const path of ['/', '/cases', '/how-we-work', '/contact', '/privacy']) {
		await page.goto(path);
		await expect(page.locator('meta[name="description"]')).toHaveCount(1);
		await expect(page.locator('meta[property="og:description"]')).toHaveCount(1);
		titles.add((await page.locator('meta[property="og:title"]').getAttribute('content'))!);
	}

	expect(titles.size).toBe(5);
});

test('does not scroll horizontally on a small phone', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });
	await page.goto('/');

	const overflow = await page.evaluate(
		() => document.documentElement.scrollWidth - document.documentElement.clientWidth
	);
	expect(overflow).toBe(0);
});

test('switching language keeps you on the same page', async ({ page }) => {
	await page.goto('/how-we-work', { waitUntil: 'networkidle' });
	await expect(page.locator('html')).toHaveAttribute('lang', 'en');

	await page.getByRole('banner').getByRole('link', { name: 'Nederlands' }).click();
	await expect(page).toHaveURL('/nl/how-we-work');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Werkwijze');
	await expect(page.locator('html')).toHaveAttribute('lang', 'nl');

	await page.getByRole('banner').getByRole('link', { name: 'Français' }).click();
	await expect(page).toHaveURL('/fr/how-we-work');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('Méthode');
});

test('translated pages fit a small phone', async ({ page }) => {
	await page.setViewportSize({ width: 320, height: 640 });

	for (const prefix of ['/nl', '/fr']) {
		for (const path of ['', '/cases', '/how-we-work', '/contact', '/privacy']) {
			await page.goto(prefix + path);
			const overflow = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth
			);
			expect(overflow, prefix + path).toBe(0);
		}
	}
});

// The endpoint is faked, so these tests never send email
test('the contact form confirms a sent message', async ({ page }) => {
	await page.route('**/api/contact', (route) => route.fulfill({ status: 204 }));
	await page.goto('/contact', { waitUntil: 'networkidle' });

	await page.getByRole('textbox', { name: 'Name' }).fill('Ann');
	await page.getByRole('textbox', { name: 'Email' }).fill('ann@acme.test');
	await page.getByRole('textbox', { name: 'Message' }).fill('Hello');
	await page.getByRole('button', { name: 'Send message' }).click();

	await expect(page.getByRole('heading', { name: 'Message sent' })).toBeInViewport();
	await expect(page.getByText('ann@acme.test')).toBeVisible();

	await page.getByRole('button', { name: 'Send another message' }).click();
	await expect(page.getByRole('textbox', { name: 'Name' })).toBeFocused();
	await expect(page.getByRole('textbox', { name: 'Message' })).toHaveValue('');
});

test('the contact form keeps the message when sending fails', async ({ page }) => {
	await page.route('**/api/contact', (route) => route.fulfill({ status: 502 }));
	await page.goto('/contact', { waitUntil: 'networkidle' });

	await page.getByRole('textbox', { name: 'Name' }).fill('Ann');
	await page.getByRole('textbox', { name: 'Email' }).fill('ann@acme.test');
	await page.getByRole('textbox', { name: 'Message' }).fill('Hello');
	await page.getByRole('button', { name: 'Send message' }).click();

	await expect(page.getByRole('alert')).toContainText('not sent');
	await expect(page.getByRole('textbox', { name: 'Message' })).toHaveValue('Hello');
});

test('the RFP link opens the contact page, where the form refuses other files', async ({
	page
}) => {
	await page.route('**/api/contact', (route) => route.fulfill({ status: 204 }));
	await page.goto('/', { waitUntil: 'networkidle' });
	await page.getByRole('main').getByRole('link', { name: 'Submit your RFP' }).first().click();

	await expect(page).toHaveURL('/contact');
	const file = page.getByLabel('Your RFP or other file');
	await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();

	await file.setInputFiles({
		name: 'setup.exe',
		mimeType: 'application/octet-stream',
		buffer: Buffer.from('MZ')
	});
	await expect(page.getByText('Choose a PDF or Word file')).toBeVisible();
	expect(await file.evaluate((input: HTMLInputElement) => input.checkValidity())).toBe(false);

	await file.setInputFiles({
		name: 'rfp.pdf',
		mimeType: 'application/pdf',
		buffer: Buffer.from('%PDF-1.7')
	});
	expect(await file.evaluate((input: HTMLInputElement) => input.checkValidity())).toBe(true);
});

test('an unknown address shows the error page in the right language', async ({ page }) => {
	for (const [path, title] of [
		['/nope', 'Page not found'],
		['/nl/nope/deeper', 'Pagina niet gevonden'],
		['/fr/nope', 'Page introuvable']
	]) {
		const response = await page.goto(path);
		expect(response?.status(), path).toBe(404);
		await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
		await expect(page.getByRole('banner')).toBeVisible();
	}
});

test('the sitemap and canonical address agree', async ({ page, request }) => {
	const sitemap = await (await request.get('/sitemap.xml')).text();
	expect(sitemap.match(/<loc>/g)).toHaveLength(15);

	await page.goto('/nl/cases');
	const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
	expect(sitemap).toContain(`<loc>${canonical}</loc>`);
});
