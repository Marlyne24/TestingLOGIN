export class LoginPage {
  constructor(page) {
    this.page = page;

    this.LinkloginClick = page.locator('#login2');
    this.UsernameInput = page.locator('#loginusername');
    this.PasswordInput = page.locator('#loginpassword');
    this.Buttononclick = page.locator('button[onclick="logIn()"]');
  }

  async navigateToLoginPage() {
    await this.page.goto('https://www.demoblaze.com/');
  }

  async login(username, password) {
    await this.LinkloginClick.click();
    await this.UsernameInput.fill(username);
    await this.PasswordInput.fill(password);
    await this.Buttononclick.click();
  }
}