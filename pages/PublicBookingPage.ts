import { Page, Locator, expect, test } from '@playwright/test';
import { resolveOriginUrl } from '../utils/UrlHelper';

export interface CitizenDetails {
  name: string;
  surname: string;
  zipcode: string;
  idNumber: string;
  phonePrefix: string;
  phone: string;
  email: string;
}

/** Public pages where a citizen without an account books an appointment. */
export class PublicBookingPage {
  readonly searchInput: Locator;
  readonly timeSlots: Locator;
  readonly country: Locator;
  readonly submitButton: Locator;
  readonly codeDialog: Locator;

  constructor(readonly page: Page) {
    this.searchInput = page.getByPlaceholder(/Search by name/i);
    this.timeSlots = page.getByRole('button', { name: /^\d{2}:\d{2} - \d{2}:\d{2}$/ });
    this.country = page.getByRole('combobox', { name: 'Country' });
    this.submitButton = page.locator('#appointment-kiosk-participant-button-start');
    this.codeDialog = page.getByRole('dialog', { name: /^Confirm (appointment|process)$/ });
  }

  async chooseProcedure(companyId: number, title: string) {
    await test.step(`Find the procedure "${title}" and continue`, async () => {
      await this.page.goto(`${resolveOriginUrl()}/appointmentform/new/company/${companyId}`);
      await expect(this.page.getByRole('heading', { level: 2 }).first()).toBeVisible({ timeout: 20000 });
      await this.searchInput.fill(title);
      await expect(this.page.getByRole('heading', { level: 2 })).toHaveText([title], { timeout: 15000 });
      await this.page.getByRole('button', { name: /^Continue$/i }).click();
    });
  }

  /** Picks the last free slot of the preselected day and returns it, e.g. "23:15 - 23:30". */
  async chooseLastSlot(): Promise<string> {
    return await test.step('Choose a time', async () => {
      const slot = this.timeSlots.last();
      const slotName = (await slot.innerText({ timeout: 20000 })).trim();
      await slot.click();
      await expect(this.page.getByRole('textbox', { name: 'hours' })).toHaveValue(slotName);
      await this.page.getByRole('button', { name: /^Continue$/i }).click();
      return slotName;
    });
  }

  async fillDetails(details: CitizenDetails) {
    await test.step('Fill in the personal details', async () => {
      await this.page.locator('#appointment-kiosk-participant-name').fill(details.name);
      await this.page.locator('#appointment-kiosk-participant-surname').fill(details.surname);
      await this.page.locator('#appointment-kiosk-participant-zipcode').fill(details.zipcode);
      await this.page.getByRole('combobox', { name: 'Identification No.' }).fill(details.idNumber);
      await this.page.getByRole('combobox', { name: 'Prefix' }).fill(details.phonePrefix);
      await this.page.locator('#appointment-kiosk-participant-phone').fill(details.phone);
      await this.page.getByRole('textbox', { name: 'E-mail' }).fill(details.email);
      await expect(this.page.getByText('Postal code validated')).toBeVisible({ timeout: 15000 });
    });
  }
}
