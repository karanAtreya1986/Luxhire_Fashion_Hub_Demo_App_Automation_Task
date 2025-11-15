import { defineConfig, devices } from '@playwright/test';
import { getEnvConfig } from './src/env';

const env = getEnvConfig();

export default defineConfig({
  testDir: 'tests',
  timeout: 60_000,
  use: {
    baseURL: env.baseURL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure'
  },
  reporter: [
    ['list'],
    ['junit', { outputFile: 'test-results/results.xml' }],
    ['html', { open: 'never' }],
    ['allure-playwright']
  ],
  projects: [
    { name: 'chromium', use: { browserName: 'chromium' } },
    { name: 'firefox', use: { browserName: 'firefox' } },
    { name: 'webkit', use: { browserName: 'webkit' } }
  ],
});
