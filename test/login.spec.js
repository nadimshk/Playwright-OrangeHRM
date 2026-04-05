import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/loginPage';
import { HomePage } from '../pages/homePage';
// import { BasePage } from '../pages/basePage';
import { credentials } from '../utils/config';

test.describe('Orange HRM', () => {

    test('User should login successfully', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const homePage = new HomePage(page);

        await loginPage.open();
        await loginPage.login(credentials.username, credentials.password);

        await homePage.verifyHomePage();
    });

});

