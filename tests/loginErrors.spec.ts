import {test} from '@playwright/test';
import {LoginPage} from "../pages/LoginPage";
import {users} from "../test-data/users";
import { errorMessages } from "../test-data/errorMessages";

test.describe('Expected errors in login page', () =>{

    test ('locked out user should not be able to login', async ({page})=>{

         const loginPage = new LoginPage (page);


         await loginPage.goto();
         await loginPage.login(
            users.lockedUser.username,
            users.lockedUser.password
        ) 

        await loginPage.expectLoginErrorMessage (errorMessages.locked_out_user.errorMessage);

    });

    test ('not registered usershould not be able to login',async ({page}) =>{

        const loginPage = new LoginPage (page);

        await loginPage.goto();
        await loginPage.login(
            users.notRegisteredUser.username,
            users.notRegisteredUser.password
        )

        await loginPage.expectLoginErrorMessage (errorMessages.not_registered_user.errorMessage);
    } )
 

})