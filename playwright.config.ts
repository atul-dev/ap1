import { defineConfig, devices } from '@playwright/test';
import { existsSync } from 'node:fs';

// Use a pre-installed Chromium when one is present (e.g. in CI containers).
const executablePath = process.env.PW_CHROMIUM ?? (existsSync('/opt/pw-browsers/chromium') ? '/opt/pw-browsers/chromium' : undefined);

// Serve the production build under a sub-path, exactly as GitHub Pages serves
// a project site (https://<user>.github.io/<repo>/).
const SUBPATH = '/ap1/';

export default defineConfig({
  testDir: 'e2e',
  timeout: 60_000,
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: `http://localhost:4173${SUBPATH}`,
    trace: 'off',
    launchOptions: executablePath ? { executablePath } : {},
  },
  projects: [
    {
      name: 'desktop',
      use: { ...devices['Desktop Chrome'], launchOptions: executablePath ? { executablePath } : {} },
      testIgnore: /mobile\.spec\.ts/,
    },
    {
      name: 'mobile',
      use: { ...devices['Pixel 7'], launchOptions: executablePath ? { executablePath } : {} },
      testMatch: /mobile\.spec\.ts/,
    },
  ],
  webServer: {
    command: `SITE_BASE_PATH=${SUBPATH} npm run build && npx vite preview --port 4173 --strictPort --base ${SUBPATH}`,
    url: `http://localhost:4173${SUBPATH}`,
    reuseExistingServer: false,
    timeout: 180_000,
  },
});
