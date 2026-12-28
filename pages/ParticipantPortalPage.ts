import { Page, Locator, expect, test } from '@playwright/test';
import { resolvePublicLoginUrl } from '../utils/UrlHelper';
import { AppointmentLoginPage } from './AppointmentLoginPage';

/** Every button of the bottom menu has the same accessible name, so only the icon tells them apart. */
const MENU_ICON = {
  appointment: 'ri-calendar-line',
  procedure: 'ri-clipboard-line',
  documents: 'ri-folder-line',
  myData: 'ri-user-line',
  room: 'ri-home-line',
  messages: 'ri-message-2-line',
} as const;

/** What a participant sees after signing in on /login with their ID number and the appointment number. */
export class ParticipantPortalPage {
  readonly legalAcceptButton: Locator;
  readonly confirmButton: Locator;
  readonly rescheduleButton: Locator;
  readonly cancelButton: Locator;

  constructor(readonly page: Page) {
    this.legalAcceptButton = page.locator('#btn-accepted-terms-coditions');
    this.confirmButton = page.locator('#button-confirm');
    this.rescheduleButton = page.locator('#reschedule-appointment-button');
    // "Add to calendar" has the same id as "Cancel"
    this.cancelButton = page.locator('#cancel-appointment-button').filter({ hasText: /^\s*Cancel\s*$/i });
  }

  dialog(title: string | RegExp): Locator {
    return this.page.getByRole('dialog', { name: title });
  }

  async login(idNumber: string, appointmentId: number) {
    await test.step(`Sign in to appointment #${appointmentId} as the participant`, async () => {
      const loginPage = new AppointmentLoginPage(this.page);
      await this.page.goto(resolvePublicLoginUrl());
      await loginPage.verifyAppointmentAccessElementsVisible();
      await loginPage.fillAppointmentLoginCredentials(idNumber, String(appointmentId));
      await loginPage.clickContinueButton();
      await expect(this.page).toHaveURL(new RegExp(`/participant/\\d+/council/${appointmentId}`), { timeout: 20000 });
    });
  }

  /** On the first visit: accepts the legal texts one after another until `nextScreen` is reachable; returns how many there were. */
  async acceptLegalTexts(nextScreen: Locator): Promise<number> {
    return await test.step('Read and accept the legal texts', async () => {
      let accepted = 0;
      // The portal shows for a moment before the first text covers it
      await expect(this.legalAcceptButton).toBeVisible({ timeout: 20000 });
      await expect(async () => {
        await expect(this.legalAcceptButton.or(nextScreen).first()).toBeVisible({ timeout: 5000 });
        if (await this.legalAcceptButton.isVisible()) {
          const dialog = this.page.getByRole('dialog').filter({ has: this.legalAcceptButton });
          const title = await dialog.getByRole('heading', { level: 1 }).innerText({ timeout: 2000 });
          await this.readToTheEnd(dialog);
          await this.legalAcceptButton.click({ timeout: 2000 });
          accepted++;
          await expect(this.dialog(title), `"${title}" closes after it is accepted`).toBeHidden({ timeout: 5000 });
        }
        await expect(this.legalAcceptButton).toBeHidden({ timeout: 1000 });
        await expect(nextScreen).toBeVisible({ timeout: 2000 });
      }).toPass({ timeout: 45000 });
      return accepted;
    });
  }

  /** "Accept" unlocks once a long text was scrolled to its end, or the box under a short one was ticked. */
  private async readToTheEnd(dialog: Locator) {
    const checkbox = dialog.getByRole('checkbox');
    await expect(async () => {
      await dialog.evaluate(root => {
        for (const el of root.querySelectorAll('*')) {
          if (el.scrollHeight > el.clientHeight && /auto|scroll/.test(getComputedStyle(el).overflowY)) {
            el.scrollTop = el.scrollHeight;
          }
        }
      });
      if (await this.legalAcceptButton.isDisabled({ timeout: 1000 }) && await checkbox.isVisible()) {
        await checkbox.click({ timeout: 1000 });
      }
      await expect(this.legalAcceptButton).toBeEnabled({ timeout: 1000 });
    }).toPass({ timeout: 15000 });
  }

  async openSection(section: keyof typeof MENU_ICON) {
    await test.step(`Open "${section}" from the bottom menu`, async () => {
      await this.page.getByRole('navigation').locator(`button:has(.${MENU_ICON[section]})`).click();
    });
  }

  async confirmAttendance() {
    await test.step('Confirm attendance', async () => {
      await this.confirmButton.click();
      const dialog = this.dialog('Confirm attendance');
      await dialog.getByRole('button', { name: /^Confirm$/i }).click();
      await expect(dialog).toBeHidden({ timeout: 15000 });
    });
  }

  async cancelAppointment(observations: string) {
    await test.step('Cancel the appointment', async () => {
      await this.cancelButton.click();
      const dialog = this.dialog('Cancel the appointment');
      await dialog.getByRole('textbox').last().fill(observations);
      await dialog.getByRole('button', { name: /^Accept$/i }).click();
      await expect(dialog).toBeHidden({ timeout: 15000 });
    });
  }

  /** Moves the appointment to the last free slot of the selected day and returns its start time, e.g. "23:15". */
  async rescheduleToLastSlot(): Promise<string> {
    return await test.step('Reschedule the appointment to another time', async () => {
      await this.rescheduleButton.click();
      const dialog = this.dialog('Reschedule appointment');
      const slot = dialog.getByRole('button', { name: /^\d{2}:\d{2} - \d{2}:\d{2}$/ }).last();
      const slotName = (await slot.innerText({ timeout: 15000 })).trim();
      await slot.click();
      await expect(dialog.getByRole('textbox', { name: 'hours' })).toHaveValue(slotName);
      await dialog.getByRole('button', { name: /^Accept$/i }).click();
      await expect(dialog).toBeHidden({ timeout: 15000 });
      return slotName.split(' - ')[0]!;
    });
  }

  async sendMessage(text: string) {
    await test.step('Send a message to the institution', async () => {
      const panel = this.dialog(/^Message/);
      await panel.getByRole('textbox').fill(text);
      await panel.getByRole('button').last().click();
    });
  }

  /** Opens a folder of the "Documents" section and returns its panel. */
  async openFolder(name: string): Promise<Locator> {
    return await test.step(`Open the folder "${name}"`, async () => {
      await this.openSection('documents');
      await this.page.getByText(name).first().click();
      const folder = this.dialog(name);
      await expect(folder.getByRole('button', { name: 'Upload' })).toBeVisible({ timeout: 15000 });
      return folder;
    });
  }

  async chooseFile(folder: Locator, name: string, content: string, mimeType = 'text/plain') {
    await test.step(`Choose the file "${name}" for upload`, async () => {
      await folder.locator('input[type="file"]').setInputFiles({ name, mimeType, buffer: Buffer.from(content) });
    });
  }

  /** Opens the three-dot menu of the only document in a part of the folder, e.g. "Documents provided". */
  async openDocumentMenu(folder: Locator, part: string): Promise<Locator> {
    return await test.step(`Open the menu of the document in "${part}"`, async () => {
      await folder.getByRole('region', { name: part }).locator('button:has(.ri-more-2-fill)').last().click();
      const menu = this.page.getByRole('menu');
      await expect(menu).toBeVisible();
      return menu;
    });
  }

  async openHelp(): Promise<Locator> {
    return await test.step('Open the contact form from "Help"', async () => {
      await this.page.getByText('Help', { exact: true }).last().click();
      const form = this.dialog('Contact');
      await expect(form).toBeVisible();
      return form;
    });
  }

  /**
   * Lets uploads through, but without the notification to the professional that the portal asks for.
   * Changed in the page, because WebKit does not show the content of an upload to `route`.
   */
  async muteUploadNotifications() {
    await this.page.addInitScript(() => {
      const append = FormData.prototype.append;
      FormData.prototype.append = function (name: string, value: string | Blob, ...rest: string[]) {
        if (name === 'data' && typeof value === 'string' && value.includes('"notify":true')) {
          value = value.replace('"notify":true', '"notify":false');
          document.documentElement.dataset.uploadMuted = 'true';
        }
        return Reflect.apply(append, this, [name, value, ...rest]);
      };
    });
    await this.page.route('**/api/councilDocumentAttachment', async route => {
      // If the portal ever builds the request differently, the upload fails instead of notifying someone
      const muted = await this.page.evaluate(() => document.documentElement.dataset.uploadMuted === 'true');
      await (muted ? route.continue() : route.abort());
    });
  }

  /** Answers messages to support in the browser, so none reaches the real help desk; returns the texts that were sent. */
  async interceptSupportMessages(): Promise<string[]> {
    const sent: string[] = [];
    await this.page.route(url => url.pathname.includes('graphql'), async route => {
      const body = route.request().postData() ?? '';
      if (!/sendSupportEmail/i.test(body)) return route.fallback();
      sent.push(JSON.parse(body).variables.message.body);
      await route.fulfill({ json: { data: { sendSupportEmail: { success: true, message: 'support@example.com', __typename: 'OperationResult' } } } });
    });
    return sent;
  }
}
