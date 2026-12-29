import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './olive-hen-site-v2/tests',
  testMatch: '**/*.spec.ts',
  reporter: 'list',

  use: {
    baseURL: 'http://127.0.0.1:8000',
    ...devices['Desktop Chrome'],
  },

  webServer: {
    command:
      'python3 -m http.server 8000 --bind 127.0.0.1 --directory olive-hen-site-v2/site',
    url: 'http://127.0.0.1:8000',
    reuseExistingServer: !process.env.CI,
  },
});