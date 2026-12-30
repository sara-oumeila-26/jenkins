import { Page } from "@playwright/test";
export class ValiderAchat {
    readonly page:Page   

    constructor(valide:Page){
        this.page = valide;
    }
    //definir les locators 
    elements = {
        finish: ()=> this.page.locator("#finish"),
        
    }
    async cliquefinish () {
        await this.elements.finish().click()  
    }
}