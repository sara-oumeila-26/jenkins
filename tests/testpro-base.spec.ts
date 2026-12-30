import {test, expect} from "../Fixtures/testpro-base" 
//valide
test ("login-valide-Fixture", async({loggedPage})=>{

     await expect(loggedPage).toHaveURL("https://www.saucedemo.com/inventory.html")
})
//invalide
test ("login-invalide-Fixture", async({invaloggedPage})=>{

     await expect(invaloggedPage.locator("[data-test='error']")).toHaveText("Epic sadface: Sorry, this user has been locked out.")
})