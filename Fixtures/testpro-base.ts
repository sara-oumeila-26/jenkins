import {test as base,expect, Page} from "@playwright/test"
//chaque test va devoir sa propre page
type Fixtures={
    loggedPage:Page
    invaloggedPage : Page
}
export const test =base.extend <Fixtures> ({ //recuperer notre fixture
    loggedPage: async({page },use) =>{
        await page.goto("https://www.saucedemo.com/")
         await page.fill("#user-name","standard_user")
         await page.fill("#password","secret_sauce")
         await page.click("#login-button")
          await use(page)
    },
    invaloggedPage: async ({page},use)=>{
        await page.goto("https://www.saucedemo.com/")
        await page.fill("#user-name","locked_out_user")
        await page.fill("#password","secret_sauce")
        await page.click("#login-button")
        await use(page)

    }
})

export {expect}

