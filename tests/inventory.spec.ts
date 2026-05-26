import {test} from '../fixtures/testFixtures';
import {users} from "../test-data/users";
import {products} from "../test-data/products";

test.describe('Saucedemo Inventory', () => {

    test('standar user should add a product to the cart', async ({loginPage, inventoryPage}) => {
       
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
