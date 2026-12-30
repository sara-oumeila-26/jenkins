import {test, expect} from "@playwright/test"

//HOOKS:éxecuter automatiquement avant et apres chaque test
test.beforeEach("setup",async ({page})=>{
     //visiter le site 
    await page.goto("https://www.saucedemo.com/")
     //verifier qu'on est bien sur la page login
    await expect(page).toHaveTitle("Swag Labs")
})
//testInfo:objet fourni automatiquement par playwright,fournit les info sur le test executé
test.afterEach("tearDown",async ({page},testInfo)=>{ 
    console.log("nom de test:",testInfo.title)
    console.log("statut", testInfo.status)
    console.log("duree", testInfo.duration)
   await page.screenshot({path:`screenshots/${testInfo.title}.png`,fullPage:true})
   await page.context().clearCookies()
   await page.evaluate(()=>localStorage.clear())
})
//ajouter des tags pour cibler le test
test("login valide",{tag:["@smoke","@invalide"]}, async ({page})=>{
    //visiter le site 
   // await page.goto("https://www.saucedemo.com/")
    //verifier qu'on est bien sur la page login
    //await expect(page).toHaveTitle("Swag Labs")
    //saisir le user name
    await page.getByRole("textbox",{name:"Username"}).fill("standard_user")
    //saisir le mot de passe
    await page.getByRole("textbox",{name:"Password"}).fill("secret_sauce")
    //cliquer sur login
    await page.getByRole("button",{name:"Login"}).click()
    //verifier qu'on est bien redirigé vers la page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    //faire une capture d'écran
    await page.screenshot({path:"login valide.png",fullPage:true})
    
})

test("logininvalide",{tag:["@TNR","@invalide"]}, async({page})=> {
//visiter le site 
   // await page.goto("https://www.saucedemo.com/")
   //verifier qu'on est bien sur la page login
    //await expect(page).toHaveTitle("Swag Labs")
    
//verifier qu'on est bien sur la page login
   await page.getByRole("generic")
//saisir un faux user name 
    await page.getByRole("textbox",{name:"Username"}).fill("kkhh")
    //saisir le mot de passe
    await page.getByRole("textbox",{name:"Password"}).fill("sar")
    
    //cliquer sur login
    await page.getByRole("button",{name:"Login"}).click() 

//assertion
   await expect(page.locator('[data-test="error"]')).toHaveText("Epic sadface: Username and password do not match any user in this service")   
//faire capture
    await page.screenshot({path:"login-invalide.png",fullPage:true})
})