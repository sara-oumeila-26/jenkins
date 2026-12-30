import {test, expect} from "../Fixtures/fixturesPom-base" 

//valide
test ("login-valide-Fixture", async({loginPomValide})=>{ //loginPom est une instance de la classe loginPom
//
     await expect(loginPomValide.page).toHaveURL("https://www.saucedemo.com/inventory.html")
})
//invalide
test ("login-invalide-Fixture", async({loginPomInv})=>{

     await expect(await loginPomInv.getMessageErreurText()).toBe("Epic sadface: Sorry, this user has been locked out.")
})