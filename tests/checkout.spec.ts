import {test} from '../fixtures/testFixtures';
import {CheckoutCompletePage} from "../pages/CheckoutCompletePage";
import {users} from "../test-data/users";
import {products} from "../test-data/products";
import {checkoutData} from "../test-data/checkoutData";

test.describe('Checkout Flow', () =>{

    test('@e2e standard user should complete checkout successfully', async ({loginPage, inventoryPage, cartPage, checkoutCompletePage, checkoutInformationPage, checkoutOverviewPage}) =>{

        await test.step('User logs in successfully', async () => {

            await loginPage.goto();
            await loginPage.login(
                users.standardUser.username,
                users.standardUser.password
            );

            await inventoryPage.expectInventoryPageIsDisplayed();

        });

        await test.step('User adds two products to the cart', async () =>{
        
            await inventoryPage.addProductToCart(products.backpack.name);
            await inventoryPage.addProductToCart(products.bikeLight.name);

        })
       
        await test.step('User reviews selected products in the cart', async () =>{
            
            await inventoryPage.openCart();
        
            await cartPage.expectCartPageIsDisplayed();
            await cartPage.expectProductToBeDisplayed(products.backpack.name);
            await cartPage.expectProductToBeDisplayed(products.bikeLight.name);
            await cartPage.expectCartItemCount(2);

        })

        await test.step('User fills checkout information', async ()=>{

            await cartPage.checkout();

            await checkoutInformationPage.expectCheckoutInformationPageIsDisplayed();
            await checkoutInformationPage.fillCheckoutInformationForm(
            checkoutData.standardUserInformation.firstName,
            checkoutData.standardUserInformation.lastName,
            checkoutData.standardUserInformation.postalCode
            );

        })
        
        await test.step('User reviews checkout overview', async ()=>{

            await checkoutInformationPage.clickContinueButton();

            await checkoutOverviewPage.expectCheckoutOverviewPageIsDisplayed();
            await checkoutOverviewPage.expectProductToBeDisplayed(products.backpack.name)
            await checkoutOverviewPage.expectProductToBeDisplayed(products.bikeLight.name)
            await checkoutOverviewPage.expectPaymentSummaryIsDisplayed ();
        })
        
        await test.step('User completes checkout', async ()=>{
        
            await checkoutOverviewPage.finishCheckout();

            await checkoutCompletePage.expectCheckoutCompletePageIsDisplayed();

        })

        await test.step('User returns to the inventory page', async ()=>{
        
            await checkoutCompletePage.backHome()
            await inventoryPage.expectInventoryPageIsDisplayed();
        })
        

    })

})



