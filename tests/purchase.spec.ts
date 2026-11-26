import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CUSTOMER, PASSWORD, PRODUCTS, USERS } from './testData';

test.describe('Покупка', () => {
  // Повторюваний вхід перед кожним тестом винесено в хук.
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.open();
    await login.login(USERS.standard, PASSWORD);
  });

  test('4. Два товари в кошику', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);

    await inventory.addToCart(PRODUCTS.backpack);
    await inventory.addToCart(PRODUCTS.bikeLight);
    await expect(inventory.cartCounter()).toHaveText('2');

    await inventory.openCart();
    await expect(cart.items()).toHaveCount(2);
  });

  test('5. Оформлення замовлення', async ({ page }) => {
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await inventory.addToCart(PRODUCTS.backpack);
    await inventory.openCart();
    await cart.checkout();
    await checkout.fillInfoAndContinue(CUSTOMER.first, CUSTOMER.last, CUSTOMER.zip);
    await checkout.finish();

    await expect(checkout.successHeader()).toHaveText('Thank you for your order!');
  });
});
