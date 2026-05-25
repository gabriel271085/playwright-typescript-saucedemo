import {Locator, Page, expect} from "@playwright/test";

export class CheckoutInformationPage {
    
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly postalCodeInput: Locator;
    readonly continueButton: Locator;
    readonly cancelButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]')
        this.firstNameInput = page.locator('[data-test="firstName"]');
        this.lastNameInput = page.locator ('[data-test="lastName"]');
        this.postalCodeInput = page.locator ('[data-test="postalCode"]');
        this.continueButton = page.locator ('[data-test="continue"]');
        this.cancelButton = page.locator ('[data-test="cancel"]');
    }

    async expectCheckoutInformationPageIsDisplayed (): Promise<void> {
        await expect(this.page).toHaveURL(/checkout-step-one/);
        await expect(this.pageTitle).toHaveText('Checkout: Your Information');
    }

    async fillCheckoutInformationForm (firstName: string, lastName: string, postalCode: string): Promise<void> {
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.postalCodeInput.fill(postalCode);
    }
    
    async clickContinueButton (): Promise<void> {
        await this.continueButton.click();
    }

    async clickCancelButton (): Promise<void> {
        await this.cancelButton.click();
    }
}
