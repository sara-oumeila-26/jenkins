import{test, expect}from "@playwright/test"
test("login valide", async ({page})=>{
    //visiter le site 
    await page.goto("https://www.saucedemo.com/")
    //verifier qu'on est bien sur la page login
    await expect(page).toHaveTitle("Swag Labs")
    //saisir le user name
    await page.locator("#user-name").fill("standard_user")
    //saisir le mot de passe
    await page.locator("#password").fill("secret_sauce")
    //cliquer sur login
    await page.locator("#login-button").click()
    //verifier qu'on est bien redirigé vers la page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
     


})