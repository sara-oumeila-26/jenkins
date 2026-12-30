//Importer notre fixture personnalisée
//- ../ : permet de remonter d'un niveau dans l'arborescence.
//Fixtures/test-base : indique le dossier et le fichier depuis lesquels on importe.
//Pourquoi ne pas importer directement depuis @playwright/test ?
//Parce que nous voulons utiliser notre test personnalisé, 
//qui ouvre automatiquement SauceDemo grâce à notre fixture.
import {test, expect} from "../Fixtures/saraFixture-base"
test("login-valide-Fixture", {tag: "@TNR"}, async ({page}) => {
    await page.fill("#user-name", "standard_user");

    await page.fill("#password", "secret_sauce")

    await page.click("#login-button")

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
})
