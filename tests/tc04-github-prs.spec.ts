import { test } from '@playwright/test';
import { writeCSV } from '../src/utils/csv';

test('TC04 - Fetch GitHub PRs and write CSV', async ({ page }) => {
  // Open PRs only picked.
  await page.goto('https://github.com/appwrite/appwrite/pulls');
  await page.waitForSelector('div.js-issue-row', { timeout: 10_000 });

  // Using css selector to locate the name, time, author.
  // Used optional chaining ?. to avoid unnecessary application failure when data not found.
  // If no valid value is present, we return '', not mandatory but better than undefined or null.
  const prs = await page.$$eval('div.js-issue-row', rows =>
    rows.map(r => {
      const nameEl = r.querySelector('a.Link--primary');
      const timeEl = r.querySelector('relative-time');
      const authorEl = r.querySelector('.opened-by a');
      return {
        name: nameEl?.textContent?.trim() || '',
        created: timeEl?.getAttribute('datetime') || '',
        author: authorEl?.textContent?.trim() || ''
      };
    })
  );

  // write CSV in workspace root
  writeCSV('pull_requests.csv', prs);
  console.log('Wrote pull_requests.csv with', prs.length, 'rows');
});
