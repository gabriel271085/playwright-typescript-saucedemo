import {test} from '../fixtures/testFixtures';
import {LoginPage} from "../pages/LoginPage";
import {CartPage} from "../pages/CartPage";
import {InventoryPage} from "../pages/InventoryPage";
import {users} from "../test-data/users";
import {products} from "../test-data/products";

test.describe('Cart Functionality', () => {

    test('@smoke standard user should see selected products in the cart', async ({loginPage, inventoryPage, cartPage}) =>{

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
