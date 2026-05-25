import {test} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";
import {InventoryPage} from "../pages/InventoryPage";
import {CartPage} from "../pages/CartPage";
import {CheckoutInformationPage} from "../pages/CheckoutInformationPage";
import {CheckoutOverviewPage} from "../pages/CheckoutOverviewPage";
import {CheckoutCompletePage} from "../pages/CheckoutCompletePage";
import {users} from "../test-data/users";
import {products} from "../test-data/products";
import {checkoutData} from "../test-data/checkoutData";

console.log('CheckoutCompletePage import:', CheckoutCompletePage);

test.describe('Checkout Information', () =>{

    test('standard user should be able to fill checkout information form', async ({page}) =>{


        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);
        const cartPage = new CartPage(page);
        const checkoutInformationPage = new CheckoutInformationPage(page);
        const checkoutOverviewPage = new CheckoutOverviewPage(page);
        const checkoutCompletePage = new CheckoutCompletePage(page);


        await loginPage.goto();
        await loginPage.login(
            users.standardUser.username,
            users.standardUser.password
        );

        await inventoryPage.expectInventoryPageIsDisplayed();
        await inventoryPage.addProductToCart(products.backpack.name);
        await inventoryPage.addProductToCart(products.bikeLight.name);
        await inventoryPage.openCart();

        await cartPage.expectCartPageIsDisplayed();
        await cartPage.expectProductToBeDisplayed(products.backpack.name);
        await cartPage.expectProductToBeDisplayed(products.bikeLight.name);
        await cartPage.expectCartItemCount(2);
        await cartPage.checkout();

        await checkoutInformationPage.expectCheckoutInformationPageIsDisplayed();
        await checkoutInformationPage.fillCheckoutInformationForm(
            checkoutData.standarUserInformation.firstName,
            checkoutData.standarUserInformation.lastName,
            checkoutData.standarUserInformation.postalCode
        );
        await checkoutInformationPage.clickContinueButton();

        await checkoutOverviewPage.expectCheckoutOverviewPageIsDisplayed();
        await checkoutOverviewPage.expectProductToBeDisplayed(products.backpack.name)
        await checkoutOverviewPage.expectProductToBeDisplayed(products.bikeLight.name)
        await checkoutOverviewPage.expectPaymentSummaryIsDisplayed ();
        await checkoutOverviewPage.finishCheckout();

        await checkoutCompletePage.expectCheckoutCompletePageIsDisplayed();
        await checkoutCompletePage.backHome()
        await inventoryPage.expectInventoryPageIsDisplayed();




    })

})



