import {Page} from"@playwright/test";
export class productPom{
    readonly page:Page;
    constructor(pa:Page){
        this.page=pa;
    }
    //definir les éléments que de cette page:les locators liés à cette page
    elements= {
        //ajouter Produit
        addtocart :()=> this.page.locator ("#add-to-cart-sauce-labs-backpack"),
       remove :()=> this.page.locator("#remove-sauce-labs-backpack"),
        panier :()=> this.page.locator("[data-test='shopping-cart-link']"),
        nbproduit :()=> this.page.locator("[data-test='shopping-cart-badge']"),
        addtocart2: ()=>this.page.locator("#add-to-cart-sauce-labs-bike-light"),
        
    }
    //définir les méthodes
    async ajouterproduit(){
        await this.elements.addtocart().click()
    }
     getremove(){
        return this.elements.remove()
    
    }
    
    getnbpanier(){
        return this.elements.nbproduit()
    }
    async panier(){
        await this.elements.panier().click()
    }
    async ajouterproduitdeux(){
        await this.elements.addtocart2().click()
    }

}