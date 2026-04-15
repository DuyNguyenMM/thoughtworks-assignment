import { test as base } from '@playwright/test';
import { SearchFlightPage } from '../pages/search-flight/pages';
import { SharedPage } from '../share/page';
import { SearchResultPage } from '../pages/search-result/pages';

type Fixtures = {
  searchFlightPage: SearchFlightPage;
  sharedPage: SharedPage;
  searchResultPage: SearchResultPage;
};

export const test = base.extend<Fixtures>({
  page: async ({ page }, use) => {
    await page.goto('/NguyenThanhDuy');
    await use(page);
  },
  searchFlightPage: async ({ page }, use) => {
    await use(new SearchFlightPage(page));
  },
  searchResultPage: async ({ page }, use) => {
    await use(new SearchResultPage(page));
  },
  sharedPage: async ({ page }, use) => {
    await use(new SharedPage(page));
  },

});

export { expect } from '@playwright/test';
