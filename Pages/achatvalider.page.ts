import { Page } from "@playwright/test";
export class AchatValider {
    readonly page:Page   

    constructor(achat:Page){
        this.page = achat;
    }
    //definir les locators 
    elements = {
        msg: ()=> this.page.locator("[data-test='complete-header']"),
        
    }
      getmsg() {
        return this.elements.msg()  
    }
}