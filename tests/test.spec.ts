import {test, expect } from "@playwright/test"

test("login",async function({page}){
    
    await page.goto("https://www.saucedemo.com/")



})

test("login2",async ({page}) =>{
    
    await page.goto("https://www.saucedemo.com/")
    //assertion
    await expect(page).toHaveTitle("Swag Labs")
})