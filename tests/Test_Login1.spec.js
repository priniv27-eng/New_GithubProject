import{Expect, test} from "@playwright/test";

test("Login Test", async({page}) =>
{


 await page.goto('https://www.google.com');

 const title = await page.title();

 console.log(title);
 
 const url =  page.url();

 console.log(url);

});
    