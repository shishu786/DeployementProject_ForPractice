import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { RegisterPage } from "../pages/RegisterPage";
import * as registrationData from "../config/registrationData.json";
import { CommonUtils } from "../pages/CommonUtils";
import { env as prodEnv } from "../config/env.prod";

let registerPage: RegisterPage;

// Given("I am on the registration page", async function () {
//  await this.page.goto(`${this.env.baseURL}`);
//    registerPage = new RegisterPage(this.page);

// });

 Given("I am on the registration page", async function () {
   await this.page.goto("https://parabank.parasoft.com/parabank/register.htm");
  
   registerPage = new RegisterPage(this.page);});

When("I fill all the registration fields using json data", async function () {

   // Wait for registration form to load
    await this.page.waitForSelector("input[name='customer.firstName']", { timeout: 15000 });

    console.log("JSON DATA:", registrationData);


  await registerPage.clickRegisterLink();
  await registerPage.enterFirstName(registrationData.firstName);
  await registerPage.enterLastName(registrationData.lastName);
  await registerPage.enterAddress(registrationData.address);
  await registerPage.enterCity(registrationData.city);
  await registerPage.enterState(registrationData.state);
  await registerPage.enterZipCode(registrationData.zipCode);
  await registerPage.enterPhone(registrationData.phone);
  await registerPage.enterSSN(registrationData.ssn);

  const uniqueUsername = CommonUtils.generateUniqueUsername();
  console.log("Generated Username:", uniqueUsername);
  
  await registerPage.enterUsername(uniqueUsername);
  await registerPage.enterPassword(registrationData.password);
  await registerPage.enterConfirmPassword(registrationData.confirmPassword);

  await this.page.waitForTimeout(3000);
});

When("I submit the registration form", { timeout: 20000 }, async function () {
  await registerPage.clickRegister();
});


Then(
  "I should be registered successfully",
  { timeout: 20000 },
  async function () {
    
    // Wait for the success message
    await expect(
      this.page.locator("#rightPanel h1")
    ).toHaveText(/Welcome/i, { timeout: 15000 });

    // Validate browser tab title
    await expect(this.page).toHaveTitle(
      "ParaBank | Customer Created",
      { timeout: 15000 }
    );

    // Optional pause for debugging
    // await this.page.pause();
  }
);

