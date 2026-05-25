import { Locator, Page, expect} from "@playwright/test";

export class CheckoutOverviewPage {

    readonly page: Page;
    readonly pageTitle: Locator;
    readonly paymentInformation: Locator;
    readonly shippingInformation: Locator;
    readonly itemTotal: Locator;
    readonly tax: Locator;
    readonly total: Locator;
    readonly finishButton: Locator;
    readonly cancelButton: Locator;
    
    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]');
        this.paymentInformation = page.locator('[data-test="payment-info-value"]');
        this.shippingInformation = page.locator('[data-test="shipping-info-value"]');
        this.itemTotal = page.locator('[data-test="subtotal-label"]');
        this.tax = page.locator('[data-test="tax-label"]');
        this.total = page.locator('[data-test="total-label"]');
        this.finishButton = page.locator('[data-test="finish"]');
        this.cancelButton = page.locator('[data-test="cancel"]');
    }

    async expectCheckoutOverviewPageIsDisplayed (): Promise <void> {

        await expect(this.page).toHaveURL(/checkout-step-two/);
        await expect(this.pageTitle).toHaveText('Checkout: Overview');

    }

    async expectProductToBeDisplayed(productName: string): Promise <void> {

        await expect(this.page.getByText(productName)).toBeVisible ();
    }

    async expectPaymentSummaryIsDisplayed (): Promise <void> {

        await expect(this.paymentInformation).toBeVisible();

        await expect(this.shippingInformation).toBeVisible();

        await expect(this.itemTotal).toBeVisible();

        await expect(this.tax).toBeVisible();

        await expect(this.total).toBeVisible();


    }

    async finishCheckout (): Promise <void>{

        await this.finishButton.click();
    }

    async cancelCheckout (): Promise <void>{

        await this.cancelButton.click();
    }


    
}