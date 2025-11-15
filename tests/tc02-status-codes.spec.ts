import { test, expect } from '@playwright/test';

test('TC02 - All links return 2xx or 3xx', async ({ page, request }) => {
  await page.goto('');

  /**
   * page.$$eval('a', ...) → selects all <a> elements on the page.
   * .map(a => a.href) → extracts their full URL.
   * .filter(href => href) --> removes empty string, null, undefined etc.
   */
  const links = await page.$$eval('a', as =>
  as.map(a => a.href).filter(href => href)
);

// To remove duplicate links convert the array to set.
// Once duplicates removed, convert the set back to array with unique values.

  const unique = Array.from(new Set(links));
  for (const link of unique) {
    try {
      const resp = await request.get(link);
      const status = resp.status();

      // Checks status code is greatet than 200 and less than 400, else throws the Invalid status
      // message.
      expect(status, `Invalid status for ${link}`).toBeGreaterThanOrEqual(200);
      expect(status, `Invalid status for ${link}`).toBeLessThan(400);
    } catch (err) {
      throw new Error('Request failed for ' + link + ': ' + String(err));
    }
  }
});
