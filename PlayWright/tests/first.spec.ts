import {test,expect} from "@playwright/test";

test("first test",async({page})=>{

  await page.goto("https://demo.nopcommerce.com/");

  let title=await page.title();

  console.log("title",title);

   expect(await page.title()).toBe("nopCommerce demo store. Home page title");
 
   await expect(page).toHaveTitle("nopCommerce demo store. Home page title");

   await page.waitForTimeout(9000);

})

test("second test",async({page})=>{

  await page.goto("https://demo.nopcommerce.com/");
 let title=await page.title();

  console.log("title",title);

   expect(await page.title()).toBe("nopCommerce demo store. Home page title");
  await page.waitForTimeout(9000);

})