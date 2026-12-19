import { Page, test } from '@playwright/test';

/**
 * Shared component for dismissing Councilbox modals, version banners, and toast overlays.
 */
export class ModalComponent {
  constructor(private readonly page: Page) {}

  async dismissModal(): Promise<void> {
    await test.step('Dismiss modal dialog', async () => {
      const modal = this.page.locator('#alert-confirm, .MuiDialog-root, #modal').first();
      if (await modal.isVisible({ timeout: 2000 }).catch(() => false)) {
        const actionBtn = modal.locator('button').first();
        if (await actionBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
          await actionBtn.click();
        } else {
          await this.page.keyboard.press('Escape');
        }
        await modal.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
      }
    });
  }

  async dismissToastOrOverlay(): Promise<void> {
    await test.step('Dismiss toast or modal banner if present', async () => {
      const closeBtn = this.page.locator(`
        .slide-in button,
        .slide-in [class*="close"],
        .slide-in [aria-label*="close" i],
        .MuiButtonBase-root.MuiIconButton-root.closeIcon,
        button.closeIcon,
        [class*="toast"] button,
        [class*="snackbar"] button,
        button[aria-label="close" i],
        button[aria-label="Close" i]
      `).first();

      if (await closeBtn.isVisible({ timeout: 500 }).catch(() => false)) {
        await closeBtn.click({ timeout: 1000, force: true }).catch(() => {});
      }

      const versionModal = this.page
        .locator('.MuiDialog-root, [role="dialog"], .cbx-Modal-container')
        .filter({ hasText: /New version|Nueva versión/i })
        .first();
      if (await versionModal.isVisible({ timeout: 500 }).catch(() => false)) {
        const btn = versionModal.locator('button').first();
        if (await btn.isVisible().catch(() => false)) {
          await btn.click().catch(() => {});
        } else {
          await this.page.keyboard.press('Escape');
        }
      }

      await this.page.evaluate(() => {
        document
          .querySelectorAll(
            '.slide-in, .cbx-dropdown-backdrop, .cbx-dropdown-presentation, [class*="Toastify__toast"], #modal.cbx-Modal-container, .cbx-Modal-backdrop, .MuiDialog-root, .MuiBackdrop-root'
          )
          .forEach(el => {
            if (
              el.textContent?.includes('New version') ||
              el.classList.contains('MuiBackdrop-root') ||
              el.classList.contains('cbx-Modal-backdrop')
            ) {
              (el as HTMLElement).remove();
            }
          });
      }).catch(() => {});
    });
  }
}
