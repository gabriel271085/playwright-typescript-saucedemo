import { Locator, Page, expect} from "@playwright/test";

export class CheckoutCompletePage {

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly confirmationImage: Locator;
    readonly confirmationMessage: Locator;
    readonly backHomeButton: Locator


    constructor (page: Page) {

        this.page = page
        this.pageTitle = page.locator('[data-test="title"]');
        this.confirmationImage = page.locator('[data-test="pony-express"]')
        this.confirmationMessage = page.locator('[data-test="complete-header"]');
        this.backHomeButton = page.locator('[data-test="back-to-products"]')
    }

    async expectCheckoutCompletePageIsDisplayed(): Promise <void> {

        await expect(this.page).toHaveURL(/checkout-complete/)

        await expect(this.pageTitle).toHaveText ('Checkout: Complete!')

        await expect(this.confirmationImage).toBeVisible ();

        await expect(this.confirmationMessage).toBeVisible();

    } 

    async backHome(): Promise<void> {

          await this.backHomeButton.click ();
    }

}
