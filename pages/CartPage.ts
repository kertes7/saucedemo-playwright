import { Page, Locator } from '@playwright/test';

/** Сторінка кошика (Your Cart). */
export class CartPage {
  private readonly cartItems: Locator;
  private readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.cartItems = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  /** Список товарів у кошику (для expect). */
  items(): Locator {
    return this.cartItems;
  }

  /** Перейти до оформлення (Checkout). */
  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }
}
