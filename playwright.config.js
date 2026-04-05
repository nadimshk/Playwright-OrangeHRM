import { defineConfig } from '@playwright/test';
// dotenv.config();


export default defineConfig({
    testDir: './test',
    timeout: 60 * 1000,
    retries: 0,
    use: {
        headless: false,
        baseURL: process.env.BASE_URL,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
    },
    projects: [
        {
            name: 'chromium',
            use: { browserName: 'chromium' },
        }
    ],
});
