import {Locator, Page, expect} from "@playwright/test";

export class CartPage {

    readonly page: Page;
    readonly cartTitle: Locator;
    readonly checkOutButton: Locator;
    readonly continueShoppingButton: Locator;
    readonly cartItems: Locator;

    constructor(page: Page) {

        this.page = page;
        this.cartTitle = page.locator('[data-test="title"]');
        this.checkOutButton = page.locator('[data-test="checkout"]');
        this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
        this.cartItems = page.locator('[data-test="inventory-item"]');
    }

    async expectCartPageIsDisplayed(): Promise<void> {
        await expect(this.page).toHaveURL(/cart/);
        await expect(this.cartTitle).toHaveText('Your Cart');
    }

    async expectProductToBeDisplayed(productName: string): Promise<void> {
        await expect(this.page.getByText(productName)).toBeVisible();
    }

    async expectCartItemCount(expectedCount: number): Promise<void> {
        await expect(this.cartItems).toHaveCount(expectedCount);
    }

    async continueShopping(): Promise<void> {
        await this.continueShoppingButton.click();
    }

    async checkout(): Promise<void> {
        await this.checkOutButton.click();
    }
}