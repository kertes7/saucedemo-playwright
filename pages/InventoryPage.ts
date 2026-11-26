import { Page, Locator } from '@playwright/test';

/** Сторінка товарів (Products). */
export class InventoryPage {
  private readonly title: Locator;
  private readonly cartBadge: Locator;
  private readonly cartLink: Locator;
  private readonly items: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.items = page.getByTestId('inventory-item');
  }

  /** Заголовок сторінки (для expect). */
  pageTitle(): Locator {
    return this.title;
  }

  /** Лічильник на іконці кошика (для expect). */
  cartCounter(): Locator {
    return this.cartBadge;
  }

  /** Додати товар у кошик за його назвою. */
  async addToCart(productName: string): Promise<void> {
    await this.items
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Add to cart' })
      .click();
  }

  /** Адреси зображень усіх товарів на сторінці. */
  async imageSources(): Promise<string[]> {
    return this.page
      .locator('img.inventory_item_img')
      .evaluateAll((els) => els.map((e) => (e as HTMLImageElement).getAttribute('src') ?? ''));
  }

  /** Відкрити кошик. */
  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}
