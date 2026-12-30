import { Page } from "@playwright/test";
export class PanierPom {
    readonly page: Page

    constructor(panier: Page) {
        this.page = panier;
    }
    //definir les locators 
    elements = {
        //1er produit 
        produit1: () => this.page.locator("[data-test='item-quantity']"),
        btremove: () => this.page.locator("#remove-sauce-labs-backpack"),
        continueshopping: () => this.page.locator("#continue-shopping"),
        checkout: () => this.page.locator("#checkout")

    }
    //definir les methodes 
    getaffichepremierproduit() {
        return this.elements.produit1()
    }
    async cliqueremove() {
        await this.elements.btremove().click()
    }
    async cliquecontinueshopping() {
        await this.elements.continueshopping().click()
    }
    async cliquecheckout() {
        await this.elements.checkout().click()
    }
}