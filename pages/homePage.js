import { BasePage } from "../pages/basePage";

export class HomePage extends BasePage {
    constructor(page) {
        super(page);
        this.loginVerify = page.getByRole('link', { name: 'Admin' });
    }

    async verifyHomePage() {
        await this.waitVisible(this.loginVerify);
    }

}
