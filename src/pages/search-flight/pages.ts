import { expect, Page } from "@playwright/test";
import { Locators } from "./locators";
import { SharedLocator } from "../../share/locator";

export class SearchFlightPage {
    constructor(private page: Page) {
        this.page = page;
    }

    async verifyDepartureAndReturnFieldsVisible() {
        await expect(this.page.locator(Locators.departureDropdown)).toBeVisible();
        await expect(this.page.locator(Locators.returnDropdown)).toBeVisible();
    }

    async verifyPromotionCodeFieldVisible() {
        await expect(this.page.locator(Locators.promotionCodeInput)).toBeVisible();
    }

    async verifySearchFlightButtonVisible() {
        await expect(this.page.locator(Locators.searchFlightButton)).toBeVisible();
    }

    private readonly departureDateOptions = [
        'Select...',
        'July',
        'December',
        'July (next year)',
        'December (next year)',
        'July (two years from now)',
        'December (two years from now)',
    ];

    private async getDropdownOptionLabels(selectCss: string): Promise<string[]> {
        const options = await this.page.locator(selectCss).locator('option').all();
        const textContents = await Promise.all(options.map((option) => option.textContent()));
        const hasNull = textContents.some((text) => text === null);
        if (hasNull) {
            return [];
        }
        return textContents as string[];
    }

    async verifyOptionsOfDepartureDropdown(): Promise<string[]> {
        return this.getDropdownOptionLabels(Locators.departureDropdown);
    }

    async verifyOptionsOfReturnDropdown(): Promise<string[]> {
        return this.getDropdownOptionLabels(Locators.returnDropdown);
    }

    async fillDepartureDate(date: string) {
        await this.page.locator(Locators.departureDropdown).selectOption(date);
    }

    async fillReturnDate(date: string) {
        await this.page.locator(Locators.returnDropdown).selectOption(date);
    }

    async fillPromotionCode(code: string) {
        await this.page.fill(Locators.promotionCodeInput, code);
    }

    async clickSearchFlightButton() {
        await this.page.click(Locators.searchFlightButton);
    }

    async getFormDescription() {
        return await this.page.textContent(Locators.formDescription);
    }

    async searchFlight(departureDate: string, returnDate: string, promotionCode: string) {
        await this.fillDepartureDate(departureDate);
        await this.fillReturnDate(returnDate);
        await this.fillPromotionCode(promotionCode);
        await this.clickSearchFlightButton();
    }

    async userAreInSearchFlightPage() {
        await expect(this.page.locator(Locators.formDescription)).toBeVisible();
        expect(await this.page.locator(Locators.formDescription).textContent()).toEqual('Book a ticket to the red planet now!');
        await expect(this.page.locator(Locators.departureDropdown)).toBeVisible();
        await expect(this.page.locator(Locators.returnDropdown)).toBeVisible();
        await expect(this.page.locator(Locators.promotionCodeInput)).toBeVisible();
        await expect(this.page.locator(Locators.searchFlightButton)).toBeVisible();
    }

    async verifyTheBookATicketToTheRedPlanetNowTextIsVisible() {
        const title = this.page.locator(SharedLocator.pageTitle);
        const hero = this.page.locator(Locators.formDescription);

        await expect(title).toBeVisible();
        await expect(hero).toBeVisible();

        const titleBox = await title.boundingBox();
        const heroBox = await hero.boundingBox();
        expect(titleBox && heroBox).toBeTruthy();
        // Hero starts at or below the bottom of the title (allow 1–2px tolerance)
        expect(heroBox!.y).toBeGreaterThanOrEqual(titleBox!.y + titleBox!.height - 2);
        await expect(hero).toHaveCSS('font-weight', /^(700|800|900|bold)$/);
        await expect(hero).toBeInViewport();
    }
    

}