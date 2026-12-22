import { test } from '@playwright/test';
import { LoginPage } from '../Pages/LoginPage';

test('Login test', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.navigateToLoginPage();
  await loginPage.login('Test100011', '12345');
  await loginPage .login('Test100021', '123456');
});