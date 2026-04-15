import { test } from '../../fixtures';
import { getDiscountFromPromoCode, generatePromoCode, generateInvalidPromoCode } from '../../utils/random';

test.describe('Search Flight', () => {

    test('Search form fields and dropdown options are visible', { tag: ['@regression', '@search_flight_1_001'] }, async ({ searchFlightPage }) => {
        await searchFlightPage.verifyDepartureAndReturnFieldsVisible();
        await searchFlightPage.verifyPromotionCodeFieldVisible();
        await searchFlightPage.verifySearchFlightButtonVisible();
        await searchFlightPage.verifyOptionsOfDepartureDropdown();
        await searchFlightPage.verifyOptionsOfReturnDropdown();
    });

    [
        { departureDate: 'July', returnDate: 'December (next year)' },
        { departureDate: 'July', returnDate: 'July (next year)' },
        { departureDate: 'December', returnDate: 'July (two years from now)' },
        { departureDate: 'July (next year)', returnDate: 'December (two years from now)' },
        { departureDate: 'December (next year)', returnDate: 'December (two years from now)' },
    ].forEach(({ departureDate, returnDate }) => {
        test(`Trips for the next two years are searchable - ${departureDate} -> ${returnDate}`, { tag: ['@smoke', '@regression', '@critical', '@search_flight_1_002'] }, async ({ searchFlightPage, sharedPage, searchResultPage }) => {
            const validPromoCode = generatePromoCode();
            await searchFlightPage.searchFlight(departureDate, returnDate, validPromoCode);
            await sharedPage.pageTitleShouldBe('Search Results');
            await searchResultPage.backButtonShouldBeVisible();
        });
    });

    test('User can search flight with seats available', { tag: ['@smoke', '@regression', '@critical', '@search_flight_1_003'] }, async ({ searchFlightPage, searchResultPage }) => {
        const validPromoCode = generatePromoCode();
        await searchFlightPage.searchFlight('July', 'December (two years from now)', validPromoCode);
        const discount = getDiscountFromPromoCode(validPromoCode);
        await searchResultPage.verifySearchResult({
            searchResult: 'Seats available!',
            promoCode: `Promotional code ${validPromoCode} used: ${discount}0% discount!`,
            callNowToBookText: 'Call now on 0800 MARSAIR to book!',
        });
    });

    [
        { departureDate: 'July', returnDate: 'July (next year)' },
        { departureDate: 'July (next year)', returnDate: 'December (next year)' },
        { departureDate: 'December', returnDate: 'December (two years from now)' },
        { departureDate: 'December', returnDate: 'July (two years from now)' },
    ].forEach(({ departureDate, returnDate }) => {
        test(`No seats available message is shown - ${departureDate} -> ${returnDate}`, { tag: ['@smoke', '@regression', '@critical', '@search_flight_1_004'] }, async ({ searchFlightPage, searchResultPage }) => {
            await searchFlightPage.searchFlight(departureDate, returnDate, generatePromoCode());
            await searchResultPage.verifySearchResult({
                searchResult: 'Sorry, there are no more seats available.',
                promoCode: '',
                callNowToBookText: '',
            });
        });
    });

    test('Invalid promo code handling', { tag: ['@smoke', '@regression', '@search_flight_1_005'] }, async ({ searchFlightPage, searchResultPage }) => {
        const invalidPromoCode = generateInvalidPromoCode();
        await searchFlightPage.searchFlight('July', 'December (two years from now)', invalidPromoCode);
        await searchResultPage.verifySearchResult({
            searchResult: 'Seats available!',
            promoCode: `Sorry, code ${invalidPromoCode} is not valid`,
            callNowToBookText: 'Call now on 0800 MARSAIR to book!',
        });
    });

    test('Click logo redirects to home/search form page', { tag: ['@regression', '@critical', '@search_flight_1_006'] }, async ({ searchFlightPage, searchResultPage, sharedPage }) => {
        await searchFlightPage.searchFlight('July', 'December (two years from now)', generatePromoCode());
        await searchResultPage.backButtonShouldBeVisible();
        await sharedPage.clickLogo();
        await sharedPage.waitForPageTitleToBe('Welcome to MarsAir!');
        await searchFlightPage.userAreInSearchFlightPage();
    });

    test('Hero text appears prominently', { tag: ['@smoke', '@regression', '@critical', '@search_flight_1_007'] }, async ({ searchFlightPage }) => {
        await searchFlightPage.verifyTheBookATicketToTheRedPlanetNowTextIsVisible();
    });

    test('Invalid schedule message when return is less than 1 year from departure', { tag: ['@smoke', '@regression', '@critical', '@search_flight_1_008'] }, async ({ searchFlightPage, searchResultPage }) => {
        await searchFlightPage.searchFlight('December', 'July (next year)', generatePromoCode());
        await searchResultPage.verifySearchResult({
            searchResult: 'Unfortunately, this schedule is not possible. Please try again.',
            promoCode: '',
            callNowToBookText: '',
        });
    });

    [
        { promoCode: "AF3-FJK-418", expectedResult: 'Seats available!' },
        { promoCode: "AF5-FJK-454", expectedResult: 'Seats available!' },
    ].forEach(({ promoCode, expectedResult }) => {
        test(`Known promo codes are accepted - ${promoCode}`, { tag: ['@smoke', '@regression', '@critical', '@search_flight_1_009'] }, async ({ searchFlightPage, searchResultPage }) => {
            const discount = getDiscountFromPromoCode(promoCode);
            await searchFlightPage.searchFlight('July', 'December (two years from now)', promoCode);
            await searchResultPage.verifySearchResult({
                searchResult: expectedResult,
                promoCode: `Promotional code ${promoCode} used: ${discount}0% discount!`,
                callNowToBookText: 'Call now on 0800 MARSAIR to book!',
            });
        });

    });

});