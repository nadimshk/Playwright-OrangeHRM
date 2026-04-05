import { BasePage } from "../pages/basePage";
import { credentials } from "../utils/config";

export class LoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.usernameField = page.getByRole('textbox', { name: 'Username' })
        this.passwordField = page.getByRole('textbox', { name: 'Password' });
        this.loginBtn = page.getByRole('button', { name: 'Login' });
        // this.domainName = page.locator('#ddlDomain');
    }


    async open() {
        await this.goto(credentials.TestUrl);
        await this.waitVisible(this.usernameField);
    }


    async login(username, password) {
        await this.type(this.usernameField, username);
        await this.type(this.passwordField, password);
        // await this.select(this.domainName, domain)
        await this.click(this.loginBtn);

    }

}
