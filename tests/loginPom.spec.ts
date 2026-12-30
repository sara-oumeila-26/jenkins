import {test, expect} from "@playwright/test"
// on doit creer un lien entre page et pom
import { loginPom } from "../Pages/login.page"
//declarer une variable qui va contenir la page pomlogin
let lp:loginPom;
test.beforeEach("setup login", async ({page})=>{ //donner le nom qu'on comprends
    await page.goto("https://www.saucedemo.com/")
    //creer instance pom qui va nous passer à la page pom : (un badge)
    lp = new loginPom(page)
})

//test
test ("test valide", {tag :"@pom"} ,async ({page})=>{
    await lp.saisirUsername("standard_user")
    await lp.saisirPassword("secret_sauce")
    await lp.loginButton()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})

test("login invalide" , {tag:"@inva"},async ({page})=>{
    await lp.saisirUsername("sara")
    await lp.saisirPassword("sara1234")
    await lp.loginButton()
    //await expect(lp.getMessageErreur()).toHaveText("Epic sadface: Username and password do not match any user in this service")
    //await expect(lp.getMessageErreur()).toBeVisible()
    //await expect(lp.getMessageErreur()).toHaveText("Epic sadface: Username and password do not match any user in this service")

    //await expect(await lp.getMessageErreurText()).toBe(true)

    //on test avec le boolean
    await expect(await lp.getMessageErreurVisible()).toBe(true)
})