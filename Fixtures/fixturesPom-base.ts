import{test as base, expect, Page} from "@playwright/test"
import {loginPom} from "../Pages/login.page" //importer la classe loginPom,Parce que nous allons utiliser ses méthodes dans nos fixtures
type Fixture={
    //3 pages 
    initPage: Page //: nom de notre fixture:son type.
    loginPomValide :loginPom //alia (une instance)
    loginPomInv :loginPom //oginPomValide: loginPom signifie que notre fixture loginPomValide sera une instance de la classe loginPom.
}
export const test = base.extend<Fixture>({ //<Fixture> : indique à TypeScript les types des fixtures que nous allons créer.
    //premiere fixture: page initiale
    initPage: async({page},use)=>{
        await page.goto("https://www.saucedemo.com/")
        await use(page)
    },
    //deuxieme fixture: page valide
    //on crée une instance (un objet) de notre classe loginPom
    loginPomValide: async({initPage},use)=>{
        const lp = new loginPom(initPage) //initPage : la page qu'on transmet au constructeur.
        await lp.loginToup("standard_user","secret_sauce")
        await use(lp)
    },
    //3eme fixture:page invalide
    loginPomInv: async({initPage},use)=>{
     
        const lp = new loginPom(initPage)
        await lp.loginToup("locked_out_user","secret_sauce")
        await use(lp)
    }
})
export {expect}
