import {test ,expect} from "@playwright/test"
import { loginPom } from "../Pages/login.page"


//creer une variable qui contient notre page:badge
let lps: loginPom;

test.beforeEach("setup", async ({page})=>{
    //visiter le site
    await page.goto("")
    //initialiser
    lps =new loginPom (page)
    await lps.loginToup("standard_user","secret_sauce")
})