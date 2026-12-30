import { Page } from "@playwright/test";
export class RemplirCoordonnees {
    readonly page:Page   

    constructor(cor:Page){
        this.page = cor;
    }
    //definir les locators 
    elements = {
        firstname: ()=> this.page.locator("#first-name"),
        lastname :()=> this.page.locator("#last-name"),
        codepostal :() => this.page.locator("#postal-code"),
        continue:() =>this.page.locator("#continue")
    }
    //definir les methodes
     async saisirfirstname ( first:string) {
        await this.elements.firstname().fill(first)
    
    } 
    async saisirlastname ( last:string ) {
        await this.elements.lastname().fill(last)  
    }
    async saisircodepostal (code:string ) {
        await this.elements.codepostal().fill(code)  
    }
    async cliquecontinue () {
        await this.elements.continue().click()  
    }
}