import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { PASSWORD, USERS } from './testData';

test.describe('Вхід (Login)', () => {
  test('1. Успішний вхід standard_user', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.open();
    await login.login(USERS.standard, PASSWORD);

    await expect(inventory.pageTitle()).toHaveText('Products');
  });

  test('2. Заблокований користувач locked_out_user', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.login(USERS.lockedOut, PASSWORD);

    await expect(login.error()).toContainText('locked out');
  });

  test('3. Порожні поля — помилка про обовʼязкове імʼя користувача', async ({ page }) => {
    const login = new LoginPage(page);

    await login.open();
    await login.submitEmpty();

    await expect(login.error()).toContainText('Username is required');
  });
});
