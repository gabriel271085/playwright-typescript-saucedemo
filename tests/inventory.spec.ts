import {test} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";
import {InventoryPage} from "../pages/InventoryPage";
import {users} from "../test-data/users";
import {products} from "../test-data/products";

test.describe('Saucedemo Inventory', () => {

    test('standar user should add a product to the cart', async ({page}) => {
        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        await loginPage.goto();
        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );
        
        await inventoryPage.expectInventoryPageIsDisplayed();

        await inventoryPage.addProductToCart(products.backpack.name);

        await inventoryPage.expectCartBadgeCount('1');
    });

})
