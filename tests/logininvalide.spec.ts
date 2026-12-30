import {test, expect} from "@playwright/test"
test("logininvalide", async({page})=> {
//visiter le site 
    await page.goto("https://www.saucedemo.com/")
//verifier qu'on est bien sur la page login
    await expect(page).toHaveTitle("Swag Labs")
//saisir un faux user name 
    await page.locator("#user-name").fill("user")
    //saisir le mot de passe
    await page.locator("#password").fill("user") 
 //cliquer sur login
    await page.locator("#login-button").click()  

//assertion
   await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: Username and password do not match any user in this service")   

})