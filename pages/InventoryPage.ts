
import {Locator, Page, expect} from "@playwright/test";
 
export class InventoryPage {
    readonly page: Page;
    readonly pageTitle: Locator;
    readonly cartBadge: Locator;
    readonly shoppingCartLink: Locator;

    constructor(page: Page) {

        this.page = page;
        this.pageTitle = page.locator('[data-test="title"]');
        this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
        this.shoppingCartLink = page.locator('.shopping_cart_link');
    }

    async expectInventoryPageIsDisplayed(): Promise<void> {
        await expect(this.page).toHaveURL(/inventory/);
        await expect(this.pageTitle).toHaveText('Products');
    }

    async addProductToCart(productName: string): Promise<void> {
        const productContainer = this.page.locator('.inventory_item').filter({hasText: productName});
    
    await productContainer.getByRole('button', { name: 'Add to cart'}).click();
    }

    async expectCartBadgeCount(expectedCount: string): Promise<void> {
        await expect(this.cartBadge).toHaveText(expectedCount);
    }

    async openCart(): Promise<void> {
        await this.shoppingCartLink.click();
    }
}