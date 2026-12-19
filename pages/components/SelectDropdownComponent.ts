import { Locator, Page, expect } from '@playwright/test';

/**
 * Shared component for interacting with MUI and Councilbox custom select dropdowns.
 */
export class SelectDropdownComponent {
  constructor(private readonly page: Page) {}

  get listbox(): Locator {
    return this.page.locator('ul[role="listbox"]:visible, [role="listbox"]:visible').first();
  }

  async open(trigger: Locator, timeout = 10000): Promise<Locator> {
    await trigger.waitFor({ state: 'visible', timeout });
    await trigger.click();
    await this.listbox.waitFor({ state: 'visible', timeout: 5000 });
    return this.listbox;
  }

  async selectOption(trigger: Locator, optionMatcher: string | RegExp, timeout = 10000): Promise<void> {
    const list = await this.open(trigger, timeout);
    const option = list.locator('li[role="option"], [role="option"]').filter({ hasText: optionMatcher }).first();
    await expect(option).toBeVisible({ timeout: 5000 });
    await option.click();
    await list.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
  }

  async getOptionTexts(trigger: Locator, timeout = 10000): Promise<string[]> {
    const list = await this.open(trigger, timeout);
    const texts = (await list.locator('li[role="option"], [role="option"]').allInnerTexts())
      .map(t => t.trim())
      .filter(Boolean);
    await this.page.keyboard.press('Escape');
    return texts;
  }
}
