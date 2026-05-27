import {users} from "../test-data/users";
import { errorMessages } from "../test-data/errorMessages";
import {test} from '../fixtures/testFixtures';

test.describe('Expected errors in login page', () =>{

    test ('@smoke locked out user should not be able to login', async ({loginPage})=>{

         await loginPage.goto();
         await loginPage.login(
            users.lockedUser.username,
            users.lockedUser.password
        ) 

        await loginPage.expectLoginErrorMessage (errorMessages.locked_out_user.errorMessage);

    });

    test ('@smoke not registered usershould not be able to login',async ({loginPage}) =>{

     
        await loginPage.goto();
        await loginPage.login(
            users.notRegisteredUser.username,
            users.notRegisteredUser.password
        )

        await loginPage.expectLoginErrorMessage (errorMessages.not_registered_user.errorMessage);
    } )
 

})