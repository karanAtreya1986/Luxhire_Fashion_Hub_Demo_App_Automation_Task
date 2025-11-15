import { test, expect } from '@playwright/test';

test('TC03 - Login works with demo credentials', async ({ page }) => {
  await page.goto('login.html');
  await page.fill('#username', 'demouser');
  await page.fill('#password', 'fashion123');
  await page.locator('input[type="submit"][value="Login"]').click();

  // assert a welcome message or redirect occurred
  await expect(page.locator('text=Welcome')).toBeVisible({ timeout: 5000 });
});
