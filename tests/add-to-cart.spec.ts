import {test, expect} from "@playwright/test"

test.beforeEach("setup", async ({page})=>{
    //visiter le site
    await page.goto("https://www.saucedemo.com/")
})

test("Parcours ajouter produit",{tag: ["@E2E","@TNR"]}, async ({page})=>{
    //remplir les champs de : user et passeword 
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    //cliquer sur le button login 
    await page.locator("#login-button").click()
    //verification de la page 
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

    

    //ajouter un produit 
    await page.locator("[data-test= 'add-to-cart-sauce-labs-backpack']").click()
    //verifier que le button remove affiche correctement
    await expect ( page.locator ("#remove-sauce-labs-backpack")).toBeVisible()
    //verifier que le panier a un produit 
    await expect(page.locator("[data-test= 'shopping-cart-link']")).toHaveCount(1) 
    //
    await page.locator("[data-test= 'shopping-cart-badge']").click()
    //verifier le url 
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
})