import { BasePage } from "./BasePage";

import { Page } from "playwright";

export class RegisterPage extends BasePage {

  constructor(page: Page) {
    super(page);   // VERY IMPORTANT — passes page to BasePage
  }

  // Private Locators
  private registerLink = this.page.locator("//a[normalize-space()='Register']");
  private firstNameInput = this.page.locator("//input[@id='customer.firstName']");
  private lastNameInput = this.page.locator("//input[@id='customer.lastName']");   
  private addressInput = this.page.locator("(//input[@id='customer.address.street'])[1]");
  private cityInput = this.page.locator("//input[@id='customer.address.city']");
  private stateInput = this.page.locator("//input[@id='customer.address.state']");
  private zipCodeInput = this.page.locator("//input[@id='customer.address.zipCode']");
  private phoneInput = this.page.locator("//input[@id='customer.phoneNumber']");
  private ssnInput = this.page.locator("//input[@id='customer.ssn']");
  private usernameInput = this.page.locator("//input[@id='customer.username']");
  private passwordInput = this.page.locator("//input[@id='customer.password']");
  private confirmPasswordInput = this.page.locator("//input[@id='repeatedPassword']");
  private registerButton = this.page.locator("input[type='submit'][value='Register']");

  // Methods
  async clickRegisterLink() {
    await this.registerLink.click();
  }
  
  async enterFirstName(value: string) {
    await this.firstNameInput.click();
    await this.firstNameInput.fill(value);
  }

  async enterLastName(value: string) {
    await this.lastNameInput.click();
    await this.lastNameInput.fill(value);
  }

  async enterAddress(value: string) {
    await this.addressInput.click();
    await this.addressInput.fill(value);
  }

  async enterCity(value: string) {
    await this.cityInput.click();
    await this.cityInput.fill(value);
  }

  async enterState(value: string) {
    await this.stateInput.click();
    await this.stateInput.fill(value);
  }

  async enterZipCode(value: string) {
    await this.zipCodeInput.click();
    await this.zipCodeInput.fill(value);
  }

  async enterPhone(value: string) {
    await this.phoneInput.click();
    await this.phoneInput.fill(value);
  }

  async enterSSN(value: string) {
    await this.ssnInput.click();
    await this.ssnInput.fill(value);
  }

  async enterUsername(value: string) {
    await this.usernameInput.click();
    await this.usernameInput.fill(value);
  }

  async enterPassword(value: string) {
    await this.passwordInput.click();
    await this.passwordInput.fill(value);
  }

  async enterConfirmPassword(value: string) {
    await this.confirmPasswordInput.click();
    await this.confirmPasswordInput.fill(value);
  }

  async clickRegister() {
  await this.registerButton.waitFor({ state: "visible" });

  // Much faster and more stable than waitForNavigation
  await Promise.all([
    this.page.waitForURL("**/register.htm", { timeout: 15000 }),
    this.registerButton.click()
  ]);
}


  }



