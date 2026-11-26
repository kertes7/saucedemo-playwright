import { Page, Locator } from '@playwright/test';

/** Сторінка входу (Login). */
export class LoginPage {
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.usernameInput = page.getByTestId('username');
    this.passwordInput = page.getByTestId('password');
    this.loginButton = page.getByTestId('login-button');
    this.errorMessage = page.getByTestId('error');
  }

  /** Відкрити сайт. */
  async open(): Promise<void> {
    await this.page.goto('/');
  }

  /** Увійти з логіном і паролем. */
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  /** Натиснути Login, нічого не вводячи. */
  async submitEmpty(): Promise<void> {
    await this.loginButton.click();
  }

  /** Елемент із повідомленням про помилку (для expect). */
  error(): Locator {
    return this.errorMessage;
  }
}
