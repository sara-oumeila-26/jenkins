import {test, expect} from "@playwright/test"
import { loginPom } from "../Pages/login.page"
//fs :file systeme pour lire le fichier csv , on doit avoir le plugin 
import fs from "fs"
//importer un parseur pour convertir un csv en javaScript
import {parse} from "csv-parse/sync"
import path from "path" //detecter l'emplacement le chemin de notre jdd

let lp : loginPom
//dirname:dossier courant 
const users=parse(fs.readFileSync(path.join(__dirname,"../Data/JDD.csv")),{
    columns: true, //la 1ere ligne n,'est pas prise en consideration etq jdd
    skip_empty_lines:true, //eliminer les lignes vides
})

test("LoginJDD", async ({page})=>{
    //cree l'instance
    lp = new loginPom (page)
    //!: non null assetion operator/ni null ni undefined
    for(const user of users!)   {
        await page.goto("https://www.saucedemo.com/")
        await lp.saisirUsername(user!.username)
        await lp.saisirPassword(user!.password)
        await lp.loginButton()
        //
        if (user!.result=="ok"){

            await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
        }
        else
            await expect( await lp.getMessageErreurVisible()).toBe(true)
        

    }
    
})