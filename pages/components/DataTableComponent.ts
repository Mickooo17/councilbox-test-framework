import { Locator, Page } from '@playwright/test';

/**
 * Shared component for Councilbox data tables (rows, loading waits, cell lookups).
 */
export class DataTableComponent {
  readonly root: Locator;

  constructor(private readonly page: Page, selector = 'table') {
    this.root = page.locator(selector).first();
  }

  get rows(): Locator {
    return this.root.locator('tbody tr');
  }

  rowByText(text: string | RegExp): Locator {
    return this.rows.filter({ hasText: text }).first();
  }

  async waitForReady(timeout = 10000): Promise<void> {
    await this.rows.first().waitFor({ state: 'visible', timeout }).catch(() => {});
  }

  async getRowCount(): Promise<number> {
    return await this.rows.count();
  }

  async getPaginationText(): Promise<string> {
    const pagination = this.page.getByText(/\d+\s*-\s*\d+\s+(?:of|de)\s+\d+/i).first();
    await pagination.waitFor({ state: 'visible', timeout: 10000 });
    return (await pagination.innerText()).trim();
  }
}
