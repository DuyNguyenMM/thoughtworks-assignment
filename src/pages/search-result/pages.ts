import { Locators } from "./locators";
import { expect, Page } from "@playwright/test";

export class SearchResultPage {
    constructor(private page: Page) {
        this.page = page;
    }

    async getSearchResult(): Promise<string> {
        return await this.page.locator(Locators.pageContent).locator('p').first().textContent() || '';
    }

    async getPromoCode(): Promise<string> {
        return await this.page.locator(Locators.promoCode).textContent() || '';
    }

    async getCallNowToBookText(): Promise<string> {
        return await this.page.locator(Locators.callNowToBookText).textContent() || '';
    }

    async backButtonShouldBeVisible() {
        await expect(this.page.getByText(Locators.backButton)).toBeVisible();
    }

    async verifySearchResult(result: {
        searchResult: string;
        promoCode: string;
        callNowToBookText: string;
    }) {
        const searchResult = await this.getSearchResult();
        expect(searchResult).toEqual(result.searchResult);
        if (searchResult !== 'Seats available!') {
            return;
        }
        const promoCode = await this.getPromoCode();
        expect(promoCode).toEqual(result.promoCode);
        const callNowToBookText = await this.getCallNowToBookText();
        expect(callNowToBookText).toEqual(result.callNowToBookText);
    }

    async clickBackButton() {
        await this.page.getByText(Locators.backButton).click();
    }
}