import {test, expect} from "@playwright/test"
// on doit creer un lien entre page et pom
import { loginPom } from "../Pages/login.page"
import { productPom } from "../Pages/product.page";
import { PanierPom } from "../Pages/panier.page";
import { RemplirCoordonnees } from "../Pages/info.page";
import { ValiderAchat } from "../Pages/valide.page";
import { AchatValider } from "../Pages/achatvalider.page";


//declarer une variable qui va contenir la page pomlogin ry pomproduct
let log:loginPom;
let produit:productPom;
let panier:PanierPom;
let inf:RemplirCoordonnees;
let valide:ValiderAchat;
let achatok: AchatValider;

test.beforeEach("setup login", async ({page})=>{ //donner le nom qu'on comprends
    await page.goto("https://www.saucedemo.com/")
    //creer instance pom qui va nous passer à la page pom : (un badge)
     produit= new productPom(page)
     log =new loginPom(page)
     panier = new PanierPom(page)
     inf =new RemplirCoordonnees(page)
     valide= new ValiderAchat(page)
     achatok= new AchatValider(page)

     await log.loginToup("standard_user","secret_sauce")

})
//parcours
test("Parcours produit",{ tag:"@pa"},async ({page})=>{
    //login
    //await log.saisirUsername("standard_user")
    //await log.saisirPassword("secret_sauce")
    //await log.loginButton()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    
    //ajouter produit
    await produit.ajouterproduit()
    await expect(produit.getremove()).toBeVisible()
    await expect(produit.getnbpanier()).toHaveCount(1)
    await produit.panier()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
    
    //verifier que le 1er produit est ajouté , remove cliquerpuis continuer shopping
    await expect(panier.getaffichepremierproduit()).toHaveText("1")
    await panier.cliqueremove()
    await panier.cliquecontinueshopping()
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

    //ajouter 1er et 2eme produit
    await produit.ajouterproduit()
    await produit.ajouterproduitdeux()
    await expect(produit.getnbpanier()).toHaveText("2")
    await produit.panier()
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
     
    await panier.cliquecheckout() //cliquer sur checkout
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html") 

    //remplir les coordonnees
    await inf.saisirfirstname ("Sara")
    await inf.saisirlastname("Oumeila")
    await inf.saisircodepostal("94230")
    await inf.cliquecontinue()  //cliquer sur continue
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html") 

    //valider l'achat en cliqaunt sur finish
    await valide.cliquefinish()
    await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html")

    //afficher msg 
    await expect(achatok.getmsg()).toHaveText("Thank you for your order!")







    
}
)