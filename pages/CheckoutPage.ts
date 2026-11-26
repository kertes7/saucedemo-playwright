import { Page, Locator } from '@playwright/test';

/** Сторінки оформлення замовлення (Checkout: дані покупця, огляд, успіх). */
export class CheckoutPage {
  private readonly firstName: Locator;
  private readonly lastName: Locator;
  private readonly postalCode: Locator;
  private readonly continueButton: Locator;
  private readonly finishButton: Locator;
  private readonly completeHeader: Locator;

  constructor(private readonly page: Page) {
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.finishButton = page.getByTestId('finish');
    this.completeHeader = page.getByTestId('complete-header');
  }

  /** Заповнити ім'я, прізвище, поштовий індекс і продовжити. */
  async fillInfoAndContinue(first: string, last: string, zip: string): Promise<void> {
    await this.firstName.fill(first);
    await this.lastName.fill(last);
    await this.postalCode.fill(zip);
    await this.continueButton.click();
  }

  /** Завершити замовлення. */
  async finish(): Promise<void> {
    await this.finishButton.click();
  }

  /** Повідомлення про помилку у формі (для expect). */
  errorMessage(): Locator {
    return this.page.getByTestId('error');
  }

  /** Заголовок сторінки успіху (для expect). */
  successHeader(): Locator {
    return this.completeHeader;
  }
}
