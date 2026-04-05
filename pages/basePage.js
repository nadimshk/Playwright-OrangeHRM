export class BasePage {
    constructor(page) {
        this.page = page;
    }

    async goto(path = '/') {
        await this.page.goto(path);
    }

    async click(target) {
        const locator = typeof target === 'string' ? this.page.locator(target) : target;
        await locator.click();
    }

    async type(target, value) {
        const locator = typeof target === 'string' ? this.page.locator(target) : target;
        await locator.fill(value);
    }

    async waitVisible(target) {
        if (!target) {
            throw new Error('waitVisible called with undefined target');
        }
        const locator = typeof target === 'string' ? this.page.locator(target) : target;
        await locator.waitFor({ state: 'visible' });
    }

    async select(target, value) {
        const locator = typeof target === 'string' ? this.page.locator(target) : target;
        await locator.selectOption(value);
    }




}
