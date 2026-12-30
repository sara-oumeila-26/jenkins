import {test as base , expect} from "@playwright/test"
export const test= base.extend({ //ajouter , modofier des fixture: grace a extend
        //test =base: c'est la version custom (personnalisé) remplace notre test original 
    page:async ({page},use)=>{ // fct qui permet de transmettre cette page au test 
        await page.goto("https://www.saucedemo.com/")
        await use(page) //on doit l'ajouter sinon on pourra pas l'executer
    }
})
export {expect} //un reexport  d'expect afin d'utiliser dans notre fichier test 