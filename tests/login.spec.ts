import {expect} from '@playwright/test';
import {test} from '../fixtures/testFixtures';
import {LoginPage} from "../pages/LoginPage";
import {users} from "../test-data/users";

test.describe('SauceDemo Login', () => {
    
    test('standard user should be able to login successfully', async ({loginPage, inventoryPage}) => {

        await loginPage.goto();
        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await inventoryPage.expectInventoryPageIsDisplayed();
    })

})