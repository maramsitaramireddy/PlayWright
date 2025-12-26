import {test,expect, Locator} from "@playwright/test";

test("first test",async({page})=>{

  await page.goto("https://demowebshop.tricentis.com/login");


  await page.locator("a.ico-register").click();
  const registTitle=page.locator("div.page-title h1");
  console.log("registTitle:",await registTitle.textContent());
  const text2=await registTitle.textContent();
  expect( text2).toEqual("Register");
  await page.locator("input#gender-male").check();
  await page.locator("input#FirstName").fill("John"); 
  await page.locator("input#LastName").fill("Deepak"); 

 await page.waitForTimeout(2000);

 /*

  tagname.class
  tagname#id

 */


})