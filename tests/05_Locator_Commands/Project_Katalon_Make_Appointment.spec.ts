import{ test, expect, Locator} from '@playwright/test';

test("Verify Katalon Make Appoinment form ",async({page}) =>{

    page.goto('https://katalon-demo-cura.herokuapp.com/')
    page.locator("#btn-make-appointment").click()
    let userName : string = await page.locator('//input[@placeholder="Username"]').first().inputValue();
    let userPwd : string = await page.locator('//input[@aria-describedby="demo_password_label"]').inputValue();
    console.log(userName,userPwd)

    //Fill the details
    let userbox : Locator = page.locator("#txt-username")
    let pwdbox : Locator = page.locator("#txt-password")
    let loginb : Locator = page.locator("//button[starts-with(@class,'btn')]")

    await userbox.fill(userName)
    await pwdbox.fill(userPwd)
    await loginb.click()

    let appoinment : Locator = page.locator("//div[contains(@class,'text-center')]/h2")
    await page.waitForSelector("//div[contains(@class,'text-center')]/h2")

    await expect(appoinment).toHaveText("Make Appointment")


});