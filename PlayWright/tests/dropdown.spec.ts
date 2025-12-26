

import {test,expect} from "@playwright/test";
test("first test",async({page})=>{
  await page.goto("https://demowebshop.tricentis.com/");
  await page.locator("ul.top-menu li:nth-child(7)").click();
  let text1=await page.locator("div.breadcrumb>ul>li:nth-child(2)>strong").textContent();
  console.log("text1",text1);
  expect(text1).toEqual("Gift Cards");
  await page.locator("select#products-orderby").selectOption("Price: High to Low");
  await page.locator("div.item-box:nth-child(1)").locator("input[value='Add to cart']:nth-child(1)").click();
  await page.locator("input.recipient-name").fill("John Doe");
  await page.locator("input.sender-name").fill("Rose");
  await page.locator("input#add-to-cart-button-4").click();
  await page.waitForTimeout(8000);

})