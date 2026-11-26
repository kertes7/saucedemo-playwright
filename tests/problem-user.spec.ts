import { test, expect } from './fixtures';
import { CUSTOMER, PASSWORD, PRODUCTS, USERS } from './testData';

/**
 * Бонус 1: «Мисливець за багами» — problem_user.
 * Тести описують ПРАВИЛЬНУ поведінку сайту. Через відомі дефекти вони падають,
 * тому позначені test.fail(): Playwright вважає тест успішним, доки баг
 * відтворюється, і підсвітить, коли баг виправлять (тест «несподівано пройде»).
 */
test.describe('problem_user: відомі дефекти', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.login(USERS.problem, PASSWORD);
  });

  test('BUG-1: у Checkout прізвище записується не в те поле', async ({
    inventoryPage, cartPage, checkoutPage,
  }) => {
    test.fail(true, 'Відомий дефект problem_user: поле Last Name не приймає введення, значення потрапляє в First Name');

    await inventoryPage.addToCart(PRODUCTS.backpack);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfoAndContinue(CUSTOMER.first, CUSTOMER.last, CUSTOMER.zip);

    // Очікувано: перехід до огляду замовлення; фактично — помилка «Last Name is required».
    await expect(checkoutPage.errorMessage()).toBeHidden();
  });

  test('BUG-2: усі товари мають однакове зображення', async ({ inventoryPage }) => {
    test.fail(true, 'Відомий дефект problem_user: усі картки показують одне й те саме фото');

    const sources = await inventoryPage.imageSources();
    expect(new Set(sources).size).toBeGreaterThan(1);
  });
});
