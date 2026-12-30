import { Page } from "@playwright/test";
export class loginPom {
    readonly page:Page   

    constructor(p:Page){
        this.page = p;
    }
    //definir les locators 
    elements = {
        username: ()=> this.page.locator("#user-name"),
        password :()=> this.page.locator("#password"),
        loginButton :() => this.page.locator("#login-button"),
        messageErreur :() => this.page.locator("[data-test='error']") 
    }
    //définir les méthodes
    async saisirUsername ( u:string) {
        await this.elements.username().fill(u)
    
    } 
    async saisirPassword ( p:string ) {
        await this.elements.password().fill(p)  
    }
    async loginButton () {
        await this.elements.loginButton().click()  
    }
    //return: retourne un résultat, 
    // cette methode permet de récuperer le msg d'erreur sans promise elle retourne un locator

    getMessageErreur () { //recuperer juste le locator
        return this.elements.messageErreur() //on a pas besoin de l'action 
    }
    //Syntaxe: recupérer le message d'erreur avec textContent 
    async getMessageErreurText():Promise <string | null> {
        return await this.elements.messageErreur().textContent()
    }
    //Boolean
     getMessageErreurVisible():Promise <boolean> {
        return  this.elements.messageErreur().isVisible()
    }

    //methode optimale
    async loginToup (u:string , pass:string){
        await this.saisirUsername(u)
        await this.saisirPassword(pass)
        await this.loginButton()
    }
    

}