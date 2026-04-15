import { expect, Page } from "@playwright/test";
import { SharedLocator } from "./locator";

export class SharedPage {
    constructor(private page: Page) {
        this.page = page;
    }

    async goto(url: string) {
        await this.page.goto(url);
    }

    async pageTitleShouldBe(title: string) {
        await expect(this.page.locator(SharedLocator.pageTitle)).toHaveText(title);
    }

    async waitForPageTitleToBe(title: string) {
        await expect(this.page.locator(SharedLocator.pageTitle)).toHaveText(title, { timeout: 30000 });
    }

    async clickLogo() {
        await this.page.click(SharedLocator.logo);
    }
}