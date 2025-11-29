import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { LoginPage } from "../pages/Login";

let loginPage: LoginPage;

Given("I am on the login page", async function () {
  await this.page.goto(`${this.env.baseURL}`);
  loginPage = new LoginPage(this.page);
});

When(
  "I enter valid username {string} and password {string}",
  async function (username: string, password: string) {
    await loginPage.enterUsername(username);
    await loginPage.enterPassword(password);
  }
);

When("I click the login button", async function () {
  await loginPage.clickLoginButton();
});

// Then(
//   "I should be redirected to the dashboard page",
//   async function () {
//     await expect(
//       this.page.locator("#rightPanel h1")
//     ).toHaveText(/Welcome/i, { timeout: 15000 });

//     // Validate browser tab title
//     await expect(this.page).toHaveTitle(
//       "ParaBank | Customer Created",
//       { timeout: 15000 }
//     );

//   }
// );
