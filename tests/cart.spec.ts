import {test} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";
import {CartPage} from "../pages/CartPage";
import {InventoryPage} from "../pages/InventoryPage";
import {users} from "../test-data/users";
import {products} from "../test-data/products";

test.describe('Cart Functionality', () => {

    test('standard user should see selected products in the cart', async ({page}) =>{

        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);

        await loginPage.goto();
        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await inventoryPage.expectInventoryPageIsDisplayed();

        await inventoryPage.addProductToCart(products.backpack.name);

        await inventoryPage.openCart();
        
        await cartPage.expectCartPageIsDisplayed();
        
        await cartPage.expectCartItemCount(1);
        

    })

    
})
