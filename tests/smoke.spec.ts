import { expect, test } from '@playwright/test';

const PAGES = ['/', '/gallery', '/services', '/about', '/contact'] as const;

test.describe('Phase 2 mobile smoke tests (390×844)', () => {
  test('hero has no decorative line and keeps CTAs clear of the bottom edge', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });

    for (const viewport of [
      { width: 390, height: 844 },
      { width: 1440, height: 900 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto('/', { waitUntil: 'domcontentloaded' });

      const actions = page.locator('#hero-actions');
      await expect(actions.getByRole('link', { name: 'WhatsApp Us' })).toBeVisible();
      await expect(actions.getByRole('link', { name: 'Explore Gallery' })).toBeVisible();
      await expect(page.locator('.plumb-line')).toHaveCount(0);

      const layout = await page.evaluate(() => {
        const hero = document.querySelector('main > section');
        const actionRow = document.querySelector('#hero-actions');
        if (!hero || !actionRow) throw new Error('Hero action row is missing.');
        return {
          bottomGap: hero.getBoundingClientRect().bottom - actionRow.getBoundingClientRect().bottom,
          borderTopWidth: getComputedStyle(actionRow).borderTopWidth,
          clipPath: getComputedStyle(actionRow).clipPath,
        };
      });

      expect(layout.bottomGap).toBeGreaterThanOrEqual(40);
      expect(layout.bottomGap).toBeLessThanOrEqual(72);
      expect(layout.borderTopWidth).toBe('0px');
      expect(layout.clipPath).toBe('none');
    }
  });

  test('all 5 pages render with zero console/page errors and sticky CTAs', async ({ page }) => {
    const errors: string[] = [];

    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(`console.error: ${msg.text()}`);
      }
    });
    page.on('response', (res) => {
      if (res.status() >= 400) {
        errors.push(`http ${res.status()}: ${res.url()}`);
      }
    });

    for (const route of PAGES) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });
      const stickyBar = page.locator('#sticky-cta-bar');
      await expect(stickyBar).toBeVisible();

      const waLink = stickyBar.locator('a[href^="https://wa.me/92"]');
      const telLink = stickyBar.locator('a[href^="tel:+92"]');
      await expect(waLink).toBeVisible();
      await expect(telLink).toBeVisible();
    }

    expect(errors).toEqual([]);
  });

  test('pages expose unique SEO metadata and valid LocalBusiness JSON-LD', async ({ page }) => {
    const titles = new Set<string>();

    for (const route of PAGES) {
      await page.goto(route, { waitUntil: 'domcontentloaded' });

      const title = await page.title();
      const description = await page.locator('meta[name="description"]').getAttribute('content');
      const robotsMeta = page.locator('meta[name="robots"]');
      const robots =
        (await robotsMeta.count()) > 0 ? await robotsMeta.getAttribute('content') : null;
      const canonical = page.locator('link[rel="canonical"]');
      const schemaText = await page.locator('script[type="application/ld+json"]').textContent();

      expect(title.length).toBeGreaterThan(0);
      expect(titles.has(title)).toBe(false);
      titles.add(title);
      expect(description?.length).toBeGreaterThan(0);
      expect(description).not.toContain('[PLACEHOLDER]');

      if (robots?.includes('noindex')) {
        await expect(canonical).toHaveCount(0);
      } else {
        const canonicalHref = await canonical.getAttribute('href');
        expect(canonicalHref).not.toBeNull();
        expect(new URL(canonicalHref ?? '').pathname).toBe(route);
      }

      const schema = JSON.parse(schemaText ?? '{}');
      expect(schema['@type']).toBe('LocalBusiness');
      expect(schema.telephone).toMatch(/^\+\d+$/);
      if (schema.openingHours) {
        expect(schema.openingHours[0]).toMatch(/^[A-Z][a-z]-[A-Z][a-z] \d{2}:\d{2}-\d{2}:\d{2}$/);
      }
    }
  });

  test('robots.txt and page indexing follow the configured indexing mode', async ({ page }) => {
    const response = await page.request.get('/robots.txt');
    expect(response.ok()).toBe(true);

    const robots = await response.text();
    if (robots.includes('Sitemap:')) {
      expect(robots).toContain('sitemap-index.xml');
    } else {
      await page.goto('/', { waitUntil: 'domcontentloaded' });
      await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
        'content',
        'noindex, nofollow',
      );
    }
  });

  test('gallery filter updates aria-pressed, live count, and ?category= URL', async ({ page }) => {
    await page.goto('/gallery', { waitUntil: 'domcontentloaded' });

    const allPill = page.locator('[data-filter-chip="all"]');
    const gatesPill = page.locator('[data-filter-chip="gates"]');
    const countEl = page.locator('#gallery-result-count');

    await expect(allPill).toHaveAttribute('aria-pressed', 'true');
    await gatesPill.click();

    await expect(gatesPill).toHaveAttribute('aria-pressed', 'true');
    await expect(allPill).toHaveAttribute('aria-pressed', 'false');
    await expect(page).toHaveURL(/\/gallery\?category=gates$/);
    await expect(countEl).toContainText(/Showing \d+ Gates project/);

    const visibleCards = page.locator('[data-project-card]:visible');
    const cardCount = await visibleCards.count();
    if (cardCount > 0) {
      const categories = await visibleCards.evaluateAll((els) =>
        els.map((el) => el.getAttribute('data-category')),
      );
      expect(categories.every((c) => c === 'gates')).toBe(true);
    } else {
      await expect(page.locator('#gallery-empty')).toBeVisible();
    }
  });

  test('lightbox opens detail view, opens fullscreen photo on tap, and closes on Escape', async ({
    page,
  }) => {
    await page.goto('/gallery', { waitUntil: 'domcontentloaded' });
    const firstTrigger = page.locator('[data-lightbox-trigger]').first();
    const triggerCount = await firstTrigger.count();

    test.skip(
      triggerCount === 0,
      'No projects published in Sanity yet; skipping lightbox tap check.',
    );

    await firstTrigger.click();
    const dialog = page.locator('#project-lightbox');
    await expect(dialog).toBeVisible();

    // Tapping photo opens pure full-screen gallery viewer
    await page.locator('#lightbox-open-fullscreen').click();
    const fsDialog = page.locator('#photo-fullscreen');
    await expect(fsDialog).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(fsDialog).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
  });

  test('quote form blocks missing item/area and emits valid wa.me URL when filled', async ({
    page,
  }) => {
    await page.goto('/contact#quote', { waitUntil: 'domcontentloaded' });

    await page.addInitScript(() => {
      (window as unknown as { __openedUrl?: string }).__openedUrl = '';
      window.open = (url?: string | URL) => {
        (window as unknown as { __openedUrl?: string }).__openedUrl = String(url ?? '');
        return null;
      };
    });

    await page.reload({ waitUntil: 'domcontentloaded' });

    // Submit empty form -> inline validation errors block submission
    await page.locator('#quote-form button[type="submit"]').click();
    await expect(page.locator('#quote-item-error')).toBeVisible();
    await expect(page.locator('#quote-area-error')).toBeVisible();
    const emptyOpened = await page.evaluate(
      () => (window as unknown as { __openedUrl?: string }).__openedUrl,
    );
    expect(emptyOpened).toBe('');

    // Fill required fields -> valid encoded wa.me URL
    await page.fill('#quote-item', 'Sliding main gate');
    await page.fill('#quote-area', 'Johar Town, Lahore');
    await page.fill('#quote-size', '12x8 ft');
    await page.locator('#quote-form button[type="submit"]').click();

    const openedUrl = await page.evaluate(
      () => (window as unknown as { __openedUrl?: string }).__openedUrl ?? '',
    );
    expect(openedUrl).toMatch(/^https:\/\/wa\.me\/92\d+\?text=/);
    const decoded = decodeURIComponent(openedUrl.split('?text=')[1] ?? '');
    expect(decoded).toContain('Item: Sliding main gate');
    expect(decoded).toContain('Area: Johar Town, Lahore');
    expect(decoded).toContain('Approximate size: 12x8 ft');
    expect(decoded).toContain('Please attach a photo');
  });

  test('CompareSlider responds to keyboard arrows', async ({ page }) => {
    await page.goto('/', { waitUntil: 'domcontentloaded' });

    const stage = page.locator('[data-compare-slider]');
    const range = page.locator('[data-compare-range]');
    await expect(range).toBeAttached();

    const beforePos = await stage.evaluate((el) => el.style.getPropertyValue('--pos'));
    await range.focus();
    await page.keyboard.press('ArrowRight');
    const afterPos = await stage.evaluate((el) => el.style.getPropertyValue('--pos'));

    expect(beforePos).toBe('50%');
    expect(afterPos).not.toBe('50%');
  });

  test('contact page has zero eager Google Maps iframe until tapped', async ({ page }) => {
    await page.goto('/contact', { waitUntil: 'domcontentloaded' });
    await expect(page.locator('iframe')).toHaveCount(0);
    await expect(page.locator('[data-map-load]')).toBeVisible();
  });
});
