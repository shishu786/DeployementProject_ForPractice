import { BasePage } from "./BasePage";
import { Page } from "playwright";
export class LoginPage extends BasePage {
    constructor(page: Page) {
        super(page); // VERY IMPORTANT — passes page to BasePage
    }


private userName=this.page.locator("//input[@name='username']");
private password=this.page.locator("//input[@name='password']");
private loginButton=this.page.locator("//input[@value='Log In']");


async enterUsername(username: string) {
    await this.userName.fill(username);
}

async enterPassword(password: string) {
    await this.password.fill(password);
}

async clickLoginButton() {
    await this.loginButton.click();
}

}