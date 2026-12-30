import{test, expect} from "../Fixtures/test-base" 

test ("login-valide-Fixture", {tag:"@TNR"}, async ({page})=>{
    await page.fill("#user-name","standard_user")
    await page.fill("#password","secret_sauce")
    await page.click("#login-button")
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})
test ("login-invalide-Fixture",{tag:"@sar"}, async ({page})=>{
    await page.fill("#user-name","locked_out_user")
    await page.fill("#password","secret_sauce")
    await page.click("#login-button")
    await expect(page.locator("[data-test='error']")).toHaveText("Epic sadface: Sorry, this user has been locked out.")

})