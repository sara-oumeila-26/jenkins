import {test as base, expect} from "@playwright/test"
export const test= base.extend({
//1. export : permet d'exporter notre constante test afin de pouvoir l'importer et l'utiliser dans un autre fichier, notamment notre fichier de test.
// const test : permet de déclarer une constante appelée test. Elle représente notre version personnalisée du test Playwright.
// base.extend() : permet d'étendre le test original de Playwright en ajoutant ou en personnalisant des fixtures.

page: async ({page}, use) =>{
    await page.goto("https://www.saucedemo.com/")
    //await : permet d'attendre que l'opération asynchrone soit terminée avant de passer à la suite.
    // page : représente l'onglet du navigateur.
    //goto() : permet de naviguer vers une URL.
    //"https://www.saucedemo.com/" : c'est l'adresse de notre application.


    await use (page) //Elle permet de transmettre la page préparée au test.
}
})
//ré-export:rendre expect disponible depuis notre fichier test-base.ts,
// afin de pouvoir importer test et expect ensemble dans notre fichier de test
export {expect} 