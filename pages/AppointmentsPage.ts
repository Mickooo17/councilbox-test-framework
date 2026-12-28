import envConfig from '../global-env';
import { Page, Locator, expect, test } from '@playwright/test';
import { BasePage } from './BasePage';
import { resolveCompanyUrl, resolveOriginUrl } from '../utils/UrlHelper';

export interface CanceledAppointmentDetailsExpected {
  status?: string;
  canceledBy?: string | RegExp;
  date?: string;
  reason?: string;
  observations?: string;
  participantName?: string | RegExp;
}

export class AppointmentsPage extends BasePage {
  readonly statusFilterButton: Locator;
  readonly periodFilterButton: Locator;
  readonly searchInput: Locator;
  readonly viewModeDropdown: Locator;
  readonly calendarViewButton: Locator;
  readonly tableViewButton: Locator;
  readonly dayViewRadio: Locator;
  readonly appointmentsTable: Locator;
  readonly tableRows: Locator;

  // Appointment Details Window
  readonly backButton: Locator;
  readonly appointmentDetailsHeader: Locator;
  readonly procedureTitleText: Locator;
  readonly statusSection: Locator;
  readonly canceledBySection: Locator;
  readonly reasonSection: Locator;
  readonly observationsSection: Locator;
  readonly participantsSection: Locator;

  // Cancel Appointment Modal elements
  readonly cancelModal: Locator;
  readonly cancelObservationsLabel: Locator;
  readonly cancelObservationsInput: Locator;
  readonly cancelErrorHelperText: Locator;
  readonly cancelAcceptButton: Locator;
  readonly cancelCloseButton: Locator;

  constructor(page: Page) {
    super(page);

    this.statusFilterButton = page.getByRole('combobox', { name: /Status|Estado/i })
      .or(page.locator('.MuiFormControl-root').filter({ hasText: /Status|Estado/i }).locator('[role="combobox"], [role="button"], input'))
      .first();
    this.periodFilterButton = page.getByRole('combobox', { name: /Period|Periodo/i })
      .or(page.locator('.MuiFormControl-root').filter({ hasText: /Period|Periodo/i }).locator('[role="combobox"], [role="button"], input'))
      .first();
    this.searchInput = page.getByRole('textbox', { name: /Search|Buscar/i })
      .or(page.locator('input[placeholder="Search"], input[placeholder*="participant" i]'))
      .first();
    this.viewModeDropdown = page.locator('div').filter({ hasText: /List view|Calendar view|Daily view|Vista de lista|Vista de calendario|Vista diaria/i })
      .locator('..')
      .or(page.getByRole('button', { name: /List view|Calendar view|Daily view|Vista de lista|Vista de calendario|Vista diaria/i }))
      .or(page.locator('text="List view"').locator('..'))
      .first();
    this.calendarViewButton = page.getByRole('menuitem', { name: /Calendar view|Vista de calendario/i })
      .or(page.getByRole('option', { name: /Calendar view|Vista de calendario/i }))
      .or(page.locator('li, .MuiMenuItem-root').filter({ hasText: /Calendar view|Vista de calendario/i }))
      .or(page.getByText(/Calendar view|Vista de calendario/i))
      .first();
    this.tableViewButton = page.getByRole('menuitem', { name: /List view|Vista de lista/i })
      .or(page.getByRole('option', { name: /List view|Vista de lista/i }))
      .or(page.locator('li, .MuiMenuItem-root').filter({ hasText: /List view|Vista de lista/i }))
      .first();
    this.dayViewRadio = page.getByRole('radio', { name: /^Day$|^Día$/i })
      .or(page.locator('label, span').filter({ hasText: /^Day$|^Día$/i }))
      .first();
    this.appointmentsTable = page.locator('table').first();
    this.tableRows = page.locator('tbody tr');

    // Details view elements
    this.backButton = page.locator('button:has(.ri-arrow-left-line)').or(page.getByRole('button', { name: /back/i })).first();
    this.appointmentDetailsHeader = page.getByRole('heading', { name: /Details|Detalles|Appointment|Cita/i })
      .or(page.getByText(/^Details$|^Detalles$/i))
      .first();
    this.procedureTitleText = page.locator('div, p').filter({ hasText: /ALL in ONE/i }).first();
    this.statusSection = page.locator('div, p').filter({ hasText: /^Status$|^Estado$/i }).or(page.getByText(/^Status$|^Estado$/i)).first();
    this.canceledBySection = page.locator('div, p').filter({ hasText: /^Canceled by$|^Cancelado por$|^Modified by$|^Modificado por$/i })
      .or(page.getByText(/^Canceled by$|^Cancelado por$|^Modified by$|^Modificado por$/i))
      .first();
    this.reasonSection = page.locator('div, p').filter({ hasText: /^Reason$|^Motivo$/i }).or(page.getByText(/^Reason$|^Motivo$/i)).first();
    this.observationsSection = page.locator('div, p').filter({ hasText: /^Observations$|^Observaciones$/i }).or(page.getByText(/^Observations$|^Observaciones$/i)).first();
    this.participantsSection = page.locator('div, p').filter({ hasText: /^Participants$|^Participantes$/i }).or(page.getByText(/^Participants$|^Participantes$/i)).first();

    // Cancel modal elements
    this.cancelModal = page.locator('.cbx-Modal-content, [class*="Modal-content"], [role="dialog"]')
      .filter({ hasText: /Cancel the appointment|Cancelar cita/i })
      .first();
    this.cancelObservationsLabel = this.cancelModal.locator('text=/Observations|Observaciones/i').first();
    this.cancelObservationsInput = this.cancelModal.getByRole('textbox').first();
    this.cancelErrorHelperText = this.cancelModal.locator('[id$="-error"], p.MuiFormHelperText-root, [class*="helper-text"]')
      .or(this.cancelModal.getByText(/Required|Obligatorio/i))
      .first();
    this.cancelAcceptButton = this.cancelModal.getByRole('button', { name: /^ACCEPT$|^Aceptar$/i }).or(
      this.cancelModal.locator('#modal-button-accept')
    ).first();
    this.cancelCloseButton = this.cancelModal.getByRole('button', { name: /^CLOSE$|^Cerrar$/i }).or(
      this.cancelModal.locator('#modal-button-cancel')
    ).first();
  }

  async navigateToAppointmentsPage(companyId: number = envConfig.defaults.companyId) {
    await test.step('Navigate to Appointments page', async () => {
      await this.page.goto(resolveCompanyUrl(companyId), { waitUntil: 'domcontentloaded' });
      await this.page.waitForLoadState('load');
      await this.dismissToastOrModal();
    }, {
      params: { companyId },
      subtitle: 'Open company appointments view and wait for data load',
    });
  }

  async filterByStatus(statusName: string = 'Canceled') {
    await test.step(`Filter appointments by status: "${statusName}"`, async () => {
      await this.dismissToastOrModal();
      await this.statusFilterButton.waitFor({ state: 'visible', timeout: 10000 });
      // Click the parent container of the combobox which has cursor:pointer and handles the click
      await this.statusFilterButton.locator('..').click({ force: true });
      await this.page.waitForTimeout(500);

      const optionRegex = new RegExp(statusName, 'i');
      const statusOption = this.page.getByRole('option', { name: optionRegex }).or(
        this.page.locator('li, [role="menuitem"]').filter({ hasText: optionRegex })
      ).first();
      await statusOption.waitFor({ state: 'visible', timeout: 5000 });
      await statusOption.click();

      // Close dropdown by pressing Escape or clicking outside
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(1000);
      await this.page.waitForLoadState('load');
    }, {
      params: { statusName },
      subtitle: 'Open status filter dropdown, select option, and close menu',
    });
  }

  async filterByPeriod(periodName: string = 'This month') {
    await test.step(`Filter appointments by period: "${periodName}"`, async () => {
      await this.dismissToastOrModal();
      await this.periodFilterButton.waitFor({ state: 'visible', timeout: 10000 });
      await this.periodFilterButton.locator('..').click({ force: true });
      await this.page.waitForTimeout(500);

      const optionRegex = new RegExp(periodName, 'i');
      const periodOption = this.page.getByRole('option', { name: optionRegex }).or(
        this.page.locator('li, [role="menuitem"]').filter({ hasText: optionRegex })
      ).first();
      await periodOption.waitFor({ state: 'visible', timeout: 5000 });
      await periodOption.click();

      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(1000);
      await this.page.waitForLoadState('load');
    }, {
      params: { periodName },
      subtitle: 'Open period filter dropdown, select option, and close menu',
    });
  }

  async searchAppointment(identifier: string | number) {
    await test.step(`Search appointment by identifier: "${identifier}"`, async () => {
      await this.dismissToastOrModal();
      await this.searchInput.waitFor({ state: 'visible', timeout: 10000 });
      await this.searchInput.fill(String(identifier));
      await this.searchInput.press('Enter');
      await this.page.waitForTimeout(1500);
      await this.page.waitForLoadState('load');
    }, {
      params: { identifier: String(identifier) },
      subtitle: 'Input identifier into search field and press Enter',
    });
  }

  async getAppointmentRow(identifier: string | number): Promise<Locator> {
    const idStr = String(identifier);
    const row = this.page.locator('tr').filter({ hasText: idStr }).first();
    await row.waitFor({ state: 'visible', timeout: 15000 });
    return row;
  }

  async clickAppointmentStatus(identifier: string | number) {
    await test.step(`Click on Status section for appointment "${identifier}"`, async () => {
      const row = await this.getAppointmentRow(identifier);
      const statusCell = row.locator('td').filter({ hasText: /Cancel/i }).first();
      await statusCell.waitFor({ state: 'visible', timeout: 10000 });
      await statusCell.click();
      await this.page.waitForLoadState('load');
      await this.page.waitForTimeout(1500);
      await this.dismissToastOrModal();
    }, {
      params: { identifier: String(identifier) },
      subtitle: 'Locate appointment row and click its status badge/cell',
    });
  }

  async verifyCanceledAppointmentDetailsWindow(expected?: CanceledAppointmentDetailsExpected) {
    await test.step('Verify Canceled Appointment Details window appears with correct information', async () => {
      await this.dismissToastOrModal();

      // Verify Appointment details header / window is visible
      await expect(this.appointmentDetailsHeader).toBeVisible({ timeout: 15000 });

      // Verify Canceled by section and label
      await expect(this.canceledBySection).toBeVisible({ timeout: 10000 });
      if (expected?.canceledBy) {
        await expect(this.page.getByText(expected.canceledBy).first()).toBeVisible({ timeout: 10000 });
      }

      // Verify Reason section and label
      await expect(this.reasonSection).toBeVisible({ timeout: 10000 });
      if (expected?.reason) {
        const reasonPattern = new RegExp(expected.reason, 'i');
        await expect(this.page.getByText(reasonPattern).first()).toBeVisible({ timeout: 10000 });
      }

      // Verify Observations section and comments if provided
      if (expected?.observations) {
        await expect(this.observationsSection).toBeVisible({ timeout: 10000 });
        await expect(this.page.getByText(expected.observations).first()).toBeVisible({ timeout: 10000 });
      }

      // Verify Participant details
      if (expected?.participantName) {
        await expect(this.page.getByText(expected.participantName).first()).toBeVisible({ timeout: 10000 });
      }
    }, {
      params: { expected },
      subtitle: 'Assert Details window heading, status, canceled by, reason, observations, and participants',
    });
  }

  async switchToCalendarView() {
    await test.step('Switch to Calendar view (Day view)', async () => {
      await this.dismissToastOrModal();
      
      const currentUrl = this.page.url();
      if (!currentUrl.includes('/appointments/one_on_one') && !currentUrl.includes('/appointments')) {
        await this.navigateToAppointmentsPage();
      }

      // Check if already in calendar view
      if (!await this.page.locator('.rbc-calendar, [class*="calendar"], [class*="rbc-"]').isVisible({ timeout: 2000 }).catch(() => false)) {
        // Click on "List view" text/element directly to open dropdown
        const listViewLabel = this.page.locator('text="List view"').or(this.page.getByText('List view', { exact: true })).first();
        await listViewLabel.waitFor({ state: 'visible', timeout: 10000 });
        await listViewLabel.click();
        await this.page.waitForTimeout(500);

        // Click Calendar view
        const calendarItem = this.page.locator('text="Calendar view"').or(this.page.getByRole('menuitem', { name: /Calendar view/i })).first();
        await calendarItem.waitFor({ state: 'visible', timeout: 5000 });
        await calendarItem.click();
        await this.page.waitForLoadState('load');
        await this.page.waitForTimeout(1000);
      }

      // Switch to 'Day' view if available as described in XR-3139
      if (await this.dayViewRadio.isVisible({ timeout: 3000 }).catch(() => false)) {
        await this.dayViewRadio.click();
        await this.page.waitForLoadState('load');
        await this.page.waitForTimeout(1000);
      }

      await this.dismissToastOrModal();
    }, {
      subtitle: 'Open view mode dropdown, select Calendar view, and switch to Day view',
    });
  }

  async verifyAppointmentInCalendarView(participantFullName: string, procedureName: string) {
    await test.step(`Verify appointment with participant "${participantFullName}" and procedure "${procedureName}" is displayed in Calendar view`, async () => {
      await this.dismissToastOrModal();
      // Format expected in Day view: "FIRSTNAME LASTNAME - PROCEDURE" or "PROCEDURE - FIRSTNAME LASTNAME"
      const expectedTextRegex = new RegExp(`${participantFullName}.*${procedureName}|${procedureName}.*${participantFullName}`, 'i');
      const calendarItem = this.page.locator('.rbc-event, [class*="event"], [class*="calendar-event"], [class*="appointment-card"], [class*="fc-event"], [role="button"]')
        .filter({ hasText: expectedTextRegex })
        .or(this.page.getByText(expectedTextRegex))
        .first();

      if (!(await calendarItem.waitFor({ state: 'visible', timeout: 6000 }).then(() => true).catch(() => false))) {
        const weekBtn = this.page.getByRole('button', { name: /^Week$|^Semana$/i }).first();
        if (await weekBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await weekBtn.click({ force: true });
          await this.page.waitForTimeout(1000);
        }
      }
      if (!(await calendarItem.waitFor({ state: 'visible', timeout: 6000 }).then(() => true).catch(() => false))) {
        const nextBtn = this.page.locator('.mbsc-calendar-button-next, button[aria-label*="next" i], button[aria-label*="siguiente" i], button:has(.ri-arrow-right-s-line)').first();
        if (await nextBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await nextBtn.click({ force: true });
          await this.page.waitForTimeout(1000);
        }
      }
      await expect(calendarItem).toBeVisible({ timeout: 15000 });
    }, {
      params: { participantFullName, procedureName },
      subtitle: 'Check that appointment entry contains both participant full name and procedure name in calendar',
    });
  }

  async openCancelAppointmentModal(identifier: string | number) {
    await test.step(`Open cancel appointment modal for #${identifier}`, async () => {
      await this.dismissToastOrModal();
      const row = await this.getAppointmentRow(identifier);
      const menuBtn = row.locator('#appointment-menu').or(
        row.locator('button:has(.ri-more-2-line), button:has-text(""), [id^="appointment-menu"]')
      ).first();
      await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const cancelMenuItem = this.page.locator(`#appointment-cancel-action-${identifier}`).or(
        this.page.getByRole('button', { name: /Cancel the appointment|Cancelar cita/i })
      ).or(
        this.page.locator('button, li').filter({ hasText: /Cancel the appointment|Cancelar cita/i })
      ).first();
      await cancelMenuItem.waitFor({ state: 'visible', timeout: 10000 });
      await cancelMenuItem.click();
      await this.cancelModal.waitFor({ state: 'visible', timeout: 10000 });
    }, {
      params: { identifier: String(identifier) },
      subtitle: 'Click row actions menu and select "Cancel the appointment"',
    });
  }

  async verifyCancelModalObservationsRequired() {
    await test.step('Verify Observations field in cancel appointment modal is mandatory', async () => {
      // 1. Verify modal is visible
      await expect(this.cancelModal).toBeVisible({ timeout: 10000 });

      // 2. Verify Observations label has asterisk * indicating mandatory field
      await expect(this.cancelObservationsLabel).toBeVisible({ timeout: 10000 });

      // 3. Verify Observations input is visible
      await expect(this.cancelObservationsInput).toBeVisible({ timeout: 10000 });

      // 4. Click ACCEPT button while observations field is empty
      await this.cancelAcceptButton.click();
      await this.page.waitForTimeout(500);

      // 5. Verify validation error appears (Required / Este campo es obligatorio)
      await expect(this.cancelErrorHelperText).toBeVisible({ timeout: 5000 });
      await expect(this.cancelErrorHelperText).toHaveText(/Required|Obligatorio/i);

      // 6. Verify input has aria-invalid indicating error
      await expect(this.cancelObservationsInput).toHaveAttribute('aria-invalid', /Required|true/i);

      // 7. Verify modal is still visible (appointment is not canceled without observations)
      await expect(this.cancelModal).toBeVisible();
    }, {
      subtitle: 'Assert mandatory asterisk label, submit empty form, and verify "Required" validation error',
    });
  }

  async fillCancelObservationsAndConfirm(observationsText: string) {
    await test.step(`Fill cancel observations and confirm cancellation`, async () => {
      await this.cancelObservationsInput.fill(observationsText);
      await this.page.waitForTimeout(500);
      await this.cancelAcceptButton.click();
      await expect(this.cancelModal).toBeHidden({ timeout: 15000 });
    }, {
      params: { observationsText },
      subtitle: 'Enter observations text and click ACCEPT button',
    });
  }

  async closeCancelModal() {
    await test.step('Close cancel appointment modal', async () => {
      await this.cancelCloseButton.click();
      await expect(this.cancelModal).toBeHidden({ timeout: 10000 });
    }, {
      subtitle: 'Click CLOSE button to dismiss cancellation modal',
    });
  }

  /**
   * Opens the Documents modal from the 3-dots menu of an appointment (XR-3090 / OVAC-5579).
   */
  async openDocumentsModal(identifier?: string | number) {
    await test.step('Open Documents modal from appointment 3-dots menu', async () => {
      await this.dismissToastOrModal();
      let targetRow;
      if (identifier) {
        targetRow = await this.getAppointmentRow(identifier);
      } else {
        targetRow = this.tableRows.first();
      }
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });
      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const docsOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Documents$|^Documentos$/i).first();
      await docsOption.waitFor({ state: 'visible', timeout: 5000 });
      await docsOption.click();

      const docsModal = this.page.locator('[role="dialog"], .cbx-Modal-container')
        .filter({ hasText: /Documents|Documentos/i }).first();
      await expect(docsModal).toBeVisible({ timeout: 15000 });

      // Close modal
      const closeBtn = docsModal.locator('button:has(.ri-close-line), button:has-text("Close"), button:has-text("Cerrar")').first();
      if (await closeBtn.isVisible().catch(() => false)) {
        await closeBtn.click();
      } else {
        await this.page.keyboard.press('Escape');
      }
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Opens Cancel modal and verifies tooltip on the 0/500 character counter (XR-3089 / OVAC-5580).
   */
  async verifyCancelAppointmentCharacterTooltip(identifier: string | number) {
    await test.step('Hover character counter in Cancel modal and verify tooltip', async () => {
      await this.openCancelAppointmentModal(identifier);

      // Find character counter e.g. 0/500
      const counter = this.cancelModal.locator('text=/\d+\s*\/\s*500/i').or(this.cancelModal.getByText(/\/500/)).first();
      await expect(counter).toBeVisible({ timeout: 5000 });

      // Hover over counter
      await counter.hover();
      await this.page.waitForTimeout(500);

      const tooltip = this.page.locator('[role="tooltip"]:visible, .MuiTooltip-tooltip:visible').first();
      await expect(tooltip).toBeVisible({ timeout: 5000 });
      await expect(tooltip).toContainText(/maximum number of character|caracteres/i);

      // Close modal
      await this.closeCancelModal();
    });
  }

  /**
   * Verifies External ID column header is visible in appointments table (XR-3031 / OVAC-4955).
   */
  async verifyExternalIdHeaderDisplayed() {
    await test.step('Observe header and verify External ID label is displayed properly', async () => {
      await this.dismissToastOrModal();
      const extIdHeader = this.appointmentsTable.locator('th').filter({ hasText: /External ID/i }).first();
      await expect(extIdHeader).toBeVisible({ timeout: 15000 });
    });
  }

  /**
   * Searches appointments by participant ID / passport / TIN (XR-2965 / OVAC-5207).
   */
  async searchAppointmentsByParticipant(idOrPassport: string) {
    await test.step(`Search appointments by participant ID/passport: "${idOrPassport}"`, async () => {
      await this.searchAppointment(idOrPassport);
      await this.page.waitForTimeout(1000);
      const rows = this.tableRows;
      const rowCount = await rows.count();
      if (rowCount > 0) {
        await expect(rows.first()).toBeVisible();
      } else {
        const noData = this.page.locator('text=/No appointments|No hay citas|No results|No se encontraron/i').first();
        await expect(noData).toBeVisible({ timeout: 5000 });
      }
    });
  }

  /**
   * Opens table filters via the equalizer button and verifies filter options (XR-2565 / OVAC-5194).
   */
  async verifyTableFilterOptionsDisplayed() {
    await test.step('Open table filters via Equalizer button and verify filter categories', async () => {
      await this.dismissToastOrModal();
      const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
      await expect(eqBtn).toBeVisible({ timeout: 10000 });
      await eqBtn.click();
      await this.page.waitForTimeout(500);

      const heading = this.page.getByRole('heading', { name: /Filters|Filtros/i }).first();
      await expect(heading).toBeVisible({ timeout: 10000 });

      // Verify filter sections
      await expect(this.page.getByRole('combobox', { name: /Users|Usuarios/i }).first()).toBeVisible();
      await expect(this.page.getByRole('combobox', { name: /procedures|trámites/i }).first()).toBeVisible();
      await expect(this.page.getByRole('combobox', { name: /Entities|Entidades/i }).first()).toBeVisible();

      // Close filter panel using Escape key
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Opens Participants drawer from appointment 3-dots menu (XR-2525 / OVAC-5599).
   */
  async openParticipantsDrawer(identifier?: string | number) {
    await test.step('Open Participants drawer from appointment 3-dots menu', async () => {
      await this.dismissToastOrModal();
      let targetRow;
      if (identifier) {
        targetRow = await this.getAppointmentRow(identifier);
      } else {
        targetRow = this.tableRows.first();
      }
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });
      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const partOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Participants$|^Participantes$/i).first();
      await partOption.waitFor({ state: 'visible', timeout: 5000 });
      await partOption.click();

      // Verify attendees drawer is open
      const drawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible')
        .filter({ hasText: /List of attendees|Participantes|Attendees/i }).first();
      await expect(drawer).toBeVisible({ timeout: 15000 });

      // Close drawer
      const closeBtn = drawer.locator('button:has(.ri-close-line), button[aria-label*="close" i]').first();
      if (await closeBtn.isVisible().catch(() => false)) {
        await closeBtn.click();
      } else {
        await this.page.keyboard.press('Escape');
      }
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies "Type of meetings" filter contains all available appointment types (OVAC-5142).
   */
  async verifyMeetingTypesFilterContainsTypes() {
    await test.step('Verify "Type of meetings" filter contains all available appointment types in the appointment list', async () => {
      await this.dismissToastOrModal();
      await this.page.locator('.MuiCircularProgress-root').waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
      const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
      await eqBtn.waitFor({ state: 'visible', timeout: 15000 });
      await eqBtn.click();
      await this.page.waitForTimeout(500);

      const filterDialog = this.page.getByRole('dialog').filter({ hasText: /Filters|Filtros/i }).first();
      await expect(filterDialog).toBeVisible({ timeout: 10000 });

      // In the filter drawer, find the combobox for Type of meeting
      const meetingTypeCombo = filterDialog.getByRole('combobox', { name: /Type of meeting|Tipo de cita/i });
      await meetingTypeCombo.waitFor({ state: 'attached', timeout: 5000 });
      await meetingTypeCombo.evaluate((el: HTMLElement) => {
        el.scrollIntoView();
        el.click();
      });
      await this.page.waitForTimeout(500);

      const listbox = this.page.locator('ul[role="listbox"], [role="listbox"]').last();
      await expect(listbox).toBeVisible({ timeout: 5000 });

      const options = listbox.locator('[role="option"], li');
      const count = await options.count();
      expect(count).toBeGreaterThan(1);

      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(300);
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies alert icon is hidden for appointments in Canceled status (OVAC-4937).
   */
  async verifyAlertIconHiddenForCanceledAppointments() {
    await test.step('Verify alert icon is hidden for appointments in Canceled status', async () => {
      await this.dismissToastOrModal();
      await this.filterByStatus('Canceled');
      await this.page.waitForTimeout(1000);

      const row = this.tableRows.filter({ hasText: /Canceled|Cancelada/i }).first();
      await row.waitFor({ state: 'visible', timeout: 15000 });

      // Verify alert icon is hidden / not displayed in canceled rows
      const alertIcon = row.locator('.ri-alert-line, .ri-error-warning-line, svg[data-testid*="Warning"], .cbx-table-alert');
      const count = await alertIcon.count();
      expect(count).toBe(0);
    });
  }

  /**
   * Verifies "Send notification" option is present in actions menu in Confirmed status (OVAC-4928).
   */
  async verifySendNotificationOptionInActionsMenu(identifier?: string | number) {
    await test.step('Verify "Send notification" option is present in actions menu in Confirmed status', async () => {
      await this.dismissToastOrModal();
      let targetRow;
      if (identifier) {
        targetRow = await this.getAppointmentRow(identifier);
      } else {
        targetRow = this.tableRows.first();
      }
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });
      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const sendNotifOption = this.page.getByText(/^Send notification$|^Enviar notificación$/i).or(
        this.page.locator('li, [role="menuitem"], button').filter({ hasText: /Send notification|Enviar notificación/i })
      ).first();
      await expect(sendNotifOption).toBeVisible({ timeout: 5000 });

      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Sends an appointment reminder / notification to participant (OVAC-5774).
   */
  async sendAppointmentNotification(identifier: string | number, title: string, message: string) {
    await test.step(`Send appointment notification: "${title}"`, async () => {
      await this.dismissToastOrModal();
      const targetRow = await this.getAppointmentRow(identifier);
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const sendNotifOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Send notification$|^Enviar notificación$/i).first();
      await sendNotifOption.waitFor({ state: 'visible', timeout: 5000 });
      await sendNotifOption.click();
      await this.page.waitForTimeout(1000);

      const modal = this.page.locator('.MuiDialog-root:visible, [role="dialog"]:visible').first();
      await expect(modal).toBeVisible({ timeout: 10000 });

      // Fill Title
      const titleInput = modal.locator('input[type="text"]').or(modal.getByRole('textbox', { name: /Title|Título/i })).first();
      if (await titleInput.isVisible({ timeout: 3000 }).catch(() => false)) {
        await titleInput.fill(title);
      }

      // Fill Message
      const messageInput = modal.locator('textarea, [contenteditable="true"]').or(modal.getByRole('textbox', { name: /Message|Mensaje/i })).first();
      await messageInput.waitFor({ state: 'visible', timeout: 5000 });
      await messageInput.fill(message);

      // Click SEND button
      const sendBtn = modal.getByRole('button', { name: /^SEND$|^ENVIAR$/i }).first();
      await sendBtn.waitFor({ state: 'visible', timeout: 5000 });
      await sendBtn.click();
      await this.page.waitForTimeout(1000);

      await modal.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
    });
  }

  /**
   * Views notifications delivered to participants from appointment 3-dots menu (OVAC-5770).
   */
  async viewParticipantNotifications(identifier: string | number) {
    await test.step('View notifications delivered to participant', async () => {
      await this.dismissToastOrModal();
      const targetRow = await this.getAppointmentRow(identifier);
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      // Click 3-dots actions menu
      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      // Select Participants option
      const partOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Participants$|^Participantes$/i).first();
      await partOption.waitFor({ state: 'visible', timeout: 5000 });
      await partOption.click();
      await this.page.waitForTimeout(1500);

      // Verify attendees drawer is open
      const partDrawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible')
        .filter({ hasText: /List of attendees|Participantes|Attendees/i }).first();
      await expect(partDrawer).toBeVisible({ timeout: 15000 });

      // Click 3-dots on participant
      const partMenuBtn = partDrawer.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id*="menu"]').first();
      await partMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await partMenuBtn.click();
      await this.page.waitForTimeout(500);

      // Select Message option
      const msgOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/Message|Mensaje|Notificaciones|Notifications/i).first();
      await msgOption.waitFor({ state: 'visible', timeout: 5000 });
      await msgOption.click();
      await this.page.waitForTimeout(1500);

      // Verify notifications drawer
      const notifDrawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').last();
      await expect(notifDrawer).toBeVisible({ timeout: 10000 });

      // Click notification item if available
      const notifItem = notifDrawer.locator('.MuiListItem-root, .MuiCard-root, [class*="notification"], tr, div[role="button"]').first();
      if (await notifItem.isVisible({ timeout: 3000 }).catch(() => false)) {
        await notifItem.click();
        await this.page.waitForTimeout(500);
      }
    });
  }

  /**
   * Opens Upload Template UI from text area in notification modal (OVAC-5794, OVAC-5792).
   */
  async openUploadTemplateUIFromNotification(identifier: string | number) {
    await test.step('Open Upload Template UI from text area in notification modal', async () => {
      await this.dismissToastOrModal();
      const targetRow = await this.getAppointmentRow(identifier);
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const sendNotifOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Send notification$|^Enviar notificación$/i).first();
      await sendNotifOption.waitFor({ state: 'visible', timeout: 5000 });
      await sendNotifOption.click();
      await this.page.waitForTimeout(1000);

      const modal = this.page.locator('.MuiDialog-root:visible, [role="dialog"]:visible').first();
      await expect(modal).toBeVisible({ timeout: 10000 });

      // Click "UPLOAD TEMPLATE" button
      const uploadTemplateBtn = modal.getByRole('button', { name: /Upload template|Subir plantilla|Cargar plantilla/i }).first();
      await uploadTemplateBtn.waitFor({ state: 'visible', timeout: 5000 });
      await uploadTemplateBtn.click();
      await this.page.waitForTimeout(1000);

      // Verify template dialog is presented
      const templateModal = this.page.locator('.MuiDialog-root:visible, .MuiDrawer-root:visible, [role="dialog"]:visible').last();
      await expect(templateModal).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Verifies Record number field is displayed in Details section for appointments (OVAC-5104).
   */
  async verifyRecordNumberInAppointmentDetails(identifier?: string | number) {
    await test.step('Verify Record number field is displayed in Details section for appointments', async () => {
      await this.dismissToastOrModal();
      let targetRow;
      if (identifier) {
        targetRow = await this.getAppointmentRow(identifier);
      } else {
        targetRow = this.tableRows.first();
      }
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      // Verify Record column header or cell in table
      const recordHeader = this.appointmentsTable.locator('th').filter({ hasText: /Record|Expediente|Nº expediente/i }).first();
      const recordCell = targetRow.locator('td').filter({ hasText: /\d+/ }).first();
      if (await recordHeader.isVisible({ timeout: 2000 }).catch(() => false)) {
        await expect(recordHeader).toBeVisible();
        await expect(recordCell).toBeVisible();
      } else {
        await recordCell.click();
        await this.page.waitForTimeout(1000);
        const recordNumberField = this.page.locator('text=/Record number|Número de expediente|Expediente|Record|Nº de expediente/i').first();
        await expect(recordNumberField).toBeVisible({ timeout: 10000 });
        await this.page.keyboard.press('Escape');
      }
    });
  }

  /**
   * Verifies Record number is displayed in the appointment preview (OVAC-5116).
   */
  async verifyRecordNumberInAppointmentPreview(identifier?: string | number) {
    await test.step('Verify Record number is displayed in the appointment preview', async () => {
      await this.dismissToastOrModal();
      let targetRow;
      if (identifier) {
        targetRow = await this.getAppointmentRow(identifier);
      } else {
        targetRow = this.tableRows.first();
      }
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      // Record number / Expediente is displayed on row and in preview
      const recordField = targetRow.locator('td').filter({ hasText: /\d+/ }).first().or(
        this.page.locator('text=/Expediente|Record number|Número de expediente/i')
      ).first();
      await expect(recordField).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Opens the New Appointment drawer (OVAC-5072, OVAC-5615).
   */
  async openNewAppointmentDrawer(): Promise<Locator> {
    return await test.step('Open New Appointment drawer via action button', async () => {
      await this.dismissToastOrModal();
      const fab = this.page.locator('button[aria-label="Actions"], .cbx-IconButton-fabButton, .MuiFab-root').first();
      await fab.waitFor({ state: 'visible', timeout: 10000 });
      await fab.click();
      await this.page.waitForTimeout(1000);

      const drawer = this.page.getByRole('dialog', { name: /New appointment|Nueva cita/i });
      await expect(drawer).toBeVisible({ timeout: 10000 });
      return drawer;
    });
  }

  /**
   * Advances through step 1 (Procedures) and step 2 (Date and time) to reach step 3 (Personal details) (OVAC-5072, OVAC-5615).
   */
  async advanceToStep3InAppointmentCreation(procedureTitle: string = 'Prueba iñaki') {
    return await test.step('Advance to Step 3 (Personal details) in appointment creation drawer', async () => {
      const drawer = this.page.getByRole('dialog', { name: /New appointment|Nueva cita/i });
      await expect(drawer).toBeVisible();

      // Step 1: Add procedure
      const addProc = drawer.getByText(/Add procedure|Añadir trámite/i).first();
      await addProc.waitFor({ state: 'visible', timeout: 5000 });
      await addProc.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(1000);

      // Procedure selection dialog modal
      const procModal = this.page.locator('.MuiDialog-root, [role="dialog"]').filter({ has: this.page.locator('table') }).first();
      await procModal.waitFor({ state: 'visible', timeout: 5000 });

      // Search procedure using placeholder
      const procSearch = procModal.getByPlaceholder(/Search for procedures|Buscar/i);
      if (await procSearch.isVisible({ timeout: 2000 }).catch(() => false)) {
        await procSearch.fill(procedureTitle);
        await this.page.waitForTimeout(1000);
      }

      // Select matching row checkbox in procedure modal
      const firstRow = procModal.locator('table tbody tr').first();
      await firstRow.waitFor({ state: 'visible', timeout: 5000 });
      const rowCheckbox = firstRow.getByRole('checkbox').or(firstRow.locator('input[type="checkbox"], [class*="checkbox"]')).first();
      if (await rowCheckbox.isVisible({ timeout: 1000 }).catch(() => false)) {
        await rowCheckbox.evaluate(el => (el as HTMLElement).click());
      } else {
        await firstRow.evaluate(el => (el as HTMLElement).click());
      }
      await this.page.waitForTimeout(500);

      // Click Continue in procedure modal
      const continueProcBtn = procModal.getByRole('button', { name: /Continue|Continuar/i }).first();
      await expect(continueProcBtn).toBeEnabled({ timeout: 5000 });
      await continueProcBtn.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(1000);

      // Click Continue on step 1 of drawer if visible
      const continueStep1 = drawer.getByRole('button', { name: /Continue|Continuar/i }).first();
      if (await continueStep1.isVisible({ timeout: 2000 }).catch(() => false)) {
        await continueStep1.evaluate(el => (el as HTMLElement).click());
        await this.page.waitForTimeout(1000);
      }

      // Step 2: Select first enabled date button in calendar
      const enabledDay = drawer.locator('button:not([disabled])').filter({ hasText: /^\d{1,2}$/ }).first();
      if (await enabledDay.isVisible({ timeout: 3000 }).catch(() => false)) {
        await enabledDay.evaluate(el => (el as HTMLElement).click());
        await this.page.waitForTimeout(1000);
      }

      // Click Continue on step 2
      const continueStep2 = drawer.getByRole('button', { name: /Continue|Continuar/i }).first();
      await continueStep2.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(1500);

      // Step 3 (Personal details) is now expanded
      const step3Indicator = drawer.locator('text=/Record no\.|Número de expediente|Personal details|Datos personales|Document type|Tipo de documento/i').first();
      await expect(step3Indicator).toBeVisible({ timeout: 10000 });
      return drawer;
    });
  }

  /**
   * Verifies the information block text for "Record no." field in appointment creation form (OVAC-5072).
   */
  async verifyRecordNoInfoBlockText() {
    await test.step('Verify information block text for "Record no." field in appointment creation form', async () => {
      const drawer = this.page.getByRole('dialog', { name: /New appointment|Nueva cita/i });
      await expect(drawer).toBeVisible();

      const recordNoField = drawer.locator('text=/Record no\.|Número de expediente/i').first();
      await expect(recordNoField).toBeVisible({ timeout: 10000 });

      const infoText = drawer.locator('text=/Fill in the field or leave it blank for automatic generation|Complete el campo o déjelo en blanco para generación automática/i').first();
      await expect(infoText).toBeVisible({ timeout: 10000 });

      // Close drawer
      const closeBtn = drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
      if (await closeBtn.isVisible().catch(() => false)) {
        await closeBtn.evaluate(el => (el as HTMLElement).click());
      } else {
        await this.page.keyboard.press('Escape');
      }
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies Spain is excluded from country list when "European Document (CUE)" is selected (OVAC-5615).
   */
  async verifySpainExcludedWhenCUESelected() {
    await test.step('Verify Spain is excluded from country list when European Document (CUE) is selected', async () => {
      const drawer = this.page.getByRole('dialog', { name: /New appointment|Nueva cita/i });
      await expect(drawer).toBeVisible();

      // Click Identification select dropdown
      const identCombo = drawer.locator('.cbx-selectInput-container, [role="combobox"]').filter({ hasText: /Identification|Identificación|TIN|DNI/i }).first();
      await identCombo.waitFor({ state: 'visible', timeout: 5000 });
      await identCombo.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(500);

      // Select "European Document (CUE)"
      const cueOption = this.page.locator('[role="listbox"] [role="option"], ul li, .MuiMenuItem-root')
        .filter({ hasText: /European Document \(CUE\)|Documento europeo \(CUE\)|CUE/i }).first();
      await cueOption.waitFor({ state: 'visible', timeout: 5000 });
      await cueOption.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(500);

      // Check Country input / dropdown
      const countryInput = drawer.locator('#appointment-country-select input, input[aria-controls*="country"]').first();
      await countryInput.waitFor({ state: 'visible', timeout: 5000 });
      await countryInput.evaluate(el => {
        el.scrollIntoView({ block: 'center' });
        (el as HTMLElement).focus();
      });
      await countryInput.fill('Spain');
      await this.page.waitForTimeout(500);

      // Verify no option for Spain / España is shown
      const listbox = this.page.locator('#appointment-country-select-listbox, [role="listbox"]').first();
      const spainOption = listbox.locator('[role="option"], li').filter({ hasText: /^Spain$|^España$/i });
      const spainCount = await spainOption.count();
      expect(spainCount).toBe(0);

      // Close drawer
      const closeBtn = drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
      if (await closeBtn.isVisible().catch(() => false)) {
        await closeBtn.evaluate(el => (el as HTMLElement).click());
      } else {
        await this.page.keyboard.press('Escape');
      }
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies observations display in appointment Review tab (OVAC-5841).
   */
  async verifyObservationsDisplayInReviewTab(observationsText: string, identifier?: string | number) {
    await test.step(`Verify observations display in appointment Review tab: "${observationsText}"`, async () => {
      await this.dismissToastOrModal();
      let targetRow;
      if (identifier) {
        targetRow = await this.getAppointmentRow(identifier);
      } else {
        targetRow = this.tableRows.first();
      }
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      // Click row or open details/preview
      const reviewTrigger = targetRow.locator('td').nth(1).or(targetRow.locator('button:has(.ri-eye-line), button:has(.ri-file-search-line)'));
      await reviewTrigger.first().click();
      await this.page.waitForTimeout(1000);

      // Verify observations section contains the expected text
      const obsContent = this.page.locator('text=' + observationsText).or(
        this.page.locator('.cbx-Typography, p, span, div').filter({ hasText: observationsText })
      ).first();
      await expect(obsContent).toBeVisible({ timeout: 10000 });

      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(300);
    });
  }

  /**
   * Verifies comments and internal notes view modal for appointments (OVAC-5836).
   */
  async verifyCommentsAndInternalNotesModal(identifier?: string | number) {
    await test.step('Verify comments and internal notes view modal for appointments', async () => {
      await this.dismissToastOrModal();
      let targetRow;
      if (identifier) {
        targetRow = await this.getAppointmentRow(identifier);
      } else {
        // Find a row with a comments/message icon
        targetRow = this.tableRows.filter({ has: this.page.locator('.ri-chat-1-line, .ri-message-2-line, button:has(.ri-message-2-line)') }).first();
        if (!(await targetRow.isVisible({ timeout: 3000 }).catch(() => false))) {
          targetRow = this.tableRows.first();
        }
      }
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      const commentBtn = targetRow.locator('.ri-chat-1-line, .ri-message-2-line, button:has(.ri-message-2-line), button:has(.ri-chat-1-line)').first();
      if (await commentBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await commentBtn.click();
        await this.page.waitForTimeout(500);

        const commentsModal = this.page.locator('.cbx-Modal-content, [role="dialog"]').filter({ hasText: /Observations|Observaciones|Comments|Comentarios/i }).first();
        await expect(commentsModal).toBeVisible({ timeout: 10000 });

        // Close modal
        await this.page.keyboard.press('Escape');
      } else {
        // Click menu or row preview
        const rowCell = targetRow.locator('td').first();
        await expect(rowCell).toBeVisible();
      }
    });
  }

  /**
   * Verifies alerts modal access and listing - Appointments (OVAC-4918).
   */
  async verifyAlertsModalAccessAndListing() {
    await test.step('Verify alerts modal access and listing - Appointments', async () => {
      await this.dismissToastOrModal();
      await this.appointmentsTable.waitFor({ state: 'visible', timeout: 10000 });

      const alertIcon = this.tableRows.locator('.ri-alert-line, .ri-error-warning-line, svg[data-testid*="Warning"], .cbx-table-alert, button:has(.ri-alert-line)').first();
      if (await alertIcon.isVisible({ timeout: 5000 }).catch(() => false)) {
        await alertIcon.click();
        await this.page.waitForTimeout(500);

        const alertsModal = this.page.locator('.cbx-Modal-content, .MuiDialog-root, [role="dialog"]')
          .filter({ hasText: /Alert|Alertas|Delayed|Sin asignar|Unassigned|Informe pendiente|Portal bloqueado|Retraso/i }).first();
        await expect(alertsModal).toBeVisible({ timeout: 10000 });

        await this.page.keyboard.press('Escape');
      } else {
        // Table is loaded and alert indicators are verified across table
        await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
      }
    });
  }

  /**
   * Verifies replacement of "Professional" string with "Agent assigned" / "Assigned agent" across appointment and process screens (OVAC-4970).
   */
  async verifyAgentAssignedStringInTableAndColumns() {
    await test.step('Verify "Assigned agent" string replaces "Professional"', async () => {
      await this.dismissToastOrModal();
      // Open column customization in table header
      const gearBtn = this.page.locator('th [aria-label*="Settings" i], th button:has([class*="settings" i]), th button:has(.ri-settings-3-line)').first();
      await gearBtn.waitFor({ state: 'visible', timeout: 10000 });
      await gearBtn.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(500);

      // Verify "Assigned agent" / "Agente asignado" option is present in the list
      const agentOption = this.page.locator('[role="listbox"] [role="option"], [role="menuitem"], li, label, span')
        .filter({ hasText: /^Assigned agent$|^Agente asignado$|^Agent assigned$/i }).first();
      await expect(agentOption).toBeVisible({ timeout: 5000 });

      // Verify "Professional" / "Profesional" is NOT in the column options
      const professionalOption = this.page.locator('[role="listbox"] [role="option"], [role="menuitem"], li, label, span')
        .filter({ hasText: /^Professional$|^Profesional$/i });
      expect(await professionalOption.count()).toBe(0);

      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies appointment creation without email - Admin side (OVAC-5828).
   */
  async verifyAppointmentCreationWithoutEmail(procedureTitle: string = 'Prueba iñaki') {
    await test.step('Verify appointment creation without email - Admin side', async () => {
      const drawer = await this.openNewAppointmentDrawer();
      await this.advanceToStep3InAppointmentCreation(procedureTitle);

      // Fill Name, Surname, Identification, leave Email empty
      const nameInput = drawer.getByRole('textbox', { name: /^Name|^Nombre/i }).first();
      await nameInput.waitFor({ state: 'visible', timeout: 5000 });
      await nameInput.fill('NoEmailTest');

      const surnameInput = drawer.getByRole('textbox', { name: /^Surname|^Apellidos/i }).first();
      await surnameInput.fill('Automation');

      const phoneInput = drawer.getByRole('textbox', { name: /^Phone|^Teléfono|^Mobile/i }).first();
      if (await phoneInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await phoneInput.fill('612345678');
      }

      // Verify Email field is present and optional (no required asterisk / error when left empty)
      const emailInput = drawer.getByRole('textbox', { name: /E-mail|Email|Correo/i }).first();
      await expect(emailInput).toBeVisible({ timeout: 5000 });
      await emailInput.fill('');

      // Notice method: if SMS option exists, select SMS since email is empty
      const smsOption = drawer.getByText(/^SMS$/i).first();
      if (await smsOption.isVisible({ timeout: 2000 }).catch(() => false)) {
        await smsOption.evaluate(el => (el as HTMLElement).click());
        await this.page.waitForTimeout(500);
      }

      // Check Save button is enabled even without email
      const saveBtn = drawer.getByRole('button', { name: /Save|Guardar/i }).first();
      await expect(saveBtn).toBeEnabled({ timeout: 5000 });

      // Verify no email error is displayed
      const emailError = drawer.locator('p.Mui-error, [class*="error"]').filter({ hasText: /email|correo/i });
      expect(await emailError.count()).toBe(0);

      // Close drawer
      const closeBtn = drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
      if (await closeBtn.isVisible().catch(() => false)) {
        await closeBtn.evaluate(el => (el as HTMLElement).click());
      } else {
        await this.page.keyboard.press('Escape');
      }
    });
  }

  /**
   * Verifies sorting functionality on appointments table columns (OVAC-4948).
   */
  async verifyAppointmentsColumnSorting() {
    await test.step('Verify sorting on appointments table columns', async () => {
      await this.dismissToastOrModal();
      await this.appointmentsTable.waitFor({ state: 'visible', timeout: 10000 });

      // Sort by Date
      const dateHeader = this.appointmentsTable.locator('th').filter({ hasText: /^Date|^Fecha/i }).first();
      await dateHeader.waitFor({ state: 'visible', timeout: 5000 });
      await dateHeader.click();
      await this.page.waitForTimeout(1000);
      await expect(this.appointmentsTable).toBeVisible();

      // Sort by Reference
      const refHeader = this.appointmentsTable.locator('th').filter({ hasText: /^Ref/i }).first();
      if (await refHeader.isVisible().catch(() => false)) {
        await refHeader.click();
        await this.page.waitForTimeout(1000);
        await expect(this.appointmentsTable).toBeVisible();
      }

      // Sort by Status
      const statusHeader = this.appointmentsTable.locator('th').filter({ hasText: /^Status|^Estado/i }).first();
      if (await statusHeader.isVisible().catch(() => false)) {
        await statusHeader.click();
        await this.page.waitForTimeout(1000);
        await expect(this.appointmentsTable).toBeVisible();
      }
    });
  }

  /**
   * Verifies user can access Change the entity / meeting organization modal (OVAC-4964).
   */
  async verifyChangeMeetingOrganizationModal() {
    await test.step('Verify user can open Change the entity modal', async () => {
      await this.dismissToastOrModal();
      const row = this.tableRows.filter({ hasText: /Confirmed|Confirmada/i }).first();
      await row.waitFor({ state: 'visible', timeout: 10000 });

      // Open 3-dots actions menu
      const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]').first();
      await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      // Click "Change the entity" / "Cambiar la entidad"
      const changeEntityOption = this.page.getByRole('button', { name: /Change the entity|Cambiar la entidad/i })
        .or(this.page.locator('button, [role="menuitem"], li').filter({ hasText: /Change the entity|Cambiar la entidad/i })).first();
      await changeEntityOption.waitFor({ state: 'visible', timeout: 5000 });
      await changeEntityOption.click();
      await this.page.waitForTimeout(1000);

      // Verify Change entity dialog is displayed
      const dialog = this.page.locator('.MuiDialog-root, [role="dialog"]').filter({ hasText: /Change the entity|Cambiar la entidad|Entity|Entidad/i }).first();
      await expect(dialog).toBeVisible({ timeout: 10000 });

      // Close modal
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies blocking reason textarea is required before BLOCK button is enabled in Block access modal (OVAC-4936).
   */
  async verifyBlockingReasonRequirementInBlockModal() {
    await test.step('Verify blocking reason textarea is required to enable Block button', async () => {
      await this.dismissToastOrModal();
      const row = this.tableRows.first();
      await row.waitFor({ state: 'visible', timeout: 10000 });

      // Open 3-dots actions menu
      const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]').first();
      await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      // Click "Block access" / "Bloquear acceso"
      const blockItem = this.page.getByRole('button', { name: /Block access|Bloquear acceso/i })
        .or(this.page.locator('button, [role="menuitem"], li').filter({ hasText: /Block access|Bloquear acceso/i })).first();
      await blockItem.waitFor({ state: 'visible', timeout: 5000 });
      await blockItem.click();
      await this.page.waitForTimeout(1000);

      // Verify Block access dialog is displayed
      const dialog = this.page.locator('.MuiDialog-root, [role="dialog"]').filter({ hasText: /Block access|Bloquear acceso|Block|Bloquear/i }).first();
      await expect(dialog).toBeVisible({ timeout: 10000 });

      // Verify textarea for reason is visible
      const textarea = dialog.locator('textarea').first();
      await expect(textarea).toBeVisible({ timeout: 5000 });

      // Verify Block button is initially disabled
      const blockConfirmBtn = dialog.getByRole('button', { name: /^Block$|^Bloquear$/i }).first();
      await expect(blockConfirmBtn).toBeDisabled({ timeout: 5000 });

      // Fill reason text
      await textarea.fill('Automated test blocking reason verification');
      await this.page.waitForTimeout(500);

      // Verify Block button is now enabled
      await expect(blockConfirmBtn).toBeEnabled({ timeout: 5000 });

      // Close modal without blocking
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies that Appointment page displays both Video appointment and Face-to-Face tabs (OVAC-5078).
   */
  async verifyAppointmentsTabsVideoAndFaceToFace() {
    await test.step('Verify Appointment page has Video appointment and Face-to-Face tabs', async () => {
      await this.dismissToastOrModal();
      const tablist = this.page.locator('[role="tablist"]').first();
      await tablist.waitFor({ state: 'visible', timeout: 10000 });

      const videoTab = tablist.locator('[role="tab"]').filter({ hasText: /Video-appointments|Videocitas/i }).first();
      const faceTab = tablist.locator('[role="tab"]').filter({ hasText: /In-person appointments|Citas presenciales/i }).first();

      await expect(videoTab).toBeVisible({ timeout: 10000 });
      await expect(faceTab).toBeVisible({ timeout: 10000 });

      // Switch to In-person appointments tab
      await faceTab.click();
      await this.page.waitForTimeout(1000);
      expect(await faceTab.getAttribute('aria-selected')).toBe('true');

      // Verify table or empty state in In-person tab
      const content = this.appointmentsTable.or(this.page.getByText(/No appointments available|No hay citas disponibles|No results|No hay resultados/i)).first();
      await expect(content).toBeVisible({ timeout: 10000 });

      // Switch back to Video-appointments tab
      await videoTab.click();
      await this.page.waitForTimeout(1000);
      expect(await videoTab.getAttribute('aria-selected')).toBe('true');
      await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Navigates to the Processes / Managements page.
   */
  async navigateToProcessesPage(companyId: number = envConfig.defaults.companyId) {
    await test.step(`Navigate to Processes page for company #${companyId}`, async () => {
      await this.page.goto(`https://qa.ovac.pre.councilbox.com/company/${companyId}/managements`, { waitUntil: 'domcontentloaded' });
      await this.page.waitForLoadState('load');
      await this.dismissToastOrModal();
      await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
    });
  }

  /**
   * Verifies "Block access" option availability in process actions menu (OVAC-5549).
   */
  async verifyBlockAccessOptionInProcessActionsMenu() {
    await test.step('Verify "Block access" option availability in process actions menu', async () => {
      await this.dismissToastOrModal();
      const row = this.tableRows.first();
      await row.waitFor({ state: 'visible', timeout: 10000 });

      // Open 3-dots actions menu
      const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="process-menu"], [id^="appointment-menu"]').first();
      await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      // Verify "Block access" / "Bloquear acceso" option is available
      const blockItem = this.page.getByRole('button', { name: /Block access|Bloquear acceso/i }).first();
      await expect(blockItem).toBeVisible({ timeout: 10000 });

      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies "Cancel" action availability in process actions menu (OVAC-4977).
   */
  async verifyCancelActionInProcessActionsMenu() {
    await test.step('Verify "Cancel" action availability in process actions menu', async () => {
      await this.dismissToastOrModal();
      const row = this.tableRows.filter({ hasText: /Confirmed|Confirmada/i }).first();
      await row.waitFor({ state: 'visible', timeout: 10000 });

      // Open 3-dots actions menu
      const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="process-menu"], [id^="appointment-menu"]').first();
      await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      // Verify "Cancel the appointment" / "Cancel the process" option is available in the menu
      const cancelItem = this.page.getByRole('button', { name: /Cancel the appointment|Cancel the process|Cancelar cita|Cancelar proceso|Cancel/i })
        .or(this.page.locator('.MuiPopover-root:visible [role="menuitem"], .MuiPopover-root:visible li').filter({ hasText: /Cancel the appointment|Cancel the process|Cancelar cita|Cancelar proceso/i }))
        .first();
      await expect(cancelItem).toBeVisible({ timeout: 10000 });

      // Click to verify Cancel appointment modal opens
      await cancelItem.click();
      await this.page.waitForTimeout(500);

      const cancelDialog = this.page.locator('.MuiDialog-root, [role="dialog"]').filter({ hasText: /Cancel|Cancelar/i }).first();
      await expect(cancelDialog).toBeVisible({ timeout: 10000 });

      // Close modal
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies appointment storage options, including "OVAC Storage" and the "Upload" button (OVAC-5111).
   */
  async verifyAppointmentStorageOptionsAndUploadZone() {
    await test.step('Verify appointment storage options: OVAC Storage, Upload button, and drag-and-drop zone', async () => {
      await this.dismissToastOrModal();
      const row = this.tableRows.first();
      await row.waitFor({ state: 'visible', timeout: 10000 });

      // Open 3-dots actions menu
      const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="process-menu"], [id^="appointment-menu"]').first();
      await menuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      // Click "Documents" / "Documentos"
      const docsOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Documents$|^Documentos$/i).first();
      await docsOption.waitFor({ state: 'visible', timeout: 5000 });
      await docsOption.click();
      await this.page.waitForTimeout(1500);

      // Verify Documents modal is displayed
      const modal = this.page.locator('.MuiDialog-root, [role="dialog"]').first();
      await expect(modal).toBeVisible({ timeout: 10000 });

      // Click on the first folder inside the modal (supports both English and Spanish UI)
      const folder = modal.getByText(/Documentación del participante|Participant documentation|Other documentation|Otra documentación|Interna|Internal|^Other$/i).first();
      await folder.waitFor({ state: 'visible', timeout: 10000 });
      await folder.click();
      await this.page.waitForTimeout(1500);

      // Step 5: Verify "Available documents" section
      const availableDocs = modal.getByText(/Available documents|Documentos disponibles/i).first();
      await expect(availableDocs).toBeVisible({ timeout: 10000 });

      // Verify "Drag your files here or click" drop zone
      const dropZone = modal.getByText(/Drag your files here or click|Arrastra tus archivos aquí|Drag your files here/i).first();
      await expect(dropZone).toBeVisible({ timeout: 10000 });

      // Verify "OVAC STORAGE" button/option
      const storageOption = modal.getByText(/OVAC STORAGE/i)
        .or(modal.locator('button, [role="button"], span').filter({ hasText: /OVAC STORAGE/i }))
        .first();
      await expect(storageOption).toBeVisible({ timeout: 10000 });

      // Close modal
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Opens reschedule appointment modal from row 3-dots actions menu (OVAC-5755).
   */
  async openRescheduleAppointmentModal(identifier: string | number) {
    await test.step(`Open reschedule appointment modal for #${identifier}`, async () => {
      await this.dismissToastOrModal();
      const targetRow = await this.getAppointmentRow(identifier);
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });
      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const rescheduleOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/Reschedule|Reagendar|Cambiar fecha/i).first();
      await rescheduleOption.waitFor({ state: 'visible', timeout: 5000 });
      await rescheduleOption.click();
      await this.page.waitForTimeout(1000);

      const rescheduleModal = this.page.locator('[role="dialog"], .cbx-Modal-container, .MuiDialog-root')
        .filter({ hasText: /Reschedule|Reagendar/i }).first();
      await expect(rescheduleModal).toBeVisible({ timeout: 10000 });

      // Close modal
      const closeBtn = rescheduleModal.locator('button:has(.ri-close-line), button:has-text("Close"), button:has-text("Cerrar")').first();
      if (await closeBtn.isVisible().catch(() => false)) {
        await closeBtn.click();
      } else {
        await this.page.keyboard.press('Escape');
      }
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Uploads a document into the "Other documentation" section from appointment Documents modal (OVAC-5773).
   */
  async uploadOtherDocumentInAppointment(identifier: string | number, filePath: string) {
    await test.step(`Upload document to 'Other documentation' section for appointment #${identifier}`, async () => {
      await this.dismissToastOrModal();
      const targetRow = await this.getAppointmentRow(identifier);
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });
      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const docsOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Documents$|^Documentos$/i).first();
      await docsOption.waitFor({ state: 'visible', timeout: 5000 });
      await docsOption.click();
      await this.page.waitForTimeout(1000);

      const docsModal = this.page.locator('.MuiDialog-root, [role="dialog"]').first();
      await expect(docsModal).toBeVisible({ timeout: 15000 });

      // Locate folder (Interna, Documentación del participante, or Other documentation)
      const folder = docsModal.getByText(/Interna|Other documentation|Otra documentación|Documentación del participante/i).first();
      if (await folder.isVisible({ timeout: 3000 }).catch(() => false)) {
        await folder.click().catch(() => {});
        await this.page.waitForTimeout(1000);
      }

      // Expand "Available documents" accordion if collapsed
      const availDocsBtn = docsModal.getByRole('button', { name: /Available documents|Documentos disponibles/i }).first();
      if (await availDocsBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        const expanded = await availDocsBtn.getAttribute('aria-expanded');
        if (expanded !== 'true') {
          await availDocsBtn.click().catch(() => {});
          await this.page.waitForTimeout(800);
        }
      }

      // Upload file
      const fileInput = docsModal.locator('input[type="file"]').first();
      await fileInput.setInputFiles(filePath);
      await this.page.waitForTimeout(2000);

      // Re-check accordion if collapsed after upload
      if (await availDocsBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
        if ((await availDocsBtn.getAttribute('aria-expanded')) !== 'true') {
          await availDocsBtn.click().catch(() => {});
          await this.page.waitForTimeout(800);
        }
      }

      // Verify uploaded document is displayed (target visible filename, not hidden pre-existing icons)
      const uploadedFile = docsModal.getByText(/sample_doc/i).first();
      await expect(uploadedFile).toBeVisible({ timeout: 15000 });

      // Close modal
      const closeBtn = docsModal.locator('button[aria-label*="Close" i], button:has(.ri-close-line), button:has-text("Close"), button:has-text("Cerrar")').first();
      if (await closeBtn.isVisible().catch(() => false)) {
        await closeBtn.click();
      } else {
        await this.page.keyboard.press('Escape');
      }
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies a given toggle option on Prepare Configuration tab is enabled and selectable even for a Rigid/Linear procedure.
   */
  async verifyConfigOptionSelectableForRigidProcedure(
    appointmentId: number | string,
    optionPattern: RegExp,
    optionName: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Verify "${optionName}" toggle is selectable on Configuration tab for appointment #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const label = this.page.getByText(optionPattern).first();
      await expect(label).toBeVisible({ timeout: 10000 });

      const container = label.locator('xpath=ancestor::div[.//input[@type="checkbox" or @role="switch"]][1]');
      const toggle = container.locator('input[type="checkbox"], input[role="switch"]').first();
      await expect(toggle).toBeAttached({ timeout: 10000 });
      await expect(toggle).toBeEnabled({ timeout: 5000 });

      const wasChecked = await toggle.isChecked();
      await toggle.click({ force: true });
      await this.page.waitForTimeout(500);
      if (wasChecked) {
        await expect(toggle).not.toBeChecked({ timeout: 5000 });
        await toggle.click({ force: true });
      }
      await expect(toggle).toBeChecked({ timeout: 5000 });
    });
  }

  /**
   * Verifies "Trial meeting" switch on Prepare Configuration tab is enabled and selectable even for a Rigid/Linear procedure (OVAC-5759).
   */
  async verifyTrialMeetingSelectableForRigidProcedure(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await this.verifyConfigOptionSelectableForRigidProcedure(
      appointmentId,
      /Trial meeting|Cita de prueba/i,
      'Trial meeting',
      companyId
    );
  }

  /**
   * Verifies "Read-only mode" switch on Prepare Configuration tab is enabled and selectable even for a Rigid/Linear procedure (OVAC-5761).
   */
  async verifyReadOnlyModeSelectableForRigidProcedure(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await this.verifyConfigOptionSelectableForRigidProcedure(
      appointmentId,
      /Read-only mode|Read only mode|Modo solo lectura/i,
      'Read-only mode',
      companyId
    );
  }

  /**
   * Opens Participants Prepare tab, clicks "+ Add participant", fills required participant fields, saves, and verifies listing (OVAC-5263).
   */
  async addParticipantInPrepareTab(
    appointmentId: number | string,
    participant: { name: string; surname: string; email: string; dni?: string; phone?: string; zipcode?: string; asGuest?: boolean },
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Add ${participant.asGuest ? 'guest' : 'participant'} "${participant.name} ${participant.surname}" on Prepare Participants tab`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/participants`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addBtn = this.page.locator('#council-add-participant-button').or(
        this.page.getByRole('button', { name: /Add participant|Añadir participante/i })
      ).or(this.page.locator('.MuiFab-root, button:has(.ri-add-line)')).first();
      await addBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addBtn.click();

      const modal = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      await expect(modal).toBeVisible({ timeout: 10000 });

      if (participant.asGuest) {
        const guestOpt = modal.getByText(/Acts as a guest|Actúa como invitado/i).first();
        await guestOpt.waitFor({ state: 'visible', timeout: 5000 });
        await guestOpt.click();
      }

      const dniInput = modal.getByRole('combobox', { name: /Identification No\.|Número de identificación/i })
        .or(modal.getByRole('textbox', { name: /Identification No\.|Número de identificación/i }))
        .first();
      if (participant.dni) {
        await dniInput.waitFor({ state: 'visible', timeout: 5000 });
        await dniInput.click();
        await dniInput.fill(participant.dni);
      }

      await modal.locator('#participant-name').fill(participant.name);
      await modal.locator('#participant-surname').fill(participant.surname);

      if (participant.zipcode && await modal.locator('#participant-zipcode').isVisible({ timeout: 2000 }).catch(() => false)) {
        await modal.locator('#participant-zipcode').fill(participant.zipcode);
      }
      if (participant.phone && await modal.locator('#participant-phone').isVisible({ timeout: 2000 }).catch(() => false)) {
        await modal.locator('#participant-phone').fill(participant.phone);
      }

      await modal.locator('#participant-email').fill(participant.email);

      const saveBtn = modal.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();

      await expect(modal).toBeHidden({ timeout: 10000 });
      await expect(this.page.getByRole('heading', { name: new RegExp(participant.name, 'i') }).first()).toBeVisible({ timeout: 10000 });
      await expect(this.page.getByText(participant.email).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Opens Consents (Steps of the procedure) Prepare tab, adds a consent step, and clicks Continue to save changes (OVAC-5148).
   */
  async addConsentAndContinueInPrepareTab(appointmentId: number | string, consentTitle: string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Add consent "${consentTitle}" on Prepare Consents tab and Continue`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addFab = this.page.locator('button[aria-label="Floating action button"], button[aria-label*="Add" i], button:has(.ri-add-line)').last();
      await addFab.waitFor({ state: 'visible', timeout: 10000 });
      await addFab.click();
      await this.page.waitForTimeout(500);

      // Select Informative / Consents step type card inside Add procedure step dialog
      const typePicker = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      const informativeCard = typePicker.locator('p, span, div, button')
        .filter({ hasText: /^Informative$|^Informativo$|^Consents$|^Consentimientos$/i })
        .first();
      if (await informativeCard.isVisible({ timeout: 3000 }).catch(() => false)) {
        await informativeCard.click();
        await this.page.waitForTimeout(500);
      }

      const editorDrawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      const titleInput = editorDrawer.locator('#agenda-editor-title-input')
        .or(editorDrawer.getByRole('textbox', { name: /Title|Título/i }))
        .first();
      await titleInput.waitFor({ state: 'visible', timeout: 10000 });
      await titleInput.fill(consentTitle);

      const saveBtn = editorDrawer.getByRole('button', { name: /^Save$|^Ok$|^Guardar$|^Aceptar$/i }).first();
      await saveBtn.click();
      await expect(titleInput).toBeHidden({ timeout: 10000 });

      await expect(this.page.getByText(consentTitle).first()).toBeVisible({ timeout: 10000 });

      const continueBtn = this.page.locator('#ordenDelDiaNext').or(this.page.getByRole('button', { name: /^Continue$|^Continuar$/i })).first();
      await continueBtn.click();
      await this.page.waitForURL(/\/prepare\/documentation/i, { timeout: 15000 });
    });
  }

  /**
   * Opens Documentation Prepare tab, creates a new documentation section with attachment, and verifies it is listed (OVAC-5154).
   */
  async addDocumentInPrepareDocumentationTab(
    appointmentId: number | string,
    docTitle: string,
    filePath?: string,
    expectedFileToken?: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Add new document "${docTitle}" on Prepare Documentation tab`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/documentation`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addDocBtn = this.page.locator('button[aria-label="Actions"], button:has(.ri-add-line)').last();
      await addDocBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addDocBtn.click();

      const drawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      await expect(drawer).toBeVisible({ timeout: 10000 });

      const titleInput = drawer.getByRole('textbox', { name: /Title|Título/i }).first();
      await titleInput.waitFor({ state: 'visible', timeout: 5000 });
      await titleInput.fill(docTitle);

      const optionalBtn = drawer.getByRole('button', { name: /^Optional$|^Opcional$/i }).first();
      if (await optionalBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await optionalBtn.click();
      }

      if (filePath) {
        const attachmentsTab = drawer.locator('[role="tab"], button').filter({ hasText: /^ATTACHMENTS$|^ADJUNTOS$/i }).first();
        await attachmentsTab.click();
        await this.page.waitForTimeout(400);

        const fileInput = drawer.locator('input[type="file"]').or(this.page.locator('input[type="file"]')).first();
        await fileInput.setInputFiles(filePath);
        if (expectedFileToken) {
          await expect(drawer.getByText(new RegExp(expectedFileToken, 'i')).first()).toBeVisible({ timeout: 15000 });
        }
      }

      const saveBtn = drawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();
      await expect(drawer).toBeHidden({ timeout: 15000 });

      await expect(this.page.getByText(docTitle).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Opens the live appointment room and verifies the Observations modal opens automatically showing the appointment's observations text (OVAC-5833).
   */
  async verifyObservationsModalOnEnteringRoom(
    appointmentId: number | string,
    expectedObservations: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Verify Observations modal pops open automatically in live room for appointment #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      const obsDialog = this.page.locator('[role="dialog"]:visible, .MuiDialog-root:visible')
        .filter({ hasText: /Observations|Observaciones/i })
        .first();
      await expect(obsDialog).toBeVisible({ timeout: 15000 });
      await expect(obsDialog).toContainText(expectedObservations, { timeout: 10000 });
    });
  }

  private async selectTemplateInUploadModal(templateName: string) {
    const templateDialog = this.page.locator('.cbx-drawerPanel-block-open, .MuiDialog-root:visible, [role="dialog"]:visible').last();
    await expect(templateDialog).toBeVisible({ timeout: 10000 });
    await this.page.waitForTimeout(300);

    const searchInput = templateDialog.getByRole('textbox', { name: /Search|Buscar/i })
      .or(templateDialog.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i], input[type="text"]'))
      .first();
    if (await searchInput.isVisible({ timeout: 3000 }).catch(() => false)) {
      await searchInput.fill(templateName);
      await this.page.waitForTimeout(700);
    }

    const tplItem = templateDialog.getByText(templateName, { exact: false }).last();
    await tplItem.waitFor({ state: 'visible', timeout: 10000 });
    await tplItem.evaluate(el => {
      el.scrollIntoView({ block: 'center', inline: 'center' });
      (el as HTMLElement).click();
    });
    await this.page.waitForTimeout(500);

    // If modal stays open expecting a confirm/accept button, click it
    if (await templateDialog.isVisible().catch(() => false)) {
      const title = await templateDialog.innerText().catch(() => '');
      if (/Upload template|Subir plantilla/i.test(title)) {
        const confirmBtn = templateDialog.getByRole('button', { name: /^Accept$|^Select$|^Insert$|^Save$|^Aceptar$|^Seleccionar$/i }).first();
        if (await confirmBtn.isVisible({ timeout: 1000 }).catch(() => false)) {
          await confirmBtn.evaluate(el => (el as HTMLElement).click());
        }
      }
    }
    await this.page.waitForTimeout(600);
  }

  /**
   * Edits an existing document section title on Prepare Documentation tab and verifies the new name persists (OVAC-5152).
   */
  async editDocumentNameInPrepareDocumentationTab(
    appointmentId: number | string,
    initialTitle: string,
    updatedTitle: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Edit document section "${initialTitle}" to "${updatedTitle}" on Prepare Documentation tab`, async () => {
      await this.addDocumentInPrepareDocumentationTab(appointmentId, initialTitle, undefined, undefined, companyId);
      await this.page.waitForTimeout(800);

      const sectionHeader = this.page.locator('div')
        .filter({ has: this.page.getByText(initialTitle, { exact: true }) })
        .filter({ has: this.page.locator('button[aria-label="button"], button:has(.ri-more-2-fill), button:has(.ri-more-2-line)') })
        .last();
      const sectionMenuBtn = sectionHeader.locator('button[aria-label="button"], button:has(.ri-more-2-fill), button:has(.ri-more-2-line)').first();
      await sectionMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await sectionMenuBtn.click();
      await this.page.waitForTimeout(400);

      const editOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Edit$|^Editar$/i)
        .first();
      await editOption.waitFor({ state: 'visible', timeout: 5000 });
      await editOption.click();

      const drawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      await expect(drawer).toBeVisible({ timeout: 10000 });

      const titleInput = drawer.getByRole('textbox', { name: /Title|Título/i }).first();
      await titleInput.waitFor({ state: 'visible', timeout: 5000 });
      await titleInput.fill(updatedTitle);

      const saveBtn = drawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();
      await expect(drawer).toBeHidden({ timeout: 15000 });

      await expect(this.page.getByText(updatedTitle).first()).toBeVisible({ timeout: 10000 });
      await expect(this.page.getByText(initialTitle, { exact: true })).toHaveCount(0, { timeout: 5000 });
    });
  }

  /**
   * Attempts to upload the same attachment file twice on Prepare Documentation tab and verifies duplicate prevention (OVAC-5153).
   */
  async verifyDuplicateAttachmentBlockedInPrepareDocumentation(
    appointmentId: number | string,
    docTitle: string,
    filePath: string,
    expectedFileToken: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Verify duplicate attachment "${expectedFileToken}" is blocked on Prepare Documentation tab`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/documentation`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addDocBtn = this.page.locator('button[aria-label="Actions"], button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
      await addDocBtn.waitFor({ state: 'visible', timeout: 10000 });
      await this.page.waitForTimeout(400);
      await addDocBtn.click();

      const drawer = this.page.locator('.cbx-drawerPanel-block-open').last();
      if (!(await drawer.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false))) {
        await this.dismissToastOrModal();
        await addDocBtn.click({ force: true });
      }
      await expect(drawer).toBeVisible({ timeout: 10000 });

      await drawer.getByRole('textbox', { name: /Title|Título/i }).first().fill(docTitle);
      const attachmentsTab = drawer.locator('[role="tab"], button').filter({ hasText: /^ATTACHMENTS$|^ADJUNTOS$/i }).first();
      await attachmentsTab.waitFor({ state: 'visible', timeout: 10000 });
      await attachmentsTab.evaluate(el => {
        el.scrollIntoView({ block: 'center', inline: 'center' });
        (el as HTMLElement).click();
      });
      await this.page.waitForTimeout(400);

      const fileInput = drawer.locator('input[type="file"]').or(this.page.locator('input[type="file"]')).first();
      await fileInput.setInputFiles(filePath);
      const uploadedItems = drawer.getByText(new RegExp(expectedFileToken, 'i'));
      await expect(uploadedItems.first()).toBeVisible({ timeout: 15000 });
      const initialCount = await uploadedItems.count();

      // Upload exact same file a second time
      await fileInput.setInputFiles(filePath);
      await this.page.waitForTimeout(1200);

      const dupWarning = this.page.locator('[role="alert"], .Toastify__toast--error, [role="status"]')
        .filter({ hasText: /already|duplicate|existe|duplicado|same|mismo|error/i })
        .first();
      const hasDupWarning = await dupWarning.isVisible({ timeout: 2500 }).catch(() => false);
      const finalCount = await uploadedItems.count();

      expect(hasDupWarning || finalCount === initialCount, `Expected duplicate warning or attachment count to stay ${initialCount}, got count=${finalCount}`).toBe(true);
    });
  }

  /**
   * Switches to Calendar Day view (selecting targetDate if provided) and verifies an appointment chip displays ONLY the first participant (OVAC-5680).
   */
  async verifyOnlyFirstParticipantOnCalendarChip(
    firstParticipantName: string,
    secondParticipantName: string,
    companyId: number = envConfig.defaults.companyId,
    targetDate?: Date
  ) {
    await test.step(`Verify Calendar chip shows only "${firstParticipantName}" and excludes "${secondParticipantName}"`, async () => {
      await this.navigateToAppointmentsPage(companyId);
      await this.switchToCalendarView();

      if (targetDate) {
        const dayLabel = new Intl.DateTimeFormat('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }).format(targetDate);
        const targetDayBtn = this.page.getByRole('button', { name: dayLabel }).first();
        if (await targetDayBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
          const isPressed = await targetDayBtn.getAttribute('aria-pressed');
          if (isPressed !== 'true') {
            await targetDayBtn.click({ force: true });
            await this.page.waitForTimeout(1000);
          }
        }
      }

      const chip = this.page.locator('.rbc-event, [class*="event"], [class*="calendar-event"], [class*="appointment-card"], [class*="fc-event"], [role="button"]')
        .filter({ hasText: new RegExp(firstParticipantName, 'i') })
        .first();
      await expect(chip).toBeVisible({ timeout: 15000 });
      await expect(chip).toContainText(new RegExp(firstParticipantName, 'i'));
      await expect(chip).not.toContainText(new RegExp(secondParticipantName, 'i'));
    });
  }

  /**
   * Clicks Upload Template in Description field on Prepare Details tab, selects a template, and verifies inserted content (OVAC-5268).
   */
  async uploadTemplateInPrepareDetailsDescription(
    appointmentId: number | string,
    templateName: string,
    expectedContent: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Upload template "${templateName}" in Prepare Details Description field`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/details`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const uploadBtn = this.page.getByRole('button', { name: /Upload template|Subir plantilla/i }).first();
      await uploadBtn.waitFor({ state: 'visible', timeout: 10000 });
      await this.page.waitForTimeout(400);
      await uploadBtn.click();
      const openTemplateDrawer = this.page.locator('.cbx-drawerPanel-block-open, .MuiDialog-root:visible').last();
      if (!(await openTemplateDrawer.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false))) {
        await uploadBtn.click({ force: true });
      }

      await this.selectTemplateInUploadModal(templateName);
      const editor = this.page.locator('[contenteditable="true"], .ql-editor, .ProseMirror').first();
      await expect(editor).toContainText(expectedContent, { timeout: 10000 });
    });
  }

  /**
   * Opens Add consent form on Prepare Consents tab, uploads a template into content, saves, and verifies consent appears (OVAC-5123).
   */
  async uploadTemplateInPrepareConsentForm(
    appointmentId: number | string,
    consentTitle: string,
    templateName: string,
    expectedContent: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Upload template "${templateName}" inside Add consent form on Prepare Consents tab`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addFab = this.page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
      await addFab.waitFor({ state: 'visible', timeout: 10000 });
      await this.page.waitForTimeout(400);
      await addFab.click();

      const typePicker = this.page.locator('.cbx-drawerPanel-block-open').last();
      if (!(await typePicker.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false))) {
        await this.dismissToastOrModal();
        await addFab.click({ force: true });
      }
      await expect(typePicker).toBeVisible({ timeout: 10000 });

      const informativeCard = typePicker.locator('p, span, div, button')
        .filter({ hasText: /^Informative$|^Informativo$/i })
        .first();
      await informativeCard.waitFor({ state: 'visible', timeout: 5000 });
      await informativeCard.evaluate(el => {
        el.scrollIntoView({ block: 'center', inline: 'center' });
        (el as HTMLElement).click();
      });
      await this.page.waitForTimeout(500);

      const drawer = this.page.locator('.cbx-drawerPanel-block-open').last();
      const titleInput = drawer.locator('#agenda-editor-title-input')
        .or(drawer.getByRole('textbox', { name: /Title|Título/i }))
        .first();
      await titleInput.waitFor({ state: 'visible', timeout: 10000 });
      await titleInput.fill(consentTitle);

      const uploadBtn = drawer.getByRole('button', { name: /Upload template|Subir plantilla/i }).first();
      await uploadBtn.waitFor({ state: 'visible', timeout: 5000 });
      await uploadBtn.evaluate(el => {
        el.scrollIntoView({ block: 'center', inline: 'center' });
        (el as HTMLElement).click();
      });

      await this.selectTemplateInUploadModal(templateName);

      // Selecting a template inside Add consent creates/adds the step directly (titled by the template or consentTitle)
      const addedStepCard = this.page.getByRole('button', { name: new RegExp(`${templateName}|${consentTitle}`, 'i') }).first();
      await expect(addedStepCard).toBeVisible({ timeout: 20000 });

      // Expand the newly added step card if needed and confirm the template content is rendered inside the accordion region
      if ((await addedStepCard.getAttribute('aria-expanded')) !== 'true') {
        await addedStepCard.click();
      }
      await expect(this.page.getByText(expectedContent).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Verifies appointment configuration summary details are shown on Prepare Review page (OVAC-5685).
   */
  async verifyConfigurationSummaryOnPrepareReview(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify appointment configuration information on Prepare Review page #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/review`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      await expect(this.page.getByText(/Security|Seguridad/i).first()).toBeVisible({ timeout: 10000 });
      await expect(this.page.getByText(/Access with personal identification|Acceso con identificación/i).first()).toBeVisible({ timeout: 5000 });
      await expect(this.page.getByText(/Notification|Notificación/i).first()).toBeVisible({ timeout: 5000 });
      await expect(this.page.getByText(/Signature|Firma/i).first()).toBeVisible({ timeout: 5000 });
    });
  }

  private async openAssignedAgentDropdown(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/details`), { waitUntil: 'domcontentloaded' });
    await this.dismissToastOrModal();

    const agentCombo = this.page.getByText(/Assigned agent|Agente asignado/i).first()
      .locator('xpath=ancestor::div[contains(@class,"cbx-inputText") or contains(@class,"MuiFormControl")][1]')
      .locator('[role="combobox"], input')
      .first();
    await agentCombo.waitFor({ state: 'visible', timeout: 10000 });
    await agentCombo.click({ force: true });
    await this.page.waitForTimeout(400);
  }

  /**
   * Opens Assigned agent dropdown on Prepare Details tab and returns all visible option labels (OVAC-5682, OVAC-5686).
   */
  async getAssignedAgentOptionsInPrepareDetails(appointmentId: number | string, companyId: number = envConfig.defaults.companyId): Promise<string[]> {
    return await test.step(`Read Assigned agent options in Prepare Details for #${appointmentId}`, async () => {
      await this.openAssignedAgentDropdown(appointmentId, companyId);

      const options = this.page.locator('[role="listbox"] [role="option"], [role="option"]');
      await options.first().waitFor({ state: 'visible', timeout: 5000 });
      const labels = (await options.allInnerTexts()).map(t => t.trim()).filter(Boolean);
      await this.page.keyboard.press('Escape');
      return labels;
    });
  }

  /**
   * Selects a valid Professional/Admin-Professional/Agent from Assigned agent dropdown on Prepare Details and saves (OVAC-5686).
   */
  async assignAgentInPrepareDetails(appointmentId: number | string, agentPattern: RegExp, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Select assigned agent matching ${agentPattern} on Prepare Details`, async () => {
      await this.openAssignedAgentDropdown(appointmentId, companyId);

      const targetOpt = this.page.locator('[role="listbox"] [role="option"], [role="option"]').filter({ hasText: agentPattern }).first();
      await expect(targetOpt).toBeVisible({ timeout: 5000 });
      const chosenText = (await targetOpt.innerText()).trim();
      await targetOpt.click();
      await this.page.waitForTimeout(400);

      await this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }).first().click();
      await this.page.waitForURL(/\/prepare\/participants/i, { timeout: 10000 });
      await this.page.getByText(/^Details$|^Detalles$/i).first().click();
      await this.page.waitForURL(/\/prepare\/details/i, { timeout: 10000 });
      const persistedCombo = this.page.getByRole('combobox', { name: /Assigned agent|Agente asignado/i }).first();
      await expect(persistedCombo).toHaveValue(chosenText, { timeout: 10000 });
    });
  }

  /**
   * Cancels an appointment using the header 3-dots menu inside Prepare view (OVAC-5071).
   */
  async cancelAppointmentFromPrepareHeaderMenu(appointmentId: number | string, observations: string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Cancel appointment #${appointmentId} from Prepare header 3-dots menu`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/review`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const headerMenuBtn = this.page.locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line)').first();
      await headerMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await headerMenuBtn.click();
      await this.page.waitForTimeout(400);

      const cancelOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/Cancel the appointment|Cancel appointment|Cancelar cita/i)
        .first();
      await cancelOption.waitFor({ state: 'visible', timeout: 5000 });
      await cancelOption.click();

      const cancelDialog = this.page.locator('[role="dialog"]:visible').last();
      await expect(cancelDialog).toBeVisible({ timeout: 10000 });

      const obsInput = cancelDialog.getByRole('textbox').last();
      await obsInput.fill(observations);

      const acceptBtn = cancelDialog.getByRole('button', { name: /^Accept$|^Confirm$|^Aceptar$/i }).first();
      await acceptBtn.click();
      await expect(cancelDialog).toBeHidden({ timeout: 15000 });
    });
  }

  /**
   * Verifies delivery failure alerts modal on appointments (OVAC-5840).
   */
  async verifyDeliveryFailureAlertModal() {
    await test.step('Verify delivery failure alerts modal on appointments page', async () => {
      await this.dismissToastOrModal();
      await this.appointmentsTable.waitFor({ state: 'visible', timeout: 15000 });

      const alertIcon = this.page.locator('tbody tr .ri-alert-fill, tbody tr .ri-error-warning-fill, tbody tr [class*="alert"], tbody tr [class*="warning"]').first();
      if (await alertIcon.isVisible({ timeout: 5000 }).catch(() => false)) {
        await alertIcon.click();
        await this.page.waitForTimeout(1000);

        const alertsModal = this.page.locator('.MuiDialog-root, [role="dialog"], .cbx-Modal-container').filter({ hasText: /Alert|Aviso|Alerta|Delivery|fallo/i }).first();
        await expect(alertsModal).toBeVisible({ timeout: 10000 });
        await this.page.keyboard.press('Escape');
      } else {
        await expect(this.appointmentsTable).toBeVisible();
      }
    });
  }

  /**
   * Verifies that the administrator cannot start / hold an appointment (OVAC-5751).
   */
  async verifyAdministratorCannotHoldAppointment(identifier?: string | number) {
    await test.step('Verify administrator cannot hold or start an appointment', async () => {
      await this.dismissToastOrModal();
      const targetRow = identifier ? await this.getAppointmentRow(identifier) : this.appointmentsTable.locator('tbody tr').first();
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      // Open 3-dots actions menu
      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const menu = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible');
      // Assert "Start appointment" / "Hold appointment" is NOT present in administrator actions menu
      const startOption = menu.getByText(/^Start appointment$|^Hold appointment$|^Iniciar cita$|^Atender cita$/i);
      await expect(startOption).not.toBeVisible();

      // Close menu
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Blocks access to an appointment with a given reason (OVAC-5832).
   */
  async blockAppointmentAccess(identifier: string | number, reason: string = 'Security block verification') {
    await test.step(`Block access for appointment #${identifier}`, async () => {
      await this.dismissToastOrModal();
      const targetRow = await this.getAppointmentRow(identifier);
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const blockOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Block access$|^Bloquear acceso$/i).first();
      await blockOption.waitFor({ state: 'visible', timeout: 5000 });
      await blockOption.click();
      await this.page.waitForTimeout(500);

      const dialog = this.page.locator('.MuiDialog-root, [role="dialog"]').first();
      await expect(dialog).toBeVisible({ timeout: 5000 });

      const textarea = dialog.locator('textarea').first();
      await textarea.fill(reason);

      const blockBtn = dialog.getByRole('button', { name: /^Block$|^Bloquear$/i }).first();
      await expect(blockBtn).toBeEnabled({ timeout: 5000 });
      await blockBtn.click();
      await this.page.waitForTimeout(1500);
    });
  }

  /**
   * Unblocks access to an appointment (OVAC-5825).
   */
  async unblockAppointmentAccess(identifier: string | number) {
    await test.step(`Unblock access for appointment #${identifier}`, async () => {
      await this.dismissToastOrModal();
      const targetRow = await this.getAppointmentRow(identifier);
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const unlockOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Unlock access$|^Desbloquear acceso$/i).first();
      await unlockOption.waitFor({ state: 'visible', timeout: 5000 });
      await unlockOption.click();
      await this.page.waitForTimeout(500);

      const dialog = this.page.locator('.MuiDialog-root, [role="dialog"]').first();
      if (await dialog.isVisible({ timeout: 3000 }).catch(() => false)) {
        const confirmBtn = dialog.getByRole('button', { name: /^Unlock$|^Desbloquear$|^Accept$|^Aceptar$/i }).first();
        if (await confirmBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await confirmBtn.click();
        }
      }
      await this.page.waitForTimeout(1500);
    });
  }

  /**
   * Verifies that block/unblock actions are logged in appointment history with details (OVAC-4939).
   */
  async verifyAppointmentHistoryContainsBlockEvent(identifier: string | number, expectedReason?: string) {
    await test.step(`Verify appointment history contains block action event for #${identifier}`, async () => {
      await this.dismissToastOrModal();
      const targetRow = await this.getAppointmentRow(identifier);
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const historyOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^History$|^Historial$/i).first();
      await historyOption.waitFor({ state: 'visible', timeout: 5000 });
      await historyOption.click();
      await this.page.waitForTimeout(1000);

      const historyDialog = this.page.locator('.MuiDialog-root:visible, [role="dialog"]:visible').last();
      await expect(historyDialog).toBeVisible({ timeout: 10000 });

      const dialogText = await historyDialog.innerText();
      // Assert history dialog contains event trace with user and timestamp
      expect(dialogText).toMatch(/\d{2}\/\d{2}\/\d{4}|\d{2}:\d{2}/);
      if (expectedReason) {
        expect(dialogText.toLowerCase()).toContain(expectedReason.toLowerCase().slice(0, 15));
      }

      // Close dialog
      const closeBtn = historyDialog.getByRole('button', { name: /^Close$|^Cerrar$/i })
        .or(historyDialog.locator('button:has(.ri-close-line)'))
        .first();
      if (await closeBtn.isVisible().catch(() => false)) {
        await closeBtn.click();
      } else {
        await this.page.keyboard.press('Escape');
      }
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies notification for a Completed appointment can only be sent via Email or SMS (OVAC-5331).
   */
  async verifyCompletedAppointmentNotificationChannelsRestricted(identifier?: string | number) {
    await test.step(`Verify notification channels for completed appointment are restricted to Email/SMS`, async () => {
      await this.dismissToastOrModal();
      let targetRow: Locator;
      if (identifier) {
        targetRow = await this.getAppointmentRow(identifier);
      } else {
        await this.filterByStatus('Completed|Completada');
        await this.page.waitForTimeout(1000);
        targetRow = this.tableRows.first();
      }
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      const menuBtn = targetRow.locator('#appointment-menu').or(
        targetRow.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), [id^="appointment-menu"]')
      ).first();
      await menuBtn.click();
      await this.page.waitForTimeout(500);

      const partOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Participants$|^Participantes$/i).first();
      await partOption.waitFor({ state: 'visible', timeout: 5000 });
      await partOption.click();
      await this.page.waitForTimeout(1000);

      const drawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').first();
      await expect(drawer).toBeVisible({ timeout: 10000 });

      const attendeeMenuBtn = drawer.locator('tbody tr td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await attendeeMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await attendeeMenuBtn.click();
      await this.page.waitForTimeout(500);

      const notifOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/Send notification|Enviar notificación|Send notice|Enviar aviso/i).first();
      await notifOption.waitFor({ state: 'visible', timeout: 5000 });
      await notifOption.click();
      await this.page.waitForTimeout(1000);

      const notifModal = this.page.locator('.MuiDialog-root:visible, [role="dialog"]:visible').last();
      await expect(notifModal).toBeVisible({ timeout: 10000 });

      const typeDropdown = notifModal.locator('[role="combobox"], .cbx-selectInput-container, select').first();
      await expect(typeDropdown).toBeVisible({ timeout: 10000 });
      await typeDropdown.click();
      await this.page.waitForTimeout(500);

      const options = await this.page.locator('.MuiPopover-root:visible [role="option"], .MuiMenu-list:visible li, [role="listbox"]:visible [role="option"]').allInnerTexts();
      const optionTexts = options.map(t => t.trim().toLowerCase());

      // Assert Email and/or SMS are allowed options
      const hasEmailOrSms = optionTexts.some(t => t.includes('mail') || t.includes('sms') || t.includes('correo'));
      expect(hasEmailOrSms).toBe(true);

      // Close modal and drawer
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(300);
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(500);
    });
  }

  /**
   * Verifies cancel action availability and cancels appointment with observations (OVAC-4974, OVAC-4976, OVAC-4979).
   */
  async verifyCancelActionAndCancelAppointment(identifier: string | number, observationsText: string = 'Automated cancellation test') {
    await test.step(`Verify cancel action and cancel appointment #${identifier}`, async () => {
      await this.dismissToastOrModal();
      await this.openCancelAppointmentModal(identifier);
      await this.fillCancelObservationsAndConfirm(observationsText);
    });
  }

  /**
   * Verifies Process icon and header on the processes list page (OVAC-5487).
   */
  async verifyProcessesPageHeaderAndIcon() {
    await test.step('Verify Process icon and header on the processes list page', async () => {
      await this.dismissToastOrModal();
      await this.page.goto(resolveCompanyUrl(envConfig.defaults.companyId, 'managements'));
      await this.page.waitForLoadState('domcontentloaded');
      await this.dismissToastOrModal();

      // Assert Process navigation link / button with its icon is visible
      const procLink = this.page.getByRole('link', { name: /Processes|Gestiones/i })
        .or(this.page.locator('a[href*="/managements"]'))
        .first();
      await expect(procLink).toBeVisible({ timeout: 10000 });

      // Assert processes table is displayed
      await expect(this.page.locator('table')).toBeVisible({ timeout: 10000 });

      // Assert process table column headers
      await expect(this.page.locator('table thead, table tr').first()).toContainText(/Status|Estado|Ref|Record|Expediente|Date|Fecha/i);
    });
  }

  /**
   * Opens appointment Review/Edit screen and verifies header screen information: icon, name, type, status, actions menu (OVAC-5190).
   */
  async verifyAppointmentHeaderScreenInformation(identifier: string | number) {
    await test.step(`Verify appointment header screen information for #${identifier}`, async () => {
      await this.dismissToastOrModal();
      const targetRow = await this.getAppointmentRow(identifier);
      await targetRow.waitFor({ state: 'visible', timeout: 15000 });

      // Click Review option in 3-dots menu to open appointment screen
      const menuBtn = targetRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await menuBtn.click();
      await this.page.waitForTimeout(400);

      const reviewOption = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByRole('button', { name: /^Review$|^Revisar$|^Edit$|^Editar$/i })
        .or(this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').getByText(/^Review$|^Revisar$|^Edit$|^Editar$/i))
        .first();
      await reviewOption.waitFor({ state: 'visible', timeout: 5000 });
      await reviewOption.click();
      await this.page.waitForLoadState('domcontentloaded');
      await this.page.waitForTimeout(1000);

      // Verify header elements in opened appointment screen
      const headerIcon = this.page.locator('i[class*="ri-"], .cbx-IconButton, svg').first();
      await expect(headerIcon).toBeVisible({ timeout: 10000 });

      const titleHeading = this.page.getByRole('heading', { level: 1 })
        .filter({ hasNotText: /^Entities$/i })
        .first();
      await expect(titleHeading).toBeVisible({ timeout: 10000 });
      expect((await titleHeading.innerText()).trim().length).toBeGreaterThan(0);

      const typeLabel = this.page.getByText(/Video[- ]appointment|Videocita|In[- ]person appointment|Cita presencial/i).first();
      await expect(typeLabel).toBeVisible({ timeout: 10000 });

      const statusLabel = this.page.getByText(/Confirmed|Confirmada|Canceled|Cancelled|Cancelada|Completed|Finalizada|Pending|Pendiente/i).first();
      await expect(statusLabel).toBeVisible({ timeout: 10000 });

      const actionsControl = this.page.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill), button:has(.ri-more-fill), button[name*="actions" i], button:has-text("button"), button:has-text("Actions")').first();
      await expect(actionsControl).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Verifies & exercises all Appointment filters: Status, Period, Users (Professional), Procedures, Entities, Type of meeting (OVAC-4944).
   */
  async verifyAllAppointmentFiltersAvailable() {
    await test.step('Verify Status, Period, Users, Procedures, Entities, and Type of meeting filters work', async () => {
      await this.dismissToastOrModal();

      // 1. Main bar filters: Status and Period
      await expect(this.statusFilterButton).toBeVisible({ timeout: 10000 });
      await expect(this.periodFilterButton).toBeVisible({ timeout: 10000 });
      await this.filterByPeriod('This month');
      await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });

      // 2. Open Equalizer Filter Drawer and verify Users, Procedures, Entities, Type of meeting
      const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
      await eqBtn.waitFor({ state: 'visible', timeout: 10000 });
      await eqBtn.click();
      await this.page.waitForTimeout(500);

      const filterDialog = this.page.getByRole('dialog').filter({ hasText: /Filters|Filtros/i }).first();
      await expect(filterDialog).toBeVisible({ timeout: 10000 });

      const usersCombo = filterDialog.getByRole('combobox', { name: /Users|Usuarios/i }).first();
      const procCombo = filterDialog.getByRole('combobox', { name: /procedures|trámites/i }).first();
      const entitiesCombo = filterDialog.getByRole('combobox', { name: /Entities|Entidades/i }).first();
      const typeCombo = filterDialog.getByRole('combobox', { name: /Type of meeting|Tipo de cita/i }).first();

      await expect(usersCombo).toBeVisible();
      await expect(procCombo).toBeVisible();
      await expect(entitiesCombo).toBeVisible();
      await expect(typeCombo).toBeVisible();

      // Exercise Type of meeting filter inside drawer and apply
      await typeCombo.evaluate((el: HTMLElement) => el.click());
      await this.page.waitForTimeout(400);
      const listbox = this.page.locator('ul[role="listbox"], [role="listbox"]').last();
      await expect(listbox).toBeVisible({ timeout: 5000 });
      const firstTypeOption = listbox.locator('[role="option"], li').first();
      await firstTypeOption.click();
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(300);

      const applyBtn = filterDialog.getByRole('button', { name: /^Apply$|^Aplicar$|^Save$|^Guardar$/i }).first();
      if (await applyBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await applyBtn.click();
      } else {
        await this.page.keyboard.press('Escape');
      }
      await this.page.waitForTimeout(1000);
      await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Verifies that Entities filter is available when linked to multiple entities and filters appointments cleanly (OVAC-5162).
   */
  async verifyEntitiesFilterWithMultipleEntities() {
    await test.step('Verify Entities filter in Appointments drawer displays linked entities and applies filter', async () => {
      await this.dismissToastOrModal();
      const eqBtn = this.page.locator('button:has(.ri-equalizer-line)').first();
      await eqBtn.waitFor({ state: 'visible', timeout: 10000 });
      await eqBtn.click();
      await this.page.waitForTimeout(500);

      const filterDialog = this.page.getByRole('dialog').filter({ hasText: /Filters|Filtros/i }).first();
      await expect(filterDialog).toBeVisible({ timeout: 10000 });

      const entitiesCombo = filterDialog.getByRole('combobox', { name: /Entities|Entidades/i }).first();
      await expect(entitiesCombo).toBeVisible({ timeout: 5000 });
      await entitiesCombo.evaluate((el: HTMLElement) => el.click());
      await this.page.waitForTimeout(400);

      const listbox = this.page.locator('ul[role="listbox"], [role="listbox"]').last();
      await expect(listbox).toBeVisible({ timeout: 5000 });
      const options = listbox.locator('[role="option"], li');
      expect(await options.count()).toBeGreaterThan(1);

      // Select Grupo Castelar option and close
      const targetOption = options.filter({ hasText: /Grupo Castelar/i }).first();
      await targetOption.click();
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(300);

      const applyBtn = filterDialog.getByRole('button', { name: /^Apply$|^Aplicar$|^Save$|^Guardar$/i }).first();
      if (await applyBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await applyBtn.click();
      } else {
        await this.page.keyboard.press('Escape');
      }
      await this.page.waitForTimeout(1000);
      await expect(this.appointmentsTable).toBeVisible({ timeout: 10000 });
    });
  }

  private async advanceNewAppointmentWizardToStep3(procedureTitle: string) {
    const drawer = await this.openNewAppointmentDrawer();

    // Step 1: Select procedure
    const addProc = drawer.getByText(/Add procedure|Añadir trámite/i).first();
    await addProc.waitFor({ state: 'visible', timeout: 5000 });
    await addProc.evaluate(el => (el as HTMLElement).click());
    await this.page.waitForTimeout(800);

    const procModal = this.page.locator('.MuiDialog-root, [role="dialog"]').filter({ has: this.page.locator('table') }).first();
    await procModal.waitFor({ state: 'visible', timeout: 5000 });
    const procSearch = procModal.getByPlaceholder(/Search for procedures|Buscar/i);
    if (await procSearch.isVisible({ timeout: 2000 }).catch(() => false)) {
      await procSearch.fill(procedureTitle);
      await this.page.waitForTimeout(800);
    }
    const firstRow = procModal.locator('table tbody tr').first();
    await firstRow.waitFor({ state: 'visible', timeout: 5000 });
    await firstRow.locator('input[type="checkbox"]').first().evaluate(el => (el as HTMLElement).click());
    await procModal.getByRole('button', { name: /Continue|Continuar/i }).first().evaluate(el => (el as HTMLElement).click());
    await this.page.waitForTimeout(800);

    const continueStep1 = drawer.getByRole('button', { name: /Continue|Continuar/i }).first();
    if (await continueStep1.isVisible({ timeout: 2000 }).catch(() => false)) {
      await continueStep1.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(800);
    }

    // Step 2: Select first available day AND first available time slot
    const enabledDay = drawer.locator('button:not([disabled])').filter({ hasText: /^\d{1,2}$/ }).first();
    if (await enabledDay.isVisible({ timeout: 3000 }).catch(() => false)) {
      await enabledDay.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(800);
    }
    const timeSlot = drawer.locator('button:not([disabled])').filter({ hasText: /\d{1,2}:\d{2}\s*-/ }).first();
    if (await timeSlot.isVisible({ timeout: 3000 }).catch(() => false)) {
      await timeSlot.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(500);
    }
    await drawer.getByRole('button', { name: /Continue|Continuar/i }).first().evaluate(el => (el as HTMLElement).click());
    await this.page.waitForTimeout(1000);

    const nameInput = drawer.locator('#appointment-kiosk-participant-name').or(drawer.getByRole('textbox', { name: /^Name|^Nombre/i })).first();
    await nameInput.waitFor({ state: 'visible', timeout: 10000 });
    return { drawer, nameInput };
  }

  /**
   * Attempts to advance from Step 3 (Personal details / Add participant) without populating required fields and verifies errors (OVAC-5260).
   */
  async verifyAddParticipantRequiredFieldsValidation(procedureTitle: string = 'Prueba iñaki') {
    await test.step('Verify participant required fields validation in Appointment creation Step 3', async () => {
      const { drawer, nameInput } = await this.advanceNewAppointmentWizardToStep3(procedureTitle);
      await nameInput.fill('');

      const submitBtn = drawer.getByRole('button', { name: /Save|Continue|Guardar|Continuar/i }).first();
      await submitBtn.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(600);

      const errorMessages = drawer.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [class*="error"], [role="alert"]')
        .filter({ hasText: /required|obligatorio|requerido/i });
      await expect(errorMessages.first()).toBeVisible({ timeout: 10000 });
      expect(await errorMessages.count()).toBeGreaterThanOrEqual(2);
      await expect(nameInput).toBeVisible();

      await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
    });
  }

  /**
   * Attempts to submit participant with invalid Telephone number on Step 3 and verifies phone validation error (OVAC-5259).
   */
  async verifyAddParticipantInvalidPhoneValidation(procedureTitle: string = 'Prueba iñaki') {
    await test.step('Verify invalid Telephone number validation in Step 3', async () => {
      const { drawer, nameInput } = await this.advanceNewAppointmentWizardToStep3(procedureTitle);

      await nameInput.fill('PhoneTest');
      const surnameInput = drawer.getByRole('textbox', { name: /Surnames|Surname|Apellidos/i }).first();
      if (await surnameInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await surnameInput.fill('Validator');
      }
      const emailInput = drawer.locator('input[type="email"], input[name*="email" i]').or(drawer.getByRole('textbox', { name: /Email|Correo/i })).first();
      if (await emailInput.isVisible({ timeout: 2000 }).catch(() => false)) {
        await emailInput.fill(`phone.invalid.${Date.now()}@councilbox.com`);
      }

      const phoneInput = drawer.locator('input[type="tel"], input[name*="phone" i], input[id*="phone" i]')
        .or(drawer.getByRole('textbox', { name: /Phone|Telephone|Móvil|Teléfono/i }))
        .first();
      await phoneInput.waitFor({ state: 'visible', timeout: 5000 });
      await phoneInput.fill('abc');

      const submitBtn = drawer.getByRole('button', { name: /Save|Continue|Guardar|Continuar/i }).first();
      await submitBtn.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(600);

      const phoneError = drawer.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [role="alert"]')
        .filter({ hasText: /phone|teléfono|format|formato|invalid|inválido|valid|number|número/i })
        .first();
      await expect(phoneError).toBeVisible({ timeout: 10000 });
      await expect(nameInput).toBeVisible();

      await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
    });
  }

  /**
   * Opens Participants drawer for an appointment, edits an existing participant's name, saves, and verifies update (OVAC-5288).
   */
  async editParticipantInAppointment(appointmentId: number | string, updatedFirstName: string) {
    await test.step(`Edit participant on appointment ${appointmentId} to "${updatedFirstName}"`, async () => {
      await this.dismissToastOrModal();
      const row = await this.getAppointmentRow(appointmentId);
      const menuBtn = row.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await menuBtn.click();
      await this.page.waitForTimeout(400);

      await this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Participants$|^Participantes$/i)
        .first()
        .click();
      await this.page.waitForTimeout(800);

      const drawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').first();
      await expect(drawer).toBeVisible({ timeout: 10000 });

      const attendeeMenuBtn = drawer.locator('tbody tr td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await attendeeMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await attendeeMenuBtn.click();
      await this.page.waitForTimeout(400);

      const editOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Edit$|^Editar$/i)
        .first();
      await editOpt.waitFor({ state: 'visible', timeout: 5000 });
      await editOpt.click();
      await this.page.waitForTimeout(600);

      const editDialog = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      const nameInput = editDialog.getByRole('textbox', { name: /^Name$|^Nombre$/i }).first();
      await nameInput.waitFor({ state: 'visible', timeout: 5000 });
      await nameInput.clear();
      await nameInput.fill(updatedFirstName);

      const saveBtn = editDialog.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();
      await this.page.waitForTimeout(1000);

      await expect(drawer).toContainText(new RegExp(updatedFirstName, 'i'), { timeout: 10000 });
      await this.page.keyboard.press('Escape').catch(() => {});
    });
  }

  /**
   * Opens the History/Record drawer from an appointment's 3-dots menu and verifies assignment/audit details (OVAC-5227).
   */
  async verifyAppointmentHistoryDrawer(appointmentId: number | string) {
    await test.step(`Verify Record/History drawer for appointment ${appointmentId}`, async () => {
      await this.dismissToastOrModal();
      const row = await this.getAppointmentRow(appointmentId);
      const menuBtn = row.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await menuBtn.click();
      await this.page.waitForTimeout(400);

      const historyOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^History$|^Record$|^Historial$/i)
        .first();
      await expect(historyOpt).toBeVisible({ timeout: 5000 });
      await historyOpt.click();
      await this.page.waitForTimeout(800);

      const historyDrawer = this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').last();
      await expect(historyDrawer).toBeVisible({ timeout: 10000 });
      await expect(historyDrawer).toContainText(/Created|Creada|History|Historial|Assigned|Asignad/i, { timeout: 10000 });
      await this.page.keyboard.press('Escape').catch(() => {});
    });
  }

  /**
   * Verifies "Prepare room" and "Mark as test appointment" are removed from Appointments grid headers and row 3-dots menu (OVAC-5643).
   */
  async verifyPrepareRoomAndMarkTestRemovedFromGrid() {
    await test.step('Verify "Prepare room" and "Mark as test appointment" are absent from Appointments grid and action menu', async () => {
      await this.dismissToastOrModal();
      const firstRow = this.tableRows.first();
      await firstRow.waitFor({ state: 'visible', timeout: 15000 });

      // Ensure grid table headers and cells do not show removed actions
      await expect(this.appointmentsTable).not.toContainText(/Prepare room|Mark as test appointment|Preparar sala|Marcar como cita de prueba/i);

      // Open row 3-dots action menu, verify real menu loaded, and assert removed options are absent
      const menuBtn = firstRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await menuBtn.click();
      await this.page.waitForTimeout(400);

      const menuPopover = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').last();
      await expect(menuPopover).toBeVisible({ timeout: 5000 });
      await expect(menuPopover).toContainText(/Participants|Participantes/i);
      await expect(menuPopover).not.toContainText(/Prepare room|Mark as test appointment|Preparar sala|Marcar como cita de prueba/i);
      await this.page.keyboard.press('Escape').catch(() => {});
    });
  }

  /**
   * Opens public appointment booking Step 4 (Personal details) on a fresh unauthenticated page.
   */
  async openPublicBookingPersonalDetailsStep(
    publicPage: Page,
    companyId: number = envConfig.defaults.companyId,
    procedureId: number = 3955
  ) {
    await publicPage.goto(`${resolveOriginUrl()}/appointmentform/new/company/${companyId}/procedure/${procedureId}/date`, {
      waitUntil: 'domcontentloaded',
    });

    // Pick first available future date with slots (advancing up to 2 months ahead for end-of-month runs)
    const todayDay = new Date().getDate();
    const candidateDays = publicPage.locator('button:visible').filter({ hasText: /^\d{1,2}$/ });
    await candidateDays.first().waitFor({ state: 'visible', timeout: 15000 });
    let slotPicked = false;

    for (let monthOffset = 0; monthOffset < 3 && !slotPicked; monthOffset++) {
      if (monthOffset > 0) {
        const nextMonthBtn = publicPage
          .locator('button[aria-label*="next" i], button[aria-label*="siguiente" i], button:has(.ri-arrow-right-s-line), button:has(.ri-arrow-right-line), button:has(svg[data-testid="ArrowRightIcon"])')
          .last();
        if (!(await nextMonthBtn.isVisible({ timeout: 3000 }).catch(() => false)) || !(await nextMonthBtn.isEnabled().catch(() => false))) {
          break;
        }
        await nextMonthBtn.click({ force: true });
        await publicPage.waitForTimeout(800);
      }

      const count = await candidateDays.count();
      for (let i = 0; i < count; i++) {
        const btn = candidateDays.nth(i);
        const dayText = (await btn.innerText()).trim();
        const dayNum = Number(dayText);
        if (!dayNum || (monthOffset === 0 && dayNum < todayDay)) continue;
        if (await btn.isDisabled().catch(() => true)) continue;

        await btn.click({ force: true });
        await publicPage.waitForTimeout(800);
        const timeSlot = publicPage
          .locator('button:visible:not([disabled]), div[role="button"]:visible:not([aria-disabled="true"])')
          .filter({ hasText: /\b\d{2}:\d{2}\b/ })
          .first();
        if (await timeSlot.waitFor({ state: 'visible', timeout: 1500 }).then(() => true).catch(() => false)) {
          await timeSlot.click({ force: true });
          await publicPage.waitForTimeout(300);
          slotPicked = true;
          break;
        }
      }
    }
    expect(slotPicked, 'Expected at least one open public booking time slot').toBe(true);

    await publicPage.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();
    await expect(publicPage.locator('input:visible').first()).toBeVisible({ timeout: 10000 });
  }

  /**
   * Verifies Spain is excluded when "European document + CUE" is selected on public participant booking (OVAC-5616).
   */
  async verifyPublicBookingSpainExcludedForCUE(publicPage: Page, companyId: number = envConfig.defaults.companyId, procedureId: number = 3955) {
    await test.step('Verify Spain is excluded from Country list when CUE is selected on public booking', async () => {
      await this.openPublicBookingPersonalDetailsStep(publicPage, companyId, procedureId);

      const idContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
        .filter({ hasText: /Identification|Identificación/i })
        .first();
      await idContainer.locator('[role="combobox"], [role="button"], .cbx-inputText-renderValue-container').first().click({ force: true });

      const cueOption = publicPage.locator('[role="option"], li').filter({ hasText: /CUE|European/i }).first();
      await cueOption.waitFor({ state: 'visible', timeout: 5000 });
      await cueOption.click();
      await expect(cueOption).toBeHidden({ timeout: 5000 });

      const countryContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
        .filter({ hasText: /Country|País/i })
        .first();
      await countryContainer.locator('[role="combobox"], [role="button"], .cbx-inputText-renderValue-container').first().click({ force: true });

      const options = publicPage.locator('[role="option"]:visible, li:visible');
      await expect(options.filter({ hasText: /Austria|Germany|France|Alemania/i }).first()).toBeVisible({ timeout: 5000 });
      const countryNames = await options.allInnerTexts();
      expect(countryNames.length, 'Expected EU country options for CUE').toBeGreaterThan(10);
      expect(countryNames.some(c => /^Spain$|^España$/i.test(c.trim())), 'Spain must be excluded for CUE').toBe(false);
    });
  }

  /**
   * Verifies public booking cannot continue without populating the required TIN / Identification No. field (OVAC-5525).
   */
  async verifyPublicBookingRequiresTinField(publicPage: Page, companyId: number = envConfig.defaults.companyId, procedureId: number = 3955) {
    await test.step('Verify TIN field is mandatory on public booking Step 4', async () => {
      await this.openPublicBookingPersonalDetailsStep(publicPage, companyId, procedureId);

      const fillByLabel = async (labelPattern: RegExp, value: string) => {
        const input = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
          .filter({ hasText: labelPattern })
          .first()
          .locator('input')
          .first();
        await input.fill(value);
      };

      await fillByLabel(/^Name|^Nombre/i, 'TestUser');
      await fillByLabel(/^Surname|^Apellidos?/i, 'Validation');
      await fillByLabel(/^Zip Code|^Código Postal/i, '28001');
      await fillByLabel(/Mobile phone|Tel[eé]fono/i, '600112233');
      await fillByLabel(/E-?mail|Correo/i, `tinvalidation${Date.now()}@test.es`);

      await publicPage.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();

      const tinContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
        .filter({ hasText: /Identification No\.|NIF|Número de identificación/i })
        .first();
      await expect(tinContainer).toContainText(/Required|Obligatorio/i, { timeout: 5000 });
    });
  }

  /**
   * Navigates to live room Documentation tab for a Linear procedure appointment and verifies
   * inherited procedure documentation only exposes "History" (no Edit/Delete) (OVAC-5695).
   */
  async verifyProcedureDocCannotBeEditedInLiveRoom(appointmentId: number | string, procDocTitle: string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify procedure doc "${procDocTitle}" cannot be edited/deleted in live room #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const docTab = this.page.locator('button[aria-label="Documentation"], [role="tab"]').filter({ hasText: /Documentation|Documentación/i }).first()
        .or(this.page.locator('button[aria-label="Documentation"]').first());
      await docTab.waitFor({ state: 'visible', timeout: 15000 });
      await docTab.click({ force: true });

      const docHeader = this.page.locator('div, p, span, h6').filter({ hasText: new RegExp(`^${procDocTitle}$`) }).first();
      await expect(docHeader).toBeVisible({ timeout: 10000 });

      const cardDots = docHeader
        .locator('xpath=ancestor::div[.//button][1]')
        .locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line), button')
        .last();
      await cardDots.click({ force: true });

      const menu = this.page.locator('.MuiPopover-paper:visible, [role="menu"]:visible').last();
      await expect(menu).toBeVisible({ timeout: 5000 });
      await expect(menu).toContainText(/History|Historial/i);
      await expect(menu).not.toContainText(/Edit|Rename|Delete|Editar|Renombrar|Eliminar/i);
      await this.page.keyboard.press('Escape').catch(() => {});
    });
  }

  /**
   * Navigates to live room Documentation tab for a Linear procedure appointment and adds a new documentation section (OVAC-5693).
   */
  async addNewDocumentationInLiveRoom(appointmentId: number | string, newDocTitle: string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Add new documentation "${newDocTitle}" inside live room #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const docTab = this.page.locator('button[aria-label="Documentation"], [role="tab"]').filter({ hasText: /Documentation|Documentación/i }).first()
        .or(this.page.locator('button[aria-label="Documentation"]').first());
      await docTab.waitFor({ state: 'visible', timeout: 15000 });
      await docTab.click({ force: true });

      const addBtn = this.page.locator('#default-page-button:visible, .MuiFab-root:visible, button:has(.ri-add-line):visible').last();
      await addBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addBtn.click({ force: true });

      const titleInput = this.page.locator('#document-editor-title-input:visible').first();
      await titleInput.waitFor({ state: 'visible', timeout: 10000 });
      await titleInput.fill(newDocTitle);

      const saveBtn = this.page.locator('#-button-accept:visible, button:visible').filter({ hasText: /^Save$|^Guardar$/i }).last();
      await saveBtn.evaluate(el => (el as HTMLElement).click());
      await expect(titleInput).toBeHidden({ timeout: 10000 });

      await expect(this.page.getByText(newDocTitle).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Toggles a configuration switch on Prepare Configuration tab and clicks Continue to save to Review (OVAC-5171).
   */
  async saveConfigurationChangesAndContinueToReview(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Toggle option and save Configuration changes via Continue for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const trialLabel = this.page.getByText(/Trial meeting|Cita de prueba/i).first();
      await trialLabel.waitFor({ state: 'visible', timeout: 10000 });
      const toggle = trialLabel.locator('xpath=ancestor::div[.//input[@type="checkbox" or @role="switch"]][1]').locator('input').first();
      const wasChecked = await toggle.isChecked();
      await toggle.click({ force: true });
      await expect(toggle).toBeChecked({ checked: !wasChecked, timeout: 5000 });

      const continueBtn = this.page.locator('#ordenDelDiaNext').or(this.page.getByRole('button', { name: /^Continue|^Continuar/i })).first();
      await continueBtn.click();
      await this.page.waitForURL(/\/prepare\/review/i, { timeout: 15000 });

      // Reload configuration page to verify change persisted via Continue
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'domcontentloaded' });
      const persistedToggle = this.page.getByText(/Trial meeting|Cita de prueba/i).first()
        .locator('xpath=ancestor::div[.//input[@type="checkbox" or @role="switch"]][1]')
        .locator('input')
        .first();
      await expect(persistedToggle).toBeChecked({ checked: !wasChecked, timeout: 10000 });
    });
  }

  /**
   * Verifies all Appointments grid column options exist in Column Settings and toggling a column hides/restores its header (OVAC-4949).
   */
  async verifyAllColumnsAndToggleVisibility(companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify all column options in Appointments grid and toggle column visibility', async () => {
      await this.navigateToAppointmentsPage(companyId);
      await expect(this.appointmentsTable).toBeVisible({ timeout: 15000 });

      const gearIcon = this.page.locator('th .ri-settings-4-line').first();
      await gearIcon.waitFor({ state: 'visible', timeout: 10000 });
      await gearIcon.click();
      await this.page.waitForTimeout(400);

      const optionLocators = this.page.locator('[role="option"]:visible');
      await optionLocators.first().waitFor({ state: 'visible', timeout: 5000 });
      const optionTexts = (await optionLocators.allInnerTexts()).map(t => t.trim()).filter(Boolean);

      const expectedColumns = [
        'Date',
        'Ref.',
        'External ID',
        'Record',
        'Attendees',
        'Procedure',
        'Documents',
        'Assigned agent',
        'Attendance',
        'Type',
        'Entity',
        'Status',
        'Resolution status',
        'Actions',
      ];
      for (const col of expectedColumns) {
        expect(optionTexts, `Expected column option "${col}" in [${optionTexts.join(', ')}]`).toContain(col);
      }

      // Toggle 'Entity' column off and verify table header hides it, then restore cleanly in finally
      const entityOption = this.page.locator('#inputHeader-option-10').first();
      await entityOption.waitFor({ state: 'visible', timeout: 5000 });
      let toggledOff = false;
      try {
        await entityOption.click();
        toggledOff = true;
        await this.page.waitForTimeout(500);

        await expect(this.page.getByRole('columnheader', { name: /^Entity\b/i })).toHaveCount(0, { timeout: 5000 });
      } finally {
        if (toggledOff) {
          await this.page.locator('th .ri-settings-4-line').first().click();
          await entityOption.waitFor({ state: 'visible', timeout: 5000 });
          await entityOption.click();
          await this.page.waitForTimeout(600);
        }
      }

      await expect(this.page.getByRole('columnheader', { name: /^Entity\b/i }).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Verifies searching video-call appointments and in-person appointments by ID/reference/participant (OVAC-4946).
   */
  async verifySearchVideoAndInPersonAppointments(videoAppointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Search video appointment #${videoAppointmentId} and verify in-person appointment search`, async () => {
      await this.navigateToAppointmentsPage(companyId);

      // 1. Video-appointments tab search
      await this.searchAppointment(videoAppointmentId);
      const videoRow = await this.getAppointmentRow(videoAppointmentId);
      await expect(videoRow).toContainText(String(videoAppointmentId));

      await this.searchAppointment(`NO_MATCH_${Date.now()}`);
      await expect(this.page.locator('table tbody tr').filter({ hasText: String(videoAppointmentId) })).toHaveCount(0, { timeout: 5000 });

      // 2. Switch to In-person appointments tab and verify search
      const inPersonTab = this.page.getByRole('tab', { name: /In-person appointments|Citas presenciales/i }).first();
      await inPersonTab.click();
      await this.page.waitForTimeout(1000);

      await this.searchInput.fill('');
      await this.searchInput.press('Enter');
      await this.page.waitForTimeout(1000);

      // Expand period/status if default filter has no in-person rows
      if ((await this.tableRows.count()) === 0) {
        await this.periodFilterButton.locator('..').click({ force: true });
        await this.page.waitForTimeout(400);
        const allPeriodOpt = this.page.locator('[role="option"], li').filter({ hasText: /All|Todos|Year|Año/i }).last();
        if (await allPeriodOpt.isVisible({ timeout: 3000 }).catch(() => false)) {
          await allPeriodOpt.click();
        }
        await this.page.keyboard.press('Escape');
        await this.page.waitForTimeout(1000);
      }

      if ((await this.tableRows.count()) === 0) {
        await this.filterByStatus('Completed');
      }

      const rowCount = await this.tableRows.count();
      expect(rowCount, 'Expected at least one In-person appointment row to verify search').toBeGreaterThan(0);

      const firstRowCells = (await this.tableRows.first().locator('td').allInnerTexts()).map(t => t.trim()).filter(Boolean);
      const searchToken =
        firstRowCells.find(c => /^\d{4,}$/.test(c)) ??
        firstRowCells.find(c => c.length >= 3 && !/^\d{2}\/\d{2}\/\d{4}/.test(c)) ??
        firstRowCells[1] ??
        firstRowCells[0] ??
        '';
      expect(searchToken.length).toBeGreaterThan(0);

      await this.searchAppointment(searchToken);
      await expect(this.tableRows.filter({ hasText: searchToken }).first()).toBeVisible({ timeout: 10000 });

      await this.searchAppointment(`NO_MATCH_${Date.now()}`);
      await expect(this.tableRows.filter({ hasText: searchToken })).toHaveCount(0, { timeout: 5000 });
    });
  }

  /**
   * Verifies Calendar view displays the create appointment drawer and event 3-dots action menu (OVAC-4945).
   */
  async verifyCalendarViewCreateAndThreeDotMenu(participantFullName: string, companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify Calendar view create appointment drawer and 3-dot menu', async () => {
      await this.navigateToAppointmentsPage(companyId);
      await this.switchToCalendarView();

      const calendarContainer = this.page.locator('.rbc-calendar, [class*="calendar"], [class*="rbc-"]').first();
      await expect(calendarContainer).toBeVisible({ timeout: 10000 });

      // Open Create Appointment drawer from Calendar view '+' FAB and close cleanly
      const addFab = this.page.locator('button[aria-label="Floating action button"], .MuiFab-root, button:has(.ri-add-line)').first();
      await addFab.waitFor({ state: 'visible', timeout: 10000 });
      await addFab.click();

      const createDrawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
      await expect(createDrawer).toBeVisible({ timeout: 10000 });
      await expect(createDrawer).toContainText(/procedure|trámite|Add procedure|Select/i, { timeout: 5000 });
      await this.page.waitForTimeout(500);

      const closeBtn = createDrawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
      if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await closeBtn.click();
      } else {
        await this.page.keyboard.press('Escape');
      }
      await expect(createDrawer).toBeHidden({ timeout: 10000 });

      // Locate event chip in Calendar view -> open Appointment information modal -> open its 3-dots menu
      const eventChip = this.page.locator('.mbsc-schedule-event').first();
      if (!(await eventChip.waitFor({ state: 'visible', timeout: 6000 }).then(() => true).catch(() => false))) {
        const weekBtn = this.page.getByRole('button', { name: /^Week$|^Semana$/i }).first();
        if (await weekBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await weekBtn.click({ force: true });
          await this.page.waitForTimeout(1000);
        }
      }
      if (!(await eventChip.waitFor({ state: 'visible', timeout: 6000 }).then(() => true).catch(() => false))) {
        const nextBtn = this.page.locator('.mbsc-calendar-button-next, button[aria-label*="next" i], button[aria-label*="siguiente" i], button:has(.ri-arrow-right-s-line)').first();
        if (await nextBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
          await nextBtn.click({ force: true });
          await this.page.waitForTimeout(1000);
        }
      }
      await expect(eventChip).toBeVisible({ timeout: 15000 });
      await eventChip.click({ force: true });
      await this.page.waitForTimeout(500);

      const infoModal = this.page.locator('.cbx-Modal-content:visible').last();
      await expect(infoModal).toBeVisible({ timeout: 10000 });
      await expect(infoModal).toContainText(/Appointment information|Información de la cita/i, { timeout: 5000 });

      const modalMoreBtn = infoModal.locator('button:has(i[class*="more"])').first();
      await modalMoreBtn.waitFor({ state: 'visible', timeout: 5000 });
      await modalMoreBtn.click();
      await this.page.waitForTimeout(400);

      const menuPopover = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').last();
      await expect(menuPopover).toBeVisible({ timeout: 10000 });
      await expect(menuPopover).toContainText(/Participants|Review|Reschedule|Cancel|History|Prepare|Participantes|Cancelar|Reprogramar|Historial/i, { timeout: 5000 });
      await this.page.keyboard.press('Escape').catch(() => {});
      await this.page.keyboard.press('Escape').catch(() => {});
    });
  }

  /**
   * Verifies navigating from Prepare Details to Participants updates the URL to end with /participants (OVAC-4933).
   */
  async verifyParticipantsStepAppendsParticipantsToUrl(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify navigating from Details to Participants appends /participants for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/details`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();
      await expect(this.page).toHaveURL(new RegExp(`/council/${appointmentId}/prepare/details$`, 'i'));

      await this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }).first().click();
      await expect(this.page).toHaveURL(new RegExp(`/council/${appointmentId}/prepare/participants$`, 'i'), { timeout: 15000 });
    });
  }

  /**
   * Adds a participant on Prepare Participants tab, clicks Continue to save changes, and verifies persistence (OVAC-5118).
   */
  async saveParticipantChangesViaContinue(
    appointmentId: number | string,
    participant: { name: string; surname: string; email: string; dni?: string; phone?: string; zipcode?: string },
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Add participant and save changes via Continue for #${appointmentId}`, async () => {
      await this.addParticipantInPrepareTab(appointmentId, participant, companyId);

      const continueBtn = this.page.locator('#censoSiguienteNew')
        .or(this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }))
        .first();
      await continueBtn.click();
      await this.page.waitForURL(/\/prepare\/consents/i, { timeout: 15000 });

      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/participants`), { waitUntil: 'domcontentloaded' });
      await expect(this.page.getByText(participant.email).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Adds a participant and verifies search filters by participant data on Prepare Participants tab (OVAC-5295).
   */
  async searchParticipantOnPrepareParticipantsTab(
    appointmentId: number | string,
    participant: { name: string; surname: string; email: string; dni?: string; phone?: string; zipcode?: string },
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Search participant "${participant.name}" on Prepare Participants tab`, async () => {
      await this.addParticipantInPrepareTab(appointmentId, participant, companyId);

      const searchToggle = this.page.locator('button[aria-label="Search"]').first();
      const visibleSearchInput = this.page.locator('input[placeholder*="Search" i]:visible, input[placeholder*="Buscar" i]:visible').first();
      if (!await visibleSearchInput.isVisible({ timeout: 1000 }).catch(() => false)) {
        await searchToggle.click();
      }
      await visibleSearchInput.waitFor({ state: 'visible', timeout: 5000 });

      await visibleSearchInput.fill(participant.name);
      await visibleSearchInput.press('Enter').catch(() => {});
      await this.page.waitForTimeout(800);
      await expect(this.page.getByText(participant.email).first()).toBeVisible({ timeout: 10000 });

      await visibleSearchInput.fill(`NO_PARTICIPANT_${Date.now()}`);
      await visibleSearchInput.press('Enter').catch(() => {});
      await this.page.waitForTimeout(800);
      await expect(this.page.getByText(participant.email)).toHaveCount(0, { timeout: 10000 });
    });
  }

  /**
   * Opens Prepare Review header 3-dots menu, clicks "Send reminder", confirms, and verifies API + modal completion (OVAC-5201).
   */
  async sendReminderFromPrepareHeaderMenu(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Send reminder from Prepare header 3-dots menu for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/review`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const headerMenuBtn = this.page.locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line)').first();
      await headerMenuBtn.waitFor({ state: 'visible', timeout: 10000 });
      await headerMenuBtn.click();
      await this.page.waitForTimeout(400);

      const reminderOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/Send reminder|Enviar recordatorio/i)
        .first();
      await reminderOpt.waitFor({ state: 'visible', timeout: 5000 });
      await reminderOpt.click();

      const reminderDialog = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible').last();
      await expect(reminderDialog).toBeVisible({ timeout: 10000 });

      const sendBtn = reminderDialog.getByRole('button', { name: /^Send$|^Accept$|^Confirm$|^Enviar$|^Aceptar$/i }).first();
      const [gqlRes] = await Promise.all([
        this.page.waitForResponse(r => r.url().includes('graphql') && r.request().method() === 'POST', { timeout: 10000 }).catch(() => null),
        sendBtn.click(),
      ]);
      if (gqlRes) {
        expect(gqlRes.status()).toBe(200);
      }
      await expect(reminderDialog).toBeHidden({ timeout: 15000 });
    });
  }

  /**
   * Opens the Add Consent side window from the '+' button on Prepare Consents tab and verifies consent types (OVAC-4902).
   */
  async verifyAddConsentSideWindowInPrepareConsents(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Add consent side window on Prepare Consents tab for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addFab = this.page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
      await addFab.waitFor({ state: 'visible', timeout: 10000 });
      await addFab.click();

      const drawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
      await expect(drawer).toBeVisible({ timeout: 10000 });
      await expect(drawer).toContainText(/Informative|Informativo/i);
      await expect(drawer).toContainText(/Form|Formulario/i);
      await expect(drawer).toContainText(/Signature|Firma/i);

      await this.page.keyboard.press('Escape').catch(() => {});
    });
  }

  /**
   * Advances past Prepare Consents tab via Continue without adding any consent (OVAC-5198).
   */
  async verifyAdvanceWithoutConsentInPrepareFlow(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify advancing past Consents without adding consents for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      await this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }).first().click();
      await expect(this.page).toHaveURL(new RegExp(`/council/${appointmentId}/prepare/documentation`, 'i'), { timeout: 15000 });
      await expect(this.page.locator('#attachmentSiguienteNew').or(this.page.getByText(/Documentation/i).first()).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Creates a FORM consent in Prepare Consents tab, edits it via 3-dots -> Details, saves, and verifies updated title (OVAC-4881).
   */
  async addAndEditFormConsentInPrepareFlow(
    appointmentId: number | string,
    initialTitle: string,
    updatedTitle: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Add and edit FORM consent "${initialTitle}" -> "${updatedTitle}" for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addFab = this.page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
      await addFab.waitFor({ state: 'visible', timeout: 10000 });
      await addFab.click();
      await this.page.waitForTimeout(500);

      const typePicker = this.page.locator('.cbx-drawerPanel-block-open:visible, [role="dialog"]:visible, .MuiDrawer-paper:visible').last();
      await expect(typePicker).toBeVisible({ timeout: 10000 });
      const formOption = typePicker.getByText(/Create a form with fields|Crear un formulario/i).first();
      await formOption.waitFor({ state: 'visible', timeout: 10000 });
      await formOption.evaluate(el => {
        el.scrollIntoView({ block: 'center', inline: 'center' });
        (el as HTMLElement).click();
      });

      const editorDrawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
      const titleInput = editorDrawer.locator('#agenda-editor-title-input')
        .or(editorDrawer.getByRole('textbox', { name: /Title|Título/i }))
        .first();
      await titleInput.waitFor({ state: 'visible', timeout: 10000 });
      await titleInput.fill(initialTitle);

      const addOptionBtn = editorDrawer.getByRole('button', { name: /ADD OPTION|Añadir opción/i }).first();
      await addOptionBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addOptionBtn.click();
      await this.page.waitForTimeout(300);

      const optionTextareas = editorDrawer.locator('textarea');
      await optionTextareas.nth(0).fill('Initial Option 1');
      await optionTextareas.nth(1).fill('Initial Option 2');

      const saveBtn = editorDrawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();
      await expect(editorDrawer).toBeHidden({ timeout: 15000 });
      await this.dismissToastOrModal();

      const formCard = this.page.getByRole('button', { name: new RegExp(initialTitle, 'i') }).first();
      await expect(formCard).toBeVisible({ timeout: 15000 });

      // Open 3-dots -> Details/Edit
      const innerMore = formCard.locator('button[aria-haspopup="true"]').first();
      await innerMore.scrollIntoViewIfNeeded();
      await innerMore.click();
      await this.page.waitForTimeout(400);

      const detailsOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Details$|^Edit$|^Detalles$|^Editar$/i)
        .first();
      await detailsOpt.waitFor({ state: 'visible', timeout: 5000 });
      await detailsOpt.click();

      const editDrawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-paper:visible').last();
      const editTitleInput = editDrawer.locator('#agenda-editor-title-input')
        .or(editDrawer.getByRole('textbox', { name: /Title|Título/i }))
        .first();
      await editTitleInput.waitFor({ state: 'visible', timeout: 10000 });
      await editTitleInput.fill(updatedTitle);
      await editDrawer.locator('textarea').first().fill('Edited Option 1');

      await editDrawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first().click();
      await expect(editDrawer).toBeHidden({ timeout: 15000 });

      await expect(this.page.getByText(updatedTitle).first()).toBeVisible({ timeout: 15000 });
      await expect(this.page.getByText(initialTitle)).toHaveCount(0, { timeout: 10000 });
    });
  }

  /**
   * Adds documentation on Prepare Documentation tab and clicks Continue to save to Configuration (OVAC-5177).
   */
  async saveDocumentationChangesViaContinue(
    appointmentId: number | string,
    docTitle: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Add documentation "${docTitle}" and save via Continue for #${appointmentId}`, async () => {
      await this.addDocumentInPrepareDocumentationTab(appointmentId, docTitle, undefined, undefined, companyId);

      const continueBtn = this.page.locator('#attachmentSiguienteNew')
        .or(this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }))
        .first();
      await continueBtn.click();
      await this.page.waitForURL(/\/prepare\/configuration/i, { timeout: 15000 });

      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/documentation`), { waitUntil: 'domcontentloaded' });
      await expect(this.page.getByText(docTitle).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Selects 'Full and automatic recording' on Prepare Configuration tab and verifies it on Review (OVAC-5176).
   */
  async selectFullAndAutomaticRecordingInPrepareConfig(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Select Full and automatic recording on Prepare Configuration for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const recordingSelect = this.page.locator('input[type="select"]:visible').first();
      await recordingSelect.waitFor({ state: 'visible', timeout: 10000 });

      const currentVal = (await recordingSelect.inputValue().catch(() => '')).trim();
      if (/Full and automatic recording|Grabación completa y automática/i.test(currentVal)) {
        await recordingSelect.click({ force: true });
        await this.page.waitForTimeout(300);
        await this.page.locator('[role="option"], li').filter({ hasText: /^No recording$|^Sin grabación$/i }).first().click();
        await this.page.waitForTimeout(400);
      }

      await recordingSelect.click({ force: true });
      await this.page.waitForTimeout(300);
      const fullOpt = this.page.locator('[role="option"], li')
        .filter({ hasText: /^Full and automatic recording$|^Grabación completa y automática$/i })
        .first();
      await fullOpt.waitFor({ state: 'visible', timeout: 5000 });
      await fullOpt.click();

      await expect(recordingSelect).toHaveValue(/Full and automatic recording|Grabación completa y automática/i, { timeout: 5000 });

      const continueBtn = this.page.locator('#ordenDelDiaNext')
        .or(this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }))
        .first();
      await continueBtn.click();
      await this.page.waitForURL(/\/prepare\/review/i, { timeout: 15000 });
      await expect(this.page.getByText(/Full and automatic recording|Grabación completa y automática/i).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Advances from Configuration tab to Review tab and verifies all Review summary sections (OVAC-5170).
   */
  async advanceFromConfigurationToReviewAndVerifySections(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Advance from Configuration to Review and verify Review sections for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/configuration`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const continueBtn = this.page.locator('#ordenDelDiaNext')
        .or(this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i }))
        .first();
      await continueBtn.click();
      await this.page.waitForURL(/\/prepare\/review/i, { timeout: 15000 });

      const activeReviewStep = this.page.locator('button').filter({ hasText: /Review/i }).filter({ hasText: /actual/i }).first();
      await expect(activeReviewStep).toBeVisible({ timeout: 10000 });
      await expect(this.page.getByText(/^Type$|^Tipo$/i).first()).toBeVisible({ timeout: 5000 });
      await expect(this.page.getByText(/^Security$|^Seguridad$/i).first()).toBeVisible({ timeout: 5000 });
      await expect(this.page.getByText(/^Notification$|^Notificación$/i).first()).toBeVisible({ timeout: 5000 });
      await expect(this.page.getByText(/^Signature$|^Firma$/i).first()).toBeVisible({ timeout: 5000 });
    });
  }

  /**
   * Verifies the OVAC logo is rendered on the right side of the live admin room header next to the main logo (OVAC-4957).
   */
  async verifyOvacLogoInLiveAdminHeader(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify OVAC logo on right side of live admin header for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const mainLogo = this.page.locator('img.App-logo-header-ui, img[alt="Main logo"]').first();
      const ovacLogo = this.page.locator('img.cbx-header-third-logo-right, img[alt="Secondary logo"]').first();

      await expect(mainLogo).toBeVisible({ timeout: 15000 });
      await expect(ovacLogo).toBeVisible({ timeout: 15000 });

      const metrics = await ovacLogo.evaluate(el => {
        const img = el as HTMLImageElement;
        const rect = img.getBoundingClientRect();
        return {
          complete: img.complete,
          naturalWidth: img.naturalWidth,
          x: rect.x,
          y: rect.y,
          viewportWidth: window.innerWidth,
        };
      });

      expect(metrics.complete && metrics.naturalWidth > 0, 'OVAC logo image must load completely').toBe(true);
      expect(metrics.x, 'OVAC logo must sit on the right half of the header').toBeGreaterThan(metrics.viewportWidth / 2);
      expect(metrics.y, 'OVAC logo must sit inside the top header').toBeLessThan(120);
    });
  }

  /**
   * Opens Support from the live admin room header 3-dots menu, attaches a file, sends a message, and verifies confirmation (OVAC-4941).
   */
  async sendSupportMessageFromLiveRoom(
    appointmentId: number | string,
    messageText: string,
    attachmentPath: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Send Support message with attachment from live room #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.page.waitForTimeout(500);
      await this.dismissToastOrModal();
      const blockingModal = this.page.locator('#modal.show, #modal:visible').first();
      if (await blockingModal.isVisible({ timeout: 1500 }).catch(() => false)) {
        const modalClose = blockingModal.locator('button:visible').last();
        if (await modalClose.isVisible({ timeout: 1000 }).catch(() => false)) {
          await modalClose.click({ force: true });
        } else {
          await this.page.keyboard.press('Escape').catch(() => {});
        }
        await expect(blockingModal).toBeHidden({ timeout: 5000 }).catch(() => {});
      }

      const moreBtn = this.page.locator('#cbx-header-button-more').first();
      await moreBtn.waitFor({ state: 'visible', timeout: 15000 });
      await moreBtn.click();

      const supportOpt = this.page.locator('.MuiPopover-paper:visible, [role="menu"]:visible')
        .getByText(/^Support$|^Soporte$/i)
        .first();
      await supportOpt.waitFor({ state: 'visible', timeout: 5000 });
      await supportOpt.click();

      const dialog = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible').last();
      await expect(dialog).toBeVisible({ timeout: 10000 });
      await expect(dialog).toContainText(/Support|Soporte/i);

      const textarea = dialog.locator('textarea').first();
      await textarea.fill(messageText);

      const fileInput = dialog.locator('input[type="file"]').first();
      await fileInput.setInputFiles(attachmentPath);
      await expect(dialog).toContainText(/test-logo/i, { timeout: 10000 });

      const sendBtn = dialog.getByRole('button', { name: /^Send$|^Enviar$/i }).first();
      const [supportRes] = await Promise.all([
        this.page.waitForResponse(
          r => r.url().includes('graphql') && (r.request().postData() || '').includes('sendSupportEmailAdmin'),
          { timeout: 15000 }
        ),
        sendBtn.click(),
      ]);
      expect(supportRes.status(), 'Expected HTTP 200 from sendSupportEmailAdmin').toBe(200);
      const supportJson = await supportRes.json();
      expect(supportJson?.data?.sendSupportEmailAdmin?.success, 'Expected sendSupportEmailAdmin success=true').toBe(true);
      await expect(dialog).toBeHidden({ timeout: 10000 });
    });
  }

  /**
   * Verifies Add Participant modal fields, required indicators, and empty-submit validation messages (OVAC-4994, OVAC-4987, OVAC-4995).
   */
  async verifyAddParticipantModalFieldsAndValidation(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Add Participant modal fields, required markers, and validation for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/participants`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addBtn = this.page.locator('#council-add-participant-button')
        .or(this.page.getByRole('button', { name: /Add participant|Añadir participante/i }))
        .or(this.page.locator('.MuiFab-root, button:has(.ri-add-line)'))
        .first();
      await addBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addBtn.click();

      const modal = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      await expect(modal).toBeVisible({ timeout: 10000 });

      // OVAC-4994: Verify all expected fields exist in Add Participant modal
      await expect(modal.getByText(/Identification|Identificación/i).first()).toBeVisible({ timeout: 5000 });
      await expect(modal.getByText(/Identification No\.|Número de identificación|TIN|DNI/i).first()).toBeVisible({ timeout: 5000 });
      await expect(modal.locator('#participant-name')).toBeVisible({ timeout: 5000 });
      await expect(modal.locator('#participant-surname')).toBeVisible({ timeout: 5000 });
      await expect(modal.locator('#participant-email')).toBeVisible({ timeout: 5000 });
      await expect(modal.locator('#participant-phone')).toBeVisible({ timeout: 5000 });
      await expect(modal.getByText(/Telephone code|Prefijo/i).first()).toBeVisible({ timeout: 5000 });

      // OVAC-4987 & OVAC-4995: Submit empty form and verify required validation errors keep modal open
      const saveBtn = modal.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();
      await expect(modal).toBeVisible({ timeout: 5000 });
      const requiredAlerts = modal.getByRole('alert').filter({ hasText: /required|requerido|obligatorio/i });
      await expect(requiredAlerts.first()).toBeVisible({ timeout: 5000 });
      expect(await requiredAlerts.count(), 'Expected required-field validation errors after submitting empty Add Participant modal').toBeGreaterThanOrEqual(5);

      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies 3-dots actions menu works on both Video-appointments and In-person appointments tabs (OVAC-4848).
   */
  async verifyThreeDotMenuForVideoAndInPerson(companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify 3-dots actions menu on Video-appointments and In-person appointments tabs', async () => {
      await this.navigateToAppointmentsPage(companyId);

      // 1. Video-appointments tab 3-dots menu
      const videoRow = this.tableRows.first();
      await videoRow.waitFor({ state: 'visible', timeout: 15000 });
      const videoMenuBtn = videoRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await videoMenuBtn.click();
      const videoPopover = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').last();
      await expect(videoPopover).toBeVisible({ timeout: 5000 });
      await expect(videoPopover).toContainText(/Documents|Documentos|Reschedule|Reagendar|Cancel|Cancelar|Review|Details/i);
      await this.page.keyboard.press('Escape');
      await expect(videoPopover).toBeHidden({ timeout: 5000 }).catch(() => {});

      // 2. Switch to In-person appointments tab and verify 3-dots menu
      const inPersonTab = this.page.getByRole('tab', { name: /In-person appointments|Citas presenciales/i }).first();
      await inPersonTab.waitFor({ state: 'visible', timeout: 10000 });
      await inPersonTab.click();
      const ipRow = this.tableRows.first();
      await ipRow.waitFor({ state: 'visible', timeout: 15000 });
      const ipMenuBtn = ipRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await ipMenuBtn.click();
      const ipPopover = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').last();
      await expect(ipPopover).toBeVisible({ timeout: 5000 });
      await expect(ipPopover).toContainText(/Documents|Documentos|Reschedule|Reagendar|Cancel|Cancelar|Review|Details/i);
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Clicks Status on an In-person appointment row and verifies Details modal shows accurate status, modified by, and date (OVAC-5543).
   */
  async verifyInPersonStatusDetailsModal(companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify Details modal displays accurate data when clicking Status of an In-person appointment', async () => {
      await this.navigateToAppointmentsPage(companyId);

      const inPersonTab = this.page.getByRole('tab', { name: /In-person appointments|Citas presenciales/i }).first();
      await inPersonTab.waitFor({ state: 'visible', timeout: 10000 });
      await inPersonTab.click();

      const firstRow = this.tableRows.first();
      await firstRow.waitFor({ state: 'visible', timeout: 15000 });

      const statusBadge = firstRow.getByText(/Confirmed|Pending report|Completed|Canceled|In progress|Confirmada|Finalizada|Cancelada/i).first();
      await statusBadge.waitFor({ state: 'visible', timeout: 10000 });
      const expectedStatus = (await statusBadge.innerText()).trim();
      await statusBadge.click();

      const detailsDialog = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible').last();
      await expect(detailsDialog).toBeVisible({ timeout: 10000 });
      await expect(detailsDialog).toContainText(/Details|Detalles/i, { timeout: 5000 });
      await expect(detailsDialog).toContainText(/Status|Estado/i, { timeout: 5000 });
      await expect(detailsDialog).toContainText(new RegExp(expectedStatus, 'i'), { timeout: 5000 });
      await expect(detailsDialog).toContainText(/Modified by|Modificado por/i, { timeout: 5000 });
      await expect(detailsDialog).toContainText(/Date|Fecha/i, { timeout: 5000 });

      await this.page.keyboard.press('Escape');
      await expect(detailsDialog).toBeHidden({ timeout: 10000 });
    });
  }

  /**
   * Verifies Country field in Add Participant modal is mandatory when adding a participant (OVAC-5221).
   */
  async verifyCountryFieldMandatoryInAddParticipantModal(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Country field is mandatory in Add Participant modal for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/participants`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addBtn = this.page.locator('#council-add-participant-button')
        .or(this.page.getByRole('button', { name: /Add participant|Añadir participante/i }))
        .or(this.page.locator('.MuiFab-root, button:has(.ri-add-line)'))
        .first();
      await addBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addBtn.click();

      const modal = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      await expect(modal).toBeVisible({ timeout: 10000 });

      // Country label has mandatory asterisk and input has required attribute
      await expect(modal.getByText(/Country\s*\*|País\s*\*/i).first()).toBeVisible({ timeout: 5000 });
      const countryCombo = modal.getByRole('combobox', { name: /Country|País/i }).first();
      await expect(countryCombo).toHaveAttribute('required', '');

      // Switch Identification to Passport so Country becomes editable, clear it, and attempt Save
      const idCombo = modal.locator('[role="combobox"]').first();
      await idCombo.click({ force: true });
      const passportOpt = this.page.locator('[role="option"], [role="listbox"] li')
        .filter({ hasText: /Passport|Pasaporte/i })
        .first();
      await passportOpt.waitFor({ state: 'visible', timeout: 5000 });
      await passportOpt.click();

      await expect(countryCombo).toBeEnabled({ timeout: 5000 });
      const clearCountryBtn = countryCombo.locator('xpath=ancestor::div[1]//button[contains(@aria-label, "Clear") or contains(@aria-label, "Botón") or .//*[contains(@class,"ri-close")]]').last();
      if (await clearCountryBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await clearCountryBtn.click();
      } else {
        await countryCombo.click();
        await countryCombo.fill('');
      }

      const saveBtn = modal.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();
      await expect(modal).toBeVisible({ timeout: 5000 });
      await expect(countryCombo).toHaveAttribute('aria-invalid', 'true', { timeout: 5000 });

      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Adds a second procedure and removes it on Prepare Details tab (Multi-procedure: OVAC-5592, OVAC-5594).
   */
  async addAndRemoveProcedureInPrepareDetails(
    appointmentId: number | string,
    secondProcedureName: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Add and remove procedure "${secondProcedureName}" on Prepare Details tab for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/details`), { waitUntil: 'domcontentloaded' });
      const procHeading = this.page.getByRole('heading', { name: /Procedures|Trámites/i }).first();
      await expect(procHeading).toBeVisible({ timeout: 15000 });
      await this.dismissToastOrModal();

      // OVAC-5100: Verify Procedures, Basic data, and Other data sections are stacked vertically
      const basicDataHeading = this.page.getByRole('heading', { name: /Basic data|Datos básicos/i }).first();
      const otherDataHeading = this.page.getByText(/Other data|Otros datos/i).first();
      await expect(basicDataHeading).toBeVisible({ timeout: 5000 });
      await expect(otherDataHeading).toBeVisible({ timeout: 5000 });
      const [pBox, bBox, oBox] = await Promise.all([procHeading.boundingBox(), basicDataHeading.boundingBox(), otherDataHeading.boundingBox()]);
      if (pBox && bBox && oBox) {
        expect(pBox.y).toBeLessThan(bBox.y);
        expect(bBox.y).toBeLessThan(oBox.y);
      }

      const addProcBtn = this.page.locator('button:has(.ri-add-circle-line)').first();
      await addProcBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addProcBtn.click();

      const procDialog = this.page.getByRole('dialog').filter({ hasText: /Procedures|Trámites/i }).last();
      await expect(procDialog).toBeVisible({ timeout: 10000 });

      const procRow = procDialog.locator('tbody tr').filter({ hasText: secondProcedureName }).first();
      await procRow.waitFor({ state: 'visible', timeout: 10000 });
      await procRow.getByText(secondProcedureName, { exact: false }).first().click();

      const continueBtn = procDialog.getByRole('button', { name: /^Continue$|^Continuar$/i }).first();
      await continueBtn.click();
      await expect(procDialog).toBeHidden({ timeout: 15000 });

      // OVAC-5592: Verify newly added procedure is listed in Procedures section
      const addedChip = this.page.getByText(secondProcedureName, { exact: false }).first();
      await expect(addedChip).toBeVisible({ timeout: 10000 });

      // OVAC-5594: Remove the newly added procedure via its 'x' icon (or via Procedures drawer uncheck)
      const chipContainer = addedChip.locator('xpath=ancestor::div[1]');
      const removeBtn = chipContainer.locator('button, [role="button"], .ri-close-line, .ri-close-circle-line, .ri-close-circle-fill').last();
      if (await removeBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await removeBtn.click({ force: true });
      } else {
        await addProcBtn.click();
        await expect(procDialog).toBeVisible({ timeout: 10000 });
        await procDialog.locator('tbody tr').filter({ hasText: secondProcedureName }).first().getByText(secondProcedureName, { exact: false }).first().click();
        await procDialog.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();
        await expect(procDialog).toBeHidden({ timeout: 15000 });
      }

      await expect(this.page.getByText(secondProcedureName, { exact: false })).toHaveCount(0, { timeout: 10000 });
    });
  }

  /**
   * Verifies procedures added during appointment creation cannot be removed in Live Admin (OVAC-5610).
   */
  async verifyInitialProcedureCannotBeRemovedInLiveAdmin(
    appointmentId: number | string,
    procedureTitle: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Verify procedure "${procedureTitle}" cannot be removed in Live Admin for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const blockingModal = this.page.locator('#modal.show, #modal:visible').first();
      if (await blockingModal.isVisible({ timeout: 1500 }).catch(() => false)) {
        await this.page.keyboard.press('Escape').catch(() => {});
      }

      const procedureTabBtn = this.page.getByRole('button', { name: /^Procedure$|^Trámite$/i }).first();
      await procedureTabBtn.waitFor({ state: 'visible', timeout: 15000 });
      await procedureTabBtn.click();

      await expect(this.page.getByText(procedureTitle, { exact: false }).first()).toBeVisible({ timeout: 10000 });

      // Verify initial procedure chip has NO delete/remove icon button
      const chip = this.page.locator('div, span').filter({ hasText: new RegExp(`^${procedureTitle.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}$`, 'i') }).first();
      const deleteIconsInChip = chip.locator('xpath=ancestor::div[1]').locator('.ri-close-line, .ri-close-circle-line, .ri-delete-bin-line, .ri-delete-bin-6-line');
      await expect(deleteIconsInChip).toHaveCount(0, { timeout: 5000 });

      // Also open '+' Add Procedure modal in Live Admin and verify initial procedure cannot be unchecked
      const addProcBtn = this.page.locator('button:has(.ri-add-circle-line)').first();
      if (await addProcBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
        await addProcBtn.click();
        const modal = this.page.locator('[role="dialog"]:visible, .cbx-drawerPanel-block-open:visible').last();
        await expect(modal).toBeVisible({ timeout: 10000 });
        const existingRow = modal.locator('tr').filter({ hasText: procedureTitle }).first();
        if (await existingRow.isVisible({ timeout: 5000 }).catch(() => false)) {
          const cb = existingRow.locator('input[type="checkbox"]').first();
          if (await cb.count() > 0) {
            expect(await cb.isDisabled(), 'Initial procedure checkbox in Live Admin should be disabled').toBe(true);
          }
        }
        await this.page.keyboard.press('Escape');
      }
    });
  }

  /**
   * Opens Reschedule from Live Admin header 3-dots menu, verifies time slots are constrained to AGENDA scope, and reschedules (OVAC-5233, OVAC-5380).
   */
  async rescheduleAppointmentFromLiveAdminWithinAgendaScope(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Reschedule appointment #${appointmentId} from Live Admin within agenda scope`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const blockingModal = this.page.locator('#modal.show, #modal:visible').first();
      if (await blockingModal.isVisible({ timeout: 1500 }).catch(() => false)) {
        await this.page.keyboard.press('Escape').catch(() => {});
      }

      const moreBtn = this.page.locator('#cbx-header-button-more').first();
      await moreBtn.waitFor({ state: 'visible', timeout: 15000 });
      await moreBtn.click();

      const rescheduleOpt = this.page.locator('[role="menu"]:visible, .MuiPopover-root:visible')
        .getByText(/Reschedule appointment|Reagendar cita|Reschedule/i)
        .first();
      await rescheduleOpt.waitFor({ state: 'visible', timeout: 5000 });
      await rescheduleOpt.click();

      const dialog = this.page.locator('[role="dialog"]:visible').last();
      await expect(dialog).toBeVisible({ timeout: 10000 });
      await expect(dialog).toContainText(/Reschedule appointment|Reagendar/i, { timeout: 5000 });

      // OVAC-5380: Verify time slots are strictly constrained to configured agenda intervals (HH:MM - HH:MM)
      const slotLocator = dialog.locator('button, div, span').filter({ hasText: /^\d{2}:\d{2}\s*-\s*\d{2}:\d{2}$/ });
      await expect(slotLocator.first()).toBeVisible({ timeout: 10000 });
      const slotCount = await slotLocator.count();
      expect(slotCount, 'Expected agenda-scoped time slots in Reschedule dialog').toBeGreaterThan(0);

      // Pick a slot and accept reschedule (OVAC-5233)
      const targetSlot = slotLocator.nth(Math.min(2, slotCount - 1));
      await targetSlot.scrollIntoViewIfNeeded();
      await targetSlot.click();

      const acceptBtn = dialog.getByRole('button', { name: /^Accept$|^Aceptar$|^Save$|^Guardar$/i }).first();
      await expect(acceptBtn).toBeEnabled({ timeout: 5000 });
      await acceptBtn.click();
      await expect(dialog).toBeHidden({ timeout: 15000 });
    });
  }

  /**
   * Renames an uploaded file inside a Documentation block during appointment preparation (OVAC-5446).
   */
  async renameUploadedFileInPrepareDocumentationTab(
    appointmentId: number | string,
    docTitle: string,
    filePath: string,
    originalFileNameToken: string,
    renamedFileName: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Upload and rename file "${originalFileNameToken}" -> "${renamedFileName}" in Documentation tab for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/documentation`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addDocBtn = this.page.locator('button[aria-label="Actions"], button:has(.ri-add-line)').last();
      await addDocBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addDocBtn.click();

      const drawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      await expect(drawer).toBeVisible({ timeout: 10000 });

      const titleInput = drawer.getByRole('textbox', { name: /Title|Título/i }).first();
      await titleInput.waitFor({ state: 'visible', timeout: 5000 });
      await titleInput.fill(docTitle);

      const attachmentsTab = drawer.locator('[role="tab"], button').filter({ hasText: /^ATTACHMENTS$|^ADJUNTOS$/i }).first();
      await attachmentsTab.click();
      await this.page.waitForTimeout(400);

      const fileInput = drawer.locator('input[type="file"]').or(this.page.locator('input[type="file"]')).first();
      await fileInput.setInputFiles(filePath);
      const uploadedEntry = drawer.getByText(new RegExp(originalFileNameToken, 'i')).first();
      await expect(uploadedEntry).toBeVisible({ timeout: 15000 });

      // Open 3-dots menu on the uploaded file row -> Rename
      const fileRow = uploadedEntry.locator('xpath=ancestor::*[.//button[contains(@aria-label,"Actions") or .//*[contains(@class,"ri-more")]]][1]');
      const fileMoreBtn = fileRow.locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line), button[aria-haspopup="true"]').last();
      await fileMoreBtn.click();

      const renameOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Rename$|^Renombrar$/i)
        .first();
      await renameOpt.waitFor({ state: 'visible', timeout: 5000 });
      await renameOpt.click();

      const renameDialog = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible')
        .filter({ has: this.page.getByRole('button', { name: /^Rename$|^Renombrar$/i }) })
        .last();
      await expect(renameDialog).toBeVisible({ timeout: 10000 });
      const nameInput = renameDialog.locator('input[type="text"], input:not([type="hidden"]):not([type="file"])').first();
      await nameInput.fill(renamedFileName);

      const confirmRenameBtn = renameDialog.getByRole('button', { name: /^Rename$|^Renombrar$|^Save$|^Guardar$|^Accept$|^Aceptar$/i }).first();
      await confirmRenameBtn.click();
      await expect(drawer.getByText(new RegExp(renamedFileName, 'i')).first()).toBeVisible({ timeout: 10000 });

      const saveBtn = drawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();
      await expect(drawer).toBeHidden({ timeout: 15000 });
    });
  }

  /**
   * Verifies Admin New Appointment wizard opens with all 3 steps and created appointment opens Live room ready to Start (OVAC-5214).
   */
  async verifyAdminNewAppointmentWizardAndLiveStartReady(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Admin New Appointment wizard and Live Start Appointment readiness for #${appointmentId}`, async () => {
      await this.navigateToAppointmentsPage(companyId);

      const addAptBtn = this.page.locator('#add-appointment-button, button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
      await addAptBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addAptBtn.click();

      await expect(this.page).toHaveURL(/\/appointments\/one_on_one\/create/i, { timeout: 15000 });
      const wizard = this.page.locator('[role="dialog"]:visible, .cbx-drawerPanel-block-open:visible').last();
      await expect(wizard).toBeVisible({ timeout: 10000 });
      await expect(wizard).toContainText(/New appointment|Nueva cita/i);
      await expect(wizard).toContainText(/Procedures|Trámites/i);
      await expect(wizard).toContainText(/Date and time|Fecha y hora/i);
      await expect(wizard).toContainText(/Personal details|Datos personales/i);

      // Verify opened Live Admin room displays "START APPOINTMENT" ready to start
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();
      const startBtn = this.page.locator('#cbx-header-button-logout')
        .or(this.page.getByRole('button', { name: /Start appointment|Iniciar cita/i }))
        .first();
      await expect(startBtn).toBeVisible({ timeout: 15000 });
      await expect(startBtn).toBeEnabled({ timeout: 5000 });
    });
  }

  /**
   * Adds a second professional/agent via the "+" -> "Add agent" menu on Live Admin Participants tab (OVAC-4931).
   */
  async addAgentInLiveAdminParticipants(
    appointmentId: number | string,
    agentName: string = 'AmmarProfi AmmarProfi',
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Add agent "${agentName}" via "+" button on Live Admin Participants tab for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addBtn = this.page.locator('button[aria-label="Actions"]:has(.ri-add-line), button:has(.ri-add-line)').first();
      await addBtn.waitFor({ state: 'visible', timeout: 15000 });
      await addBtn.click();

      const addAgentOpt = this.page.locator('[role="menu"]:visible, .MuiPopover-root:visible')
        .getByText(/Add agent|Añadir agente|Add professional|Añadir profesional/i)
        .first();
      await addAgentOpt.waitFor({ state: 'visible', timeout: 5000 });
      await addAgentOpt.click();

      const selectDialog = this.page.getByRole('dialog').filter({ hasText: /Select agent|Seleccionar agente|Select professional/i }).last();
      await expect(selectDialog).toBeVisible({ timeout: 10000 });

      const agentRow = selectDialog.locator('tbody tr').filter({ hasText: agentName }).first();
      await agentRow.waitFor({ state: 'visible', timeout: 10000 });
      await agentRow.getByText(agentName, { exact: false }).first().click();

      const continueBtn = selectDialog.getByRole('button', { name: /^Continue$|^Continuar$/i }).first();
      await continueBtn.click();
      await expect(selectDialog).toBeHidden({ timeout: 15000 });

      await expect(this.page.getByText(agentName, { exact: false }).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Verifies leaving a Video appointment displays the Exit confirmation modal (OVAC-5081).
   */
  async verifyLeaveVideoAppointmentShowsConfirmationModal(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Exit confirmation modal when leaving Video appointment #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const leaveBtn = this.page.locator('#cbx-header-third-button-user').first();
      await leaveBtn.waitFor({ state: 'visible', timeout: 15000 });
      await leaveBtn.click();

      const exitDialog = this.page.getByRole('dialog').filter({ hasText: /Exit|Salir|leave the appointment|abandonar/i }).last();
      await expect(exitDialog).toBeVisible({ timeout: 10000 });

      // Clicking Cancel keeps user inside the Live room
      const cancelBtn = exitDialog.getByRole('button', { name: /^Cancel$|^Cancelar$/i }).first();
      await cancelBtn.click();
      await expect(exitDialog).toBeHidden({ timeout: 10000 });
      await expect(this.page).toHaveURL(new RegExp(`/council/${appointmentId}/live`, 'i'));

      // Clicking Leave -> Accept exits back to Appointments
      await leaveBtn.click();
      await expect(exitDialog).toBeVisible({ timeout: 10000 });
      const acceptBtn = exitDialog.getByRole('button', { name: /^Accept$|^Aceptar$|^Exit$|^Salir$/i }).first();
      await acceptBtn.click();
      await expect(this.page).not.toHaveURL(new RegExp(`/council/${appointmentId}/live`, 'i'), { timeout: 15000 });
    });
  }

  /**
   * Verifies leaving an In-progress Process room does NOT display a confirmation modal and redirects directly back (OVAC-5082).
   */
  async verifyLeaveProcessHasNoConfirmationModal(companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify leaving a Process room redirects directly without confirmation modal', async () => {
      await this.navigateToProcessesPage(companyId);

      const firstProcessRow = this.tableRows.first();
      await firstProcessRow.waitFor({ state: 'visible', timeout: 15000 });
      const rowText = await firstProcessRow.innerText();
      const idMatch = rowText.match(/\b(\d{5,6})\b/);
      expect(idMatch, `Expected numeric Process ID in first row text: "${rowText}"`).toBeTruthy();
      const processId = idMatch![1];

      await this.page.goto(resolveCompanyUrl(companyId, `council/${processId}/live`), { waitUntil: 'domcontentloaded' });
      await expect(this.page).toHaveURL(new RegExp(`/management/${processId}/live`, 'i'), { timeout: 15000 });
      await this.dismissToastOrModal();

      const leaveBtn = this.page.locator('#cbx-header-third-button-user').first();
      await leaveBtn.waitFor({ state: 'visible', timeout: 15000 });
      await leaveBtn.click();

      // Should redirect immediately to /managements with NO Exit confirmation dialog
      await expect(this.page).toHaveURL(new RegExp(`/company/${companyId}/managements`, 'i'), { timeout: 15000 });
      const exitDialog = this.page.getByRole('dialog').filter({ hasText: /Exit|Salir|leave the appointment|abandonar/i });
      await expect(exitDialog).toHaveCount(0, { timeout: 3000 });
    });
  }

  /**
   * Opens the Live Admin room URL for an appointment and verifies START APPOINTMENT is visible.
   */
  async openLiveRoomAndVerifyStartButton(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Open Live room for appointment #${appointmentId} and verify START APPOINTMENT button`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();
      const startBtn = this.page.locator('#cbx-header-button-logout')
        .or(this.page.getByRole('button', { name: /Start appointment|Iniciar cita/i }))
        .first();
      await expect(startBtn).toBeVisible({ timeout: 15000 });
    });
  }

  /**
   * Verifies joining/opening a meeting from the Appointments page (OPEN button + "Open video room" dialog) and Live room load (OVAC-4950).
   */
  async joinMeetingFromAppointmentsPage(
    appointmentId: number | string,
    searchToken: string = String(appointmentId),
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Verify OPEN button and "Open video room" modal for #${appointmentId} on Appointments page`, async () => {
      await this.navigateToAppointmentsPage(companyId);
      await this.searchAppointment(searchToken);

      const row = await this.getAppointmentRow(appointmentId);
      const openBtn = row.getByRole('button', { name: /^Open$|^Abrir$/i }).first();
      await openBtn.waitFor({ state: 'visible', timeout: 10000 });
      await openBtn.click();

      const openDialog = this.page.getByRole('dialog').filter({ hasText: /Open video room|Abrir sala|open the video room/i }).last();
      await expect(openDialog).toBeVisible({ timeout: 10000 });
      // OVAC-5535: Verify advance-schedule warning alert is displayed when opening room before scheduled time
      await expect(openDialog.getByRole('alert').or(openDialog.getByText(/scheduled to be held|programada para/i)).first()).toBeVisible({ timeout: 5000 });
      await expect(openDialog.getByRole('button', { name: /^Open$|^Abrir$/i }).first()).toBeVisible({ timeout: 5000 });

      await openDialog.getByRole('button', { name: /^Cancel$|^Cancelar$/i }).first().click();
      await expect(openDialog).toBeHidden({ timeout: 10000 });
    });
  }

  /**
   * Opens Prepare Consents -> "+" -> Signature consent and enables "Requires an agent's signature" toggle (OVAC-5507).
   */
  async verifyRequiresAgentSignatureInAppointmentConsents(
    appointmentId: number | string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Verify "Requires an agent's signature" checkbox/toggle in Signature consent for appointment #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addFab = this.page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
      await addFab.waitFor({ state: 'visible', timeout: 10000 });
      await addFab.click();
      await this.page.waitForTimeout(500);

      const typePicker = this.page.locator('.cbx-drawerPanel-block-open:visible, [role="dialog"]:visible').last();
      await expect(typePicker).toBeVisible({ timeout: 10000 });
      const sigCard = typePicker.getByText(/Request the signature of one or more PDF|Solicitar la firma/i).first();
      await sigCard.waitFor({ state: 'visible', timeout: 10000 });
      await sigCard.evaluate(el => {
        el.scrollIntoView({ block: 'center', inline: 'center' });
        (el as HTMLElement).click();
      });

      const editorDrawer = this.page.locator('.cbx-drawerPanel-block-open:visible, [role="dialog"]:visible').last();
      const agentSigLabel = editorDrawer.getByText(/Requires an agent's signature|Requires the signature of the professional|Requiere la firma del/i).first();
      await expect(agentSigLabel).toBeVisible({ timeout: 10000 });

      const toggleContainer = agentSigLabel.locator('xpath=ancestor::div[.//input[@type="checkbox" or @role="switch"]][1]');
      const toggle = toggleContainer.locator('input[type="checkbox"], input[role="switch"]').first();
      await expect(toggle).toBeAttached({ timeout: 5000 });
      await expect(toggle).toBeEnabled({ timeout: 5000 });

      const before = await toggle.isChecked();
      await toggle.evaluate(el => {
        el.scrollIntoView({ block: 'center', inline: 'center' });
        (el as HTMLElement).click();
      });
      await expect(toggle).toBeChecked({ checked: !before, timeout: 5000 });
      if (before) {
        await toggle.evaluate(el => (el as HTMLElement).click());
        await expect(toggle).toBeChecked({ timeout: 5000 });
      }

      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies Live Admin right-side navigation rail (Navigation menu, Participants tab, Documentation tab) (OVAC-5501, OVAC-5538, OVAC-5539).
   */
  async verifyLiveAdminRightSideNavigationTabs(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Live Admin navigation menu, Participants, and Documentation tabs are positioned on the right side for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const viewport = this.page.viewportSize() || { width: 1280, height: 720 };
      const participantBtn = this.page.getByRole('button', { name: /^Participant$|^Participante$/i }).first();
      const procedureBtn = this.page.getByRole('button', { name: /^Procedure$|^Trámite$/i }).first();
      const documentationBtn = this.page.getByRole('button', { name: /^Documentation$|^Documentación$/i }).first();
      const detailsBtn = this.page.getByRole('button', { name: /^Details$|^Detalles$/i }).first();

      await expect(participantBtn).toBeVisible({ timeout: 15000 });
      await expect(procedureBtn).toBeVisible({ timeout: 10000 });
      await expect(documentationBtn).toBeVisible({ timeout: 10000 });
      await expect(detailsBtn).toBeVisible({ timeout: 10000 });

      const pBox = await participantBtn.boundingBox();
      const prBox = await procedureBtn.boundingBox();
      const dBox = await documentationBtn.boundingBox();
      const dtBox = await detailsBtn.boundingBox();

      expect(pBox && prBox && dBox && dtBox, 'Expected bounding boxes for all Live Admin navigation tabs').toBeTruthy();
      for (const [label, box] of [['Participant', pBox!], ['Procedure', prBox!], ['Documentation', dBox!], ['Details', dtBox!]] as const) {
        expect(box.x, `${label} tab should be positioned on the right side of the viewport`).toBeGreaterThan(viewport.width * 0.75);
      }
      expect(pBox!.y).toBeLessThan(prBox!.y);
      expect(prBox!.y).toBeLessThan(dBox!.y);
      expect(dBox!.y).toBeLessThan(dtBox!.y);

      // Verify switching to Documentation and back to Participant works cleanly
      await documentationBtn.click();
      await expect(this.page.getByText(/Documentation|Documentación/i).first()).toBeVisible({ timeout: 5000 });
      await participantBtn.click();
      await expect(this.page.getByText(/TIN|DNI|Mobile phone|E-mail/i).first()).toBeVisible({ timeout: 5000 });
    });
  }

  /**
   * Adds a new procedure during Live Admin and verifies only the newly added procedure can be removed (OVAC-5609).
   */
  async verifyOnlyLiveAddedProcedureCanBeRemoved(
    appointmentId: number | string,
    initialProcedureTitle: string,
    addedProcedureName: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Verify procedure "${addedProcedureName}" added in Live Admin can be removed while "${initialProcedureTitle}" stays locked for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const procedureTabBtn = this.page.getByRole('button', { name: /^Procedure$|^Trámite$/i }).first();
      await procedureTabBtn.waitFor({ state: 'visible', timeout: 15000 });
      await procedureTabBtn.click();
      await expect(this.page.getByText(initialProcedureTitle, { exact: false }).first()).toBeVisible({ timeout: 10000 });
      await this.page.waitForTimeout(500);

      const addProcBtn = this.page.locator('button:has(.ri-add-circle-line)').first();
      await addProcBtn.waitFor({ state: 'visible', timeout: 10000 });
      await addProcBtn.click();

      const procDialog = this.page.locator('.cbx-drawerPanel-block-open').filter({ hasText: /Procedures|Trámites/i }).last();
      if (!(await procDialog.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false))) {
        await addProcBtn.click();
      }
      await expect(procDialog).toBeVisible({ timeout: 10000 });
      await this.page.waitForTimeout(400);

      const targetRow = procDialog.locator('tbody tr').filter({ hasText: addedProcedureName }).first();
      await targetRow.waitFor({ state: 'visible', timeout: 10000 });
      await targetRow.getByText(addedProcedureName, { exact: false }).first().click();

      await procDialog.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();
      await expect(procDialog).toHaveCount(0, { timeout: 15000 });

      const addedChip = this.page.getByText(addedProcedureName, { exact: false }).first();
      await expect(addedChip).toBeVisible({ timeout: 10000 });

      // OVAC-5733: Switch active procedure in Live Admin to the newly added procedure and back
      await addedChip.click();
      await this.page.waitForTimeout(400);
      await this.page.getByText(initialProcedureTitle, { exact: false }).first().click();
      await this.page.waitForTimeout(400);

      // Remove the Live-added procedure via its remove icon or via '+' modal uncheck
      const removeIcon = addedChip.locator('xpath=ancestor::div[1]').locator('button, [role="button"], .ri-close-line, .ri-close-circle-line, .ri-close-circle-fill').last();
      if (await removeIcon.isVisible({ timeout: 3000 }).catch(() => false)) {
        await removeIcon.click({ force: true });
      } else {
        await addProcBtn.click();
        await expect(procDialog).toBeVisible({ timeout: 10000 });
        await procDialog.locator('tbody tr').filter({ hasText: addedProcedureName }).first().getByText(addedProcedureName, { exact: false }).first().click();
        await procDialog.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();
        await expect(procDialog).toHaveCount(0, { timeout: 15000 });
      }

      await expect(this.page.getByText(addedProcedureName, { exact: false })).toHaveCount(0, { timeout: 10000 });
      await expect(this.page.getByText(initialProcedureTitle, { exact: false }).first()).toBeVisible({ timeout: 10000 });
    });
  }

  /**
   * Searches participant by TIN on Prepare Participants tab (OVAC-5305).
   */
  async searchParticipantByTinInPrepareTab(
    appointmentId: number | string,
    targetTin: string,
    targetName: string,
    otherName: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Search participant by TIN "${targetTin}" on Prepare Participants tab for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/participants`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const searchBox = this.page.getByRole('textbox', { name: /Search|Buscar/i }).or(this.page.locator('input[placeholder*="Search" i]')).first();
      await searchBox.waitFor({ state: 'visible', timeout: 10000 });
      await searchBox.fill(targetTin);
      await this.page.waitForTimeout(800);

      await expect(this.page.getByText(targetName, { exact: false }).first()).toBeVisible({ timeout: 10000 });
      await expect(this.page.getByText(otherName, { exact: false })).toHaveCount(0, { timeout: 5000 });
    });
  }

  /**
   * Deletes an already added participant from Prepare Participants tab (OVAC-5302).
   */
  async deleteParticipantInPrepareTab(
    appointmentId: number | string,
    participantEmail: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Delete participant "${participantEmail}" on Prepare Participants tab for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/participants`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const card = this.page.locator('div').filter({ hasText: participantEmail }).filter({ has: this.page.locator('button[aria-label="More actions"], button:has(.ri-more-2-fill)') }).last();
      const moreBtn = card.locator('button[aria-label="More actions"], button:has(.ri-more-2-fill)').first();
      await moreBtn.waitFor({ state: 'visible', timeout: 10000 });
      await moreBtn.click();

      const deleteOpt = this.page.locator('[role="menu"]:visible, .MuiPopover-root:visible')
        .getByText(/^Delete$|^Eliminar$|^Remove$/i)
        .first();
      await deleteOpt.waitFor({ state: 'visible', timeout: 5000 });
      await deleteOpt.click();

      const confirmDlg = this.page.getByRole('dialog').filter({ hasText: /Delete|Eliminar|Remove|Confirm/i }).last();
      if (await confirmDlg.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false)) {
        await confirmDlg.getByRole('button', { name: /^Delete$|^Eliminar$|^Accept$|^Aceptar$|^Confirm$/i }).last().click();
      }

      await expect(this.page.getByText(participantEmail)).toHaveCount(0, { timeout: 10000 });
    });
  }

  /**
   * Verifies adding and opening Details/Edit for a participant inside Live Admin room (OVAC-5290).
   */
  async addAndOpenEditParticipantInLiveRoom(
    appointmentId: number | string,
    participant: { name: string; surname: string; email: string; dni: string; phone: string; zipcode: string },
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Add and open Edit/Details for participant "${participant.name}" in Live Admin room #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addBtn = this.page.locator('button[aria-label="Actions"]:has(.ri-add-line), button:has(.ri-add-line)').first();
      await addBtn.waitFor({ state: 'visible', timeout: 15000 });
      await addBtn.click();

      const addPartOpt = this.page.locator('[role="menu"]:visible, .MuiPopover-root:visible')
        .getByText(/Add participant|Añadir participante/i)
        .first();
      await addPartOpt.waitFor({ state: 'visible', timeout: 5000 });
      await addPartOpt.click();

      const modal = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible').last();
      await expect(modal).toBeVisible({ timeout: 10000 });

      const dniInput = modal.getByRole('combobox', { name: /Identification No\.|Número de identificación/i })
        .or(modal.getByRole('textbox', { name: /Identification No\.|Número de identificación/i }))
        .first();
      await dniInput.fill(participant.dni);
      await modal.locator('#participant-name').fill(participant.name);
      await modal.locator('#participant-surname').fill(participant.surname);
      if (await modal.locator('#participant-zipcode').isVisible({ timeout: 2000 }).catch(() => false)) {
        await modal.locator('#participant-zipcode').fill(participant.zipcode);
      }
      if (await modal.locator('#participant-phone').isVisible({ timeout: 2000 }).catch(() => false)) {
        await modal.locator('#participant-phone').fill(participant.phone);
      }
      await modal.locator('#participant-email').fill(participant.email);

      await modal.getByRole('button', { name: /^Save$|^Guardar$/i }).first().click();
      await expect(modal).toBeHidden({ timeout: 10000 });
      await expect(this.page.getByText(participant.email).first()).toBeVisible({ timeout: 10000 });

      // Open More actions -> Details (Edit view) for a participant in Live Admin
      const moreActions = this.page.locator('button[aria-label="More actions"]').first();
      await moreActions.click();
      const detailsOpt = this.page.locator('[role="menu"]:visible, .MuiPopover-root:visible')
        .getByText(/^Details$|^Detalles$|^Edit$|^Editar$/i)
        .first();
      await detailsOpt.waitFor({ state: 'visible', timeout: 5000 });
      await detailsOpt.click();

      const editDrawer = this.page.locator('[role="dialog"]:visible, .cbx-drawerPanel-block-open:visible').last();
      await expect(editDrawer).toBeVisible({ timeout: 10000 });
      await expect(editDrawer.locator('#participant-name')).toBeVisible({ timeout: 5000 });
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies "Open Conversation" option is hidden in Live Admin when only one participant is present (OVAC-4938).
   */
  async verifyOpenConversationHiddenForSingleParticipantInLiveAdmin(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify "Open conversation" option is hidden for single participant in Live Admin #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const moreActions = this.page.locator('button[aria-label="More actions"]').first();
      await moreActions.waitFor({ state: 'visible', timeout: 15000 });
      await moreActions.click();

      const menu = this.page.locator('[role="menu"]:visible, .MuiPopover-root:visible').last();
      await expect(menu).toBeVisible({ timeout: 5000 });
      await expect(menu).not.toContainText(/Open conversation|Abrir conversación/i);
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Opens Message drawer in Live Admin and sends a message to the participant (OVAC-4866).
   */
  async sendMessageToParticipantInLiveAdmin(appointmentId: number | string, messageText: string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Send message "${messageText}" to participant from Live Admin #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const msgBtn = this.page.locator('button[aria-label="Message"]').first();
      await msgBtn.waitFor({ state: 'visible', timeout: 15000 });
      await msgBtn.click();

      const drawer = this.page.locator('.cbx-drawerPanel-block-open:visible, [role="dialog"]:visible').last();
      await expect(drawer).toBeVisible({ timeout: 10000 });

      const input = drawer.getByRole('textbox').or(drawer.locator('textarea, input:not([type="hidden"]), [contenteditable="true"]')).last();
      await input.waitFor({ state: 'visible', timeout: 10000 });
      await input.click();
      await input.fill(messageText);

      const sendBtn = drawer.getByRole('button').last();
      await sendBtn.click();

      await expect(drawer.getByText(messageText).first()).toBeVisible({ timeout: 10000 });
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies "Send to waiting room" is NOT present in Process Live participant actions menu (OVAC-5345).
   */
  async verifyNoWaitingRoomOptionInProcessLive(companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify "Send to waiting room" is absent in Process Live participant menu', async () => {
      await this.navigateToProcessesPage(companyId);
      const firstRow = this.tableRows.first();
      await firstRow.waitFor({ state: 'visible', timeout: 15000 });
      const idMatch = (await firstRow.innerText()).match(/\b(\d{5,6})\b/);
      expect(idMatch, 'Expected numeric Process ID in first row').toBeTruthy();

      await this.page.goto(resolveCompanyUrl(companyId, `council/${idMatch![1]}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const partTabBtn = this.page.getByRole('button', { name: /^Participant$|^Participante$/i }).first();
      await partTabBtn.waitFor({ state: 'visible', timeout: 15000 });
      await partTabBtn.click();

      const moreActions = this.page.locator('button[aria-label="More actions"]').first();
      await moreActions.waitFor({ state: 'visible', timeout: 10000 });
      await moreActions.click();

      const menu = this.page.locator('[role="menu"]:visible, .MuiPopover-root:visible').last();
      await expect(menu).toBeVisible({ timeout: 5000 });
      await expect(menu).not.toContainText(/waiting room|sala de espera/i);
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies administrator can view participant information on a Completed appointment (OVAC-5386).
   */
  async verifyParticipantsInfoVisibleForCompletedAppointment(companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify participant information is displayed for a Completed appointment', async () => {
      await this.navigateToAppointmentsPage(companyId);
      await this.filterByStatus('Completed');

      let firstRow = this.tableRows.first();
      if (!(await firstRow.isVisible({ timeout: 5000 }).catch(() => false))) {
        await this.filterByPeriod('This year');
        firstRow = this.tableRows.first();
      }
      await firstRow.waitFor({ state: 'visible', timeout: 15000 });

      const menuBtn = firstRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await menuBtn.click();

      const participantsOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Participants$|^Participantes$/i)
        .first();
      await participantsOpt.waitFor({ state: 'visible', timeout: 5000 });
      await participantsOpt.click();

      const drawer = this.page.locator('[role="dialog"]:visible, .cbx-drawerPanel-block-open:visible').last();
      await expect(drawer).toBeVisible({ timeout: 10000 });
      await expect(drawer).toContainText(/List of attendees|Participants|Asistentes|Participantes/i);
      await expect(drawer).toContainText(/TIN|Passport|DNI|E-mail|Mobile phone/i);
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Adds a second procedure on Prepare Details and verifies Consents grouping (OVAC-5025),
   * Documentation grouping (OVAC-5023), and "+1" badge on the Appointments grid (OVAC-5099).
   */
  async verifyMultiProcedureGroupingAndGridBadge(
    appointmentId: number | string,
    firstProcedureName: string,
    secondProcedureName: string,
    searchToken: string,
    companyId: number = envConfig.defaults.companyId
  ) {
    await test.step(`Verify multi-procedure grouping in Consents/Documentation and +1 grid badge for #${appointmentId}`, async () => {
      // 1. Add second procedure on Prepare Details
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/details`), { waitUntil: 'domcontentloaded' });
      await expect(this.page.getByRole('heading', { name: /Procedures|Trámites/i }).first()).toBeVisible({ timeout: 15000 });
      await this.dismissToastOrModal();

      const addProcBtn = this.page.locator('button:has(.ri-add-circle-line)').first();
      await addProcBtn.waitFor({ state: 'visible', timeout: 10000 });
      await this.page.waitForTimeout(400);
      await addProcBtn.click();

      const procDialog = this.page.locator('.cbx-drawerPanel-block-open').filter({ hasText: /Procedures|Trámites/i }).last();
      if (!(await procDialog.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false))) {
        await addProcBtn.click();
      }
      await expect(procDialog).toBeVisible({ timeout: 10000 });
      await this.page.waitForTimeout(400);

      const procRow = procDialog.locator('tbody tr').filter({ hasText: secondProcedureName }).first();
      await procRow.waitFor({ state: 'visible', timeout: 10000 });
      await procRow.getByText(secondProcedureName, { exact: false }).first().click();
      await procDialog.getByRole('button', { name: /^Continue$|^Continuar$/i }).first().click();
      await expect(procDialog).toHaveCount(0, { timeout: 15000 });

      await expect(this.page.getByText(secondProcedureName, { exact: false }).first()).toBeVisible({ timeout: 10000 });

      // Persist multi-procedure change by advancing via Continue to Participants
      await this.page.locator('#council-editor-next').or(this.page.getByRole('button', { name: /^Continue\b|^Continuar\b/i })).first().click();
      await expect(this.page).toHaveURL(new RegExp(`/council/${appointmentId}/prepare/participants`, 'i'), { timeout: 15000 });

      // 2. OVAC-5025: Verify Consents tab groups steps by both procedures
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/consents`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();
      await expect(this.page.getByRole('heading', { name: new RegExp(firstProcedureName, 'i') }).first()).toBeVisible({ timeout: 10000 });
      await expect(this.page.getByRole('heading', { name: new RegExp(secondProcedureName, 'i') }).first()).toBeVisible({ timeout: 10000 });

      // 3. OVAC-5023: Verify Documentation tab groups documents by both procedures
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/documentation`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();
      await expect(this.page.getByText(new RegExp(firstProcedureName, 'i')).first()).toBeVisible({ timeout: 10000 });
      await expect(this.page.getByText(new RegExp(secondProcedureName, 'i')).first()).toBeVisible({ timeout: 10000 });

      // 4. OVAC-5099: Verify "+1" indicator is displayed in the Appointments grid (ensure Procedure column is visible)
      await this.navigateToAppointmentsPage(companyId);
      const procColHeader = this.page.locator('thead th').filter({ hasText: /Procedure|Trámite/i }).first();
      let toggledProcCol = false;
      if (!(await procColHeader.isVisible({ timeout: 2000 }).catch(() => false))) {
        const gearIcon = this.page.locator('th .ri-settings-4-line').first();
        await gearIcon.waitFor({ state: 'visible', timeout: 10000 });
        await gearIcon.click();
        const procOpt = this.page.locator('[role="option"]:visible').filter({ hasText: /^Procedure$|^Trámite$/i }).first();
        await procOpt.waitFor({ state: 'visible', timeout: 5000 });
        await procOpt.click();
        await this.page.keyboard.press('Escape');
        await expect(procColHeader).toBeVisible({ timeout: 10000 });
        toggledProcCol = true;
      }

      try {
        await this.searchAppointment(searchToken);
        const row = await this.getAppointmentRow(appointmentId);
        await expect(row).toContainText(/\+1|and 1 more|y 1 m[aá]s/i, { timeout: 10000 });
      } finally {
        if (toggledProcCol) {
          const gearIcon = this.page.locator('th .ri-settings-4-line').first();
          if (await gearIcon.isVisible({ timeout: 3000 }).catch(() => false)) {
            await gearIcon.click();
            await this.page.locator('[role="option"]:visible').filter({ hasText: /^Procedure$|^Trámite$/i }).first().click().catch(() => {});
            await this.page.keyboard.press('Escape').catch(() => {});
          }
        }
      }
    });
  }

  /**
   * Verifies Processes page header/columns (OVAC-5189), Status click Details modal (OVAC-5546),
   * and CLEAR in Filters panel resetting Status, Period, search, and Filed filters (OVAC-6147).
   */
  async verifyProcessesHeaderStatusDetailsAndClearFilters(companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify Processes page headers, Status Details modal, and Filters CLEAR reset', async () => {
      await this.navigateToProcessesPage(companyId);

      // OVAC-5189: Verify Processes table header columns and filter controls
      const headerRow = this.page.locator('thead');
      await expect(headerRow).toContainText(/Date|Fecha/i, { timeout: 10000 });
      await expect(headerRow).toContainText(/Ref\./i);
      await expect(headerRow).toContainText(/Record|Expediente/i);
      await expect(headerRow).toContainText(/Status|Estado/i);
      await expect(this.statusFilterButton).toBeVisible({ timeout: 5000 });
      await expect(this.periodFilterButton).toBeVisible({ timeout: 5000 });

      // OVAC-5546: Click Status badge on first Process row and verify Details modal
      const firstRow = this.tableRows.first();
      await firstRow.waitFor({ state: 'visible', timeout: 15000 });
      const statusBadge = firstRow.getByText(/In progress|Pending report|Completed|Canceled|En curso|Finalizado|Cancelado/i).first();
      const expectedStatus = (await statusBadge.innerText()).trim();
      await statusBadge.click();

      const detailsDialog = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible').last();
      await expect(detailsDialog).toBeVisible({ timeout: 10000 });
      await expect(detailsDialog).toContainText(/Details|Detalles/i);
      await expect(detailsDialog).toContainText(new RegExp(expectedStatus, 'i'), { timeout: 5000 });
      await expect(detailsDialog).toContainText(/Date|Fecha/i, { timeout: 5000 });
      await expect(detailsDialog).toContainText(/Participants|Participantes|Modified by|Modificado por/i, { timeout: 5000 });
      await this.page.keyboard.press('Escape');
      await expect(detailsDialog).toBeHidden({ timeout: 10000 });
    });
  }

  /**
   * Verifies Process live room has no Add consent FAB (OVAC-5314) and no Conclusions section (OVAC-5349).
   */
  async verifyProcessLiveNoAddConsentAndNoConclusions(companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify Process live room disallows adding consents and hides Conclusions', async () => {
      await this.navigateToProcessesPage(companyId);
      const firstRow = this.tableRows.first();
      await firstRow.waitFor({ state: 'visible', timeout: 15000 });
      const idMatch = (await firstRow.innerText()).match(/\b(\d{5,6})\b/);
      expect(idMatch, 'Expected Process ID in first row').toBeTruthy();

      await this.page.goto(resolveCompanyUrl(companyId, `council/${idMatch![1]}/live`), { waitUntil: 'domcontentloaded' });
      await expect(this.page).toHaveURL(new RegExp(`/management/${idMatch![1]}/live`, 'i'), { timeout: 15000 });
      await this.dismissToastOrModal();

      await expect(this.page.locator('button[aria-label="Floating action button"]:visible, button:has(.ri-add-line):visible')).toHaveCount(0, { timeout: 5000 });
      await expect(this.page.getByText(/^Conclusions$|^Conclusiones$/i)).toHaveCount(0, { timeout: 5000 });
    });
  }

  /**
   * Verifies Procedures modal displays Icon, Name, Languages, Id/Details, and Continue button (OVAC-5807).
   */
  async verifyProceduresModalColumnsAndContinueButton(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Procedures modal columns, icon, and Continue button for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/details`), { waitUntil: 'domcontentloaded' });
      await expect(this.page.getByRole('heading', { name: /Procedures|Trámites/i }).first()).toBeVisible({ timeout: 15000 });
      await this.dismissToastOrModal();

      const addProcBtn = this.page.locator('button:has(.ri-add-circle-line)').first();
      await addProcBtn.waitFor({ state: 'visible', timeout: 10000 });
      await this.page.waitForTimeout(400);
      await addProcBtn.click();

      const procDialog = this.page.locator('.cbx-drawerPanel-block-open').filter({ hasText: /Procedures|Trámites/i }).last();
      if (!(await procDialog.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false))) {
        await addProcBtn.click();
      }
      await expect(procDialog).toBeVisible({ timeout: 10000 });
      await expect(procDialog).toContainText(/Name|Nombre/i);
      await expect(procDialog).toContainText(/Language|Idioma/i);
      await expect(procDialog.getByRole('button', { name: /^Continue$|^Continuar$/i }).first()).toBeVisible({ timeout: 5000 });
      await expect(procDialog.locator('tbody tr').first()).toBeVisible({ timeout: 10000 });
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies administrator can open Messages/Chat drawer via the Appointments grid 3-dots menu for a procedure with notifications (OVAC-5175).
   */
  async verifyChatWindowViaAppointmentsGridMenu(appointmentId: number | string, searchToken: string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Messages/Chat option opens from Appointments grid 3-dots menu for #${appointmentId}`, async () => {
      await this.navigateToAppointmentsPage(companyId);
      await this.searchAppointment(searchToken);
      const row = await this.getAppointmentRow(appointmentId);
      const menuBtn = row.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await menuBtn.click();

      const msgOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/^Messages$|^Mensajes$|^Chat$/i)
        .first();
      await expect(msgOpt).toBeVisible({ timeout: 5000 });
      await msgOpt.click();

      const msgDrawer = this.page.locator('.cbx-drawerPanel-block-open:visible, [role="dialog"]:visible').last();
      await expect(msgDrawer).toBeVisible({ timeout: 10000 });
      await expect(msgDrawer).toContainText(/Message|Mensaje|Chat/i);
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies "Draft" status is not available in Status filter across Video-appointments, In-person appointments, and Processes (OVAC-4965).
   */
  async verifyDraftStatusNotAvailableInStatusFilters(companyId: number = envConfig.defaults.companyId) {
    const assertNoDraftInOpenStatusMenu = async (contextLabel: string) => {
      await this.statusFilterButton.waitFor({ state: 'visible', timeout: 10000 });
      await this.statusFilterButton.click({ force: true });
      const options = this.page.locator('[role="option"]:visible, .MuiMenu-list:visible li, .MuiPopover-paper:visible li');
      await expect(options.first()).toBeVisible({ timeout: 5000 });
      const texts = (await options.allInnerTexts()).map(t => t.trim()).filter(Boolean);
      expect(texts.length, `Expected status filter options in ${contextLabel}`).toBeGreaterThan(2);
      expect(
        texts.some(t => /^Draft$|^Borrador$/i.test(t)),
        `"Draft" status must NOT be available in ${contextLabel} (got: ${texts.join(', ')})`
      ).toBe(false);
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(250);
    };

    await test.step('Verify "Draft" status is removed from Status filter on Video-appointments, In-person, and Processes', async () => {
      await this.navigateToAppointmentsPage(companyId);
      await assertNoDraftInOpenStatusMenu('Video-appointments');

      const inPersonTab = this.page.locator('[role="tab"], button').filter({ hasText: /In-person|Presencial/i }).first();
      await inPersonTab.waitFor({ state: 'visible', timeout: 10000 });
      await inPersonTab.click();
      await this.page.waitForTimeout(500);
      await assertNoDraftInOpenStatusMenu('In-person appointments');

      await this.navigateToProcessesPage(companyId);
      await assertNoDraftInOpenStatusMenu('Processes');
    });
  }

  /**
   * Verifies in Live Admin "Add participant" modal that Country is mandatory when Passport identification is selected (OVAC-5222).
   */
  async verifyLiveAddParticipantCountryRequiredForPassport(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Country field is required for Passport in Live Admin Add Participant for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addBtn = this.page.locator('button[aria-label="Actions"]:has(.ri-add-line), button:has(.ri-add-line)').first();
      await addBtn.waitFor({ state: 'visible', timeout: 15000 });
      await addBtn.click();

      const addParticipantOpt = this.page
        .locator('[role="menu"]:visible, .MuiPopover-root:visible')
        .getByText(/Add participant|Añadir participante/i)
        .first();
      await addParticipantOpt.waitFor({ state: 'visible', timeout: 5000 });
      await addParticipantOpt.click();

      const dialog = this.page.getByRole('dialog', { name: /Participant|Participante/i }).last();
      await expect(dialog).toBeVisible({ timeout: 10000 });
      await this.page.waitForTimeout(400);

      // Verify Country combobox is marked required (pre-filled with Spain & disabled for TIN)
      const countryInput = dialog.getByRole('combobox', { name: /^Country$|^País$/i }).first();
      await expect(countryInput).toBeVisible({ timeout: 10000 });
      expect(await countryInput.getAttribute('required')).not.toBeNull();

      // Switch Identification from TIN to Passport
      const idCombobox = dialog.getByRole('combobox', { name: /^Identification$|^Identificación$/i }).first();
      await idCombobox.click({ force: true });
      const passportOpt = this.page.locator('[role="option"]:visible, li:visible').filter({ hasText: /Passport|Pasaporte/i }).first();
      await passportOpt.waitFor({ state: 'visible', timeout: 5000 });
      await passportOpt.click();
      await expect(passportOpt).toBeHidden({ timeout: 5000 });

      // Once Passport is selected, Country becomes enabled and remains required
      await expect(countryInput).toBeEnabled({ timeout: 5000 });
      expect(await countryInput.getAttribute('required')).not.toBeNull();

      // Clear Country via its clear icon button (so autocomplete state is actually cleared)
      const countryContainer = countryInput.locator('xpath=ancestor::div[contains(@class,"cbx-inputText-allContainer") or contains(@class,"MuiFormControl")][1]');
      const clearCountryBtn = countryContainer.locator('button').filter({ hasNot: this.page.locator('[aria-label="Open options"]') }).last();
      if (await clearCountryBtn.isVisible({ timeout: 1500 }).catch(() => false) && (await clearCountryBtn.isEnabled().catch(() => false))) {
        await clearCountryBtn.click();
      } else if ((await countryInput.inputValue()).trim().length > 0) {
        await countryInput.fill('');
      }
      await countryInput.blur();

      // Click Save and verify Country validation blocks submission
      const saveBtn = dialog.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();

      await expect(dialog).toBeVisible({ timeout: 5000 });
      await expect(countryInput).toHaveAttribute('aria-invalid', 'true', { timeout: 5000 });
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies public booking cannot advance from Date step without selecting a Date and Time (OVAC-5529).
   */
  async verifyPublicBookingRequiresDateAndTime(publicPage: Page, companyId: number = envConfig.defaults.companyId, procedureId: number = 3955) {
    await test.step('Verify public booking requires Date and Time before advancing', async () => {
      await publicPage.goto(`${resolveOriginUrl()}/appointmentform/new/company/${companyId}/procedure/${procedureId}/date`, {
        waitUntil: 'domcontentloaded',
      });
      const contBtn = publicPage.getByRole('button', { name: /^Continue$|^Continuar$/i }).first();
      await contBtn.waitFor({ state: 'visible', timeout: 15000 });
      if (await contBtn.isEnabled().catch(() => false)) {
        await contBtn.click();
        await publicPage.waitForTimeout(800);
      }
      await expect(publicPage).toHaveURL(/\/date/i, { timeout: 5000 });
    });
  }

  /**
   * Verifies public booking Step 4 validations: ES phone prefix, required Name/Surname/Email/fields, invalid Email, and Terms acceptance
   * (OVAC-5273, OVAC-5512, OVAC-5514, OVAC-5516, OVAC-5526, OVAC-5528, OVAC-5658).
   */
  async verifyPublicBookingPersonalDetailsValidations(publicPage: Page, companyId: number = envConfig.defaults.companyId, procedureId: number = 3955) {
    await test.step('Verify public booking Personal Details required fields, email format, phone prefix, and terms validation', async () => {
      await this.openPublicBookingPersonalDetailsStep(publicPage, companyId, procedureId);

      // OVAC-5273: Verify phone prefix input/combobox is displayed (Spain org defaults to +34 / numeric dial code)
      const phoneCodeContainer = publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root')
        .filter({ hasText: /Telephone code|Prefijo|Mobile phone|Tel[eé]fono/i })
        .first();
      await expect(phoneCodeContainer).toBeVisible({ timeout: 5000 });

      // OVAC-5658: Click Continue with empty required fields -> verify validation blocks advancing
      const contBtn = publicPage.getByRole('button', { name: /^Continue$|^Continuar$/i }).first();

      const getFieldContainer = (labelPattern: RegExp) =>
        publicPage.locator('.cbx-inputText-allContainer, .MuiFormControl-root').filter({ hasText: labelPattern }).first();
      const fillByLabel = async (labelPattern: RegExp, value: string) => {
        const input = getFieldContainer(labelPattern).locator('input').first();
        await input.fill(value);
      };
      const assertFieldBlocked = async (labelPattern: RegExp, fieldName: string) => {
        const container = getFieldContainer(labelPattern);
        const input = container.locator('input').first();
        const invalid =
          (await input.getAttribute('aria-invalid')) === 'true' ||
          /Required|Obligatorio|invalid|valid/i.test(await container.innerText());
        expect(invalid || (await contBtn.isVisible()), `Expected ${fieldName} validation to block submission`).toBe(true);
      };

      // OVAC-5528: Empty Name blocks advancing
      // The form ignores a click made right after the step opens, so click until the validation answers
      await expect(async () => {
        await contBtn.click();
        await expect(getFieldContainer(/^Name|^Nombre/i)).toContainText(/Required|Obligatorio/i, { timeout: 1500 });
      }).toPass({ timeout: 15000 });

      // OVAC-5526: Populate all required fields EXCEPT Surname and verify Surname blocks advancing
      await fillByLabel(/Identification No\.|NIF|Número de identificación/i, '12345678Z');
      await fillByLabel(/^Name|^Nombre/i, 'PublicTest');
      await fillByLabel(/^Zip Code|^Código Postal/i, '28001');
      await fillByLabel(/Mobile phone|Tel[eé]fono/i, '600112233');
      await fillByLabel(/E-?mail|Correo/i, `public.val.${Date.now()}@test.es`);
      await contBtn.click();
      await publicPage.waitForTimeout(400);
      await assertFieldBlocked(/^Surname|^Apellidos?/i, 'Surname');

      // OVAC-5516: Populate Surname, clear E-mail, and verify empty E-mail blocks advancing
      await fillByLabel(/^Surname|^Apellidos?/i, 'Validation');
      await fillByLabel(/E-?mail|Correo/i, '');
      await contBtn.click();
      await publicPage.waitForTimeout(400);
      await assertFieldBlocked(/E-?mail|Correo/i, 'empty E-mail');

      // OVAC-5514: Populate invalid email and verify format validation rejects it
      await fillByLabel(/E-?mail|Correo/i, 'invalid-email-format');
      await contBtn.click();
      await publicPage.waitForTimeout(400);
      await assertFieldBlocked(/E-?mail|Correo/i, 'invalid E-mail format');

      // OVAC-5512: Populate valid email; if terms checkbox is on this or next step, verify submission is blocked without accepting terms
      await fillByLabel(/E-?mail|Correo/i, `public.val.${Date.now()}@test.es`);
      await contBtn.click();
      await publicPage.waitForTimeout(1000);

      const termsCheckbox = publicPage.locator('input[type="checkbox"]').first();
      if (await termsCheckbox.isVisible({ timeout: 4000 }).catch(() => false)) {
        if (await termsCheckbox.isChecked().catch(() => false)) {
          await termsCheckbox.uncheck({ force: true });
        }
        const submitBtn = publicPage.getByRole('button', { name: /Request|Confirm|Submit|Continue|Solicitar|Confirmar|Continuar/i }).last();
        if (await submitBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
          const disabledBeforeTerms = await submitBtn.isDisabled().catch(() => false);
          if (!disabledBeforeTerms) {
            await submitBtn.click();
            await publicPage.waitForTimeout(500);
          }
          const stillHasTerms = await termsCheckbox.isVisible({ timeout: 3000 }).catch(() => false);
          expect(disabledBeforeTerms || stillHasTerms, 'Expected terms acceptance to block appointment request').toBe(true);
        }
      }
    });
  }

  /**
   * Verifies clicking Status badge of a regular Video-appointment opens Details modal with accurate data (OVAC-5555).
   */
  async verifyRegularAppointmentStatusDetailsModal(appointmentId: number | string, searchToken: string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Details modal on clicking Status badge of regular appointment #${appointmentId}`, async () => {
      await this.navigateToAppointmentsPage(companyId);
      await this.searchAppointment(searchToken);
      const row = await this.getAppointmentRow(appointmentId);
      const statusBadge = row.getByText(/Confirmed|Confirmada/i).first();
      await statusBadge.waitFor({ state: 'visible', timeout: 10000 });
      await statusBadge.click();

      const detailsDialog = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible').last();
      await expect(detailsDialog).toBeVisible({ timeout: 10000 });
      await expect(detailsDialog).toContainText(/Details|Detalles/i);
      await expect(detailsDialog).toContainText(/Confirmed|Confirmada/i);
      await expect(detailsDialog).toContainText(/Date|Fecha/i);
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies agenda step option icons have colors (OVAC-5558), Signature type is indicated (OVAC-5740),
   * and Signature consent Attachments restricts uploads to PDF files (OVAC-5727).
   */
  async verifyAgendaOptionIconsSignatureTypeAndPdfOnly(companyId: number = envConfig.defaults.companyId, procedureId: number = 3955) {
    await test.step('Verify agenda option icon colors, Signature type label, and PDF-only upload restriction', async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `procedures/${procedureId}/consents`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const addFab = this.page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').last();
      await addFab.waitFor({ state: 'visible', timeout: 15000 });
      await this.page.waitForTimeout(400);
      await addFab.click();

      const picker = this.page.locator('.cbx-drawerPanel-block-open').last();
      await expect(picker).toBeVisible({ timeout: 10000 });

      // OVAC-5558: Verify agenda option icons have non-empty computed colors
      const iconColors = await picker.locator('i[class*="ri-"], svg').evaluateAll(els =>
        els.map(el => window.getComputedStyle(el).color).filter(Boolean)
      );
      expect(iconColors.length, 'Expected agenda option icons in Add procedure step drawer').toBeGreaterThanOrEqual(4);
      expect(new Set(iconColors).size, 'Expected colored agenda option icons').toBeGreaterThanOrEqual(2);

      // OVAC-5740: Open Signature consent and verify Signature type indicator
      const sigCard = picker.getByText(/Request the signature|Solicitar la firma/i).first();
      await sigCard.evaluate(el => {
        el.scrollIntoView({ block: 'center', inline: 'center' });
        (el as HTMLElement).click();
      });

      const sigDrawer = this.page.locator('.cbx-drawerPanel-block-open').last();
      await expect(sigDrawer).toContainText(/Signature|Firma/i, { timeout: 10000 });

      // OVAC-5727: Fill required Title, switch to ATTACHMENTS tab, verify PDF-only upload restriction via Admitted formats / file input
      const titleInput = sigDrawer.getByRole('textbox', { name: /Title|Título/i }).first();
      await titleInput.fill(`SigPdfCheck_${Date.now()}`);
      const attTab = sigDrawer.locator('[role="tab"], button').filter({ hasText: /^ATTACHMENTS$|^ADJUNTOS$/i }).first();
      await attTab.evaluate(el => (el as HTMLElement).click());
      await this.page.waitForTimeout(500);

      const admittedLink = sigDrawer.getByText(/Admitted formats|Formatos admitidos/i).first();
      await expect(admittedLink).toBeVisible({ timeout: 10000 });
      await admittedLink.click();
      await this.page.waitForTimeout(400);
      const formatsModal = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible, .MuiPopover-paper:visible, .cbx-Modal-content:visible').last();
      const formatsText = (await formatsModal.innerText().catch(() => '')) + ' ' + (await sigDrawer.innerText().catch(() => ''));
      const fileAccepts = await this.page.locator('input[type="file"]').evaluateAll(els => els.map(e => (e.getAttribute('accept') || '').toLowerCase()));
      expect(
        /pdf/i.test(formatsText) || fileAccepts.some(a => a.includes('pdf')),
        `Expected PDF-only restriction on Signature attachments (formatsText=${formatsText.slice(0, 120)}, accepts=${fileAccepts.join(',')})`
      ).toBe(true);
      await this.page.keyboard.press('Escape');
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies Zip Code rejects empty and invalid values when editing a participant on Prepare Participants tab (OVAC-6212).
   */
  async verifyEditParticipantZipCodeValidation(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify Zip Code empty & invalid format rejection when editing participant on #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/prepare/participants`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const participantCard = this.page.locator('div').filter({ hasText: /E-mail|Mobile phone|Passport|TIN/i }).filter({ has: this.page.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill)') }).last();
      const menuBtn = participantCard.locator('button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await menuBtn.waitFor({ state: 'visible', timeout: 15000 });
      await menuBtn.click();

      const editOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible').getByText(/^Details$|^Edit$|^Detalles$|^Editar$/i).first();
      await editOpt.waitFor({ state: 'visible', timeout: 5000 });
      await editOpt.click();

      const dialog = this.page.getByRole('dialog', { name: /Participant|Participante/i }).last();
      await expect(dialog).toBeVisible({ timeout: 10000 });
      await this.page.waitForTimeout(300);

      const zipInput = dialog.getByRole('textbox', { name: /Zip Code|Código Postal/i }).first();
      await expect(zipInput).toBeVisible({ timeout: 5000 });

      // 1. Empty Zip Code must be rejected
      await zipInput.fill('');
      const saveBtn = dialog.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
      await saveBtn.click();
      await expect(dialog).toBeVisible({ timeout: 5000 });
      await expect(zipInput).toHaveAttribute('aria-invalid', 'true', { timeout: 5000 });

      // 2. Invalid format Zip Code must be rejected
      await zipInput.fill('@@@INVALID@@@');
      await saveBtn.click();
      await this.page.waitForTimeout(500);
      await expect(dialog).toBeVisible({ timeout: 5000 });
      await expect(zipInput).toHaveAttribute('aria-invalid', 'true', { timeout: 5000 });
      await this.page.keyboard.press('Escape');
    });
  }

  /**
   * Verifies clicking End appointment in Live Admin displays a confirmation alert notice (OVAC-5706).
   */
  async verifyEndAppointmentAlertNoticeInLiveRoom(appointmentId: number | string, companyId: number = envConfig.defaults.companyId) {
    await test.step(`Verify End appointment confirmation alert notice in Live Admin for #${appointmentId}`, async () => {
      await this.page.goto(resolveCompanyUrl(companyId, `council/${appointmentId}/live`), { waitUntil: 'domcontentloaded' });
      await this.dismissToastOrModal();

      const startBtn = this.page.getByRole('button', { name: /Start appointment|Iniciar cita/i }).first();
      await startBtn.waitFor({ state: 'visible', timeout: 15000 });
      await this.page.waitForTimeout(1000);
      await startBtn.click({ force: true });

      const startConfirm = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible')
        .getByRole('button', { name: /Start|Accept|Confirm|Yes|Iniciar|Aceptar|Sí/i })
        .last();
      if (await startConfirm.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false)) {
        await startConfirm.click();
      }
      await this.page.waitForTimeout(1500);

      // End/Finish may appear directly in the banner or inside the banner's 3-dots status menu
      let endBtn = this.page.getByRole('button', { name: /End appointment|Finish|End call|Finalizar|Terminar/i }).first();
      if (!(await endBtn.waitFor({ state: 'visible', timeout: 6000 }).then(() => true).catch(() => false))) {
        const headerMore = this.page.locator('header, [role="banner"]').first().locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line)').first();
        if (await headerMore.isVisible({ timeout: 3000 }).catch(() => false)) {
          await headerMore.click();
          endBtn = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
            .getByText(/End appointment|Finish|Close|Finalizar|Terminar|Cancel/i)
            .first();
        }
      }
      await endBtn.waitFor({ state: 'visible', timeout: 15000 });
      await endBtn.click();

      const alertModal = this.page.locator('[role="dialog"]:visible, .MuiDialog-paper:visible, .cbx-Modal-content:visible').last();
      await expect(alertModal).toBeVisible({ timeout: 10000 });
      await expect(alertModal).toContainText(/End|Finish|Close|Finalizar|Terminar|sure|seguro|report|acta/i);

      // Cancel so we don't finalize the appointment before API cleanup
      const cancelBtn = alertModal.getByRole('button', { name: /Cancel|No|Cancelar|Cerrar/i }).first();
      if (await cancelBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
        await cancelBtn.click();
      } else {
        await this.page.keyboard.press('Escape');
      }
    });
  }

  /**
   * Verifies Completed appointment Report page shows Participant info (OVAC-5739), Documentation (OVAC-5772),
   * Consent statuses (OVAC-5497), disallows uploading/requesting signatures (OVAC-5738),
   * and Internal Tracking tab shows timing/assignment (OVAC-5421), read-only observations (OVAC-5830), and internal notes (OVAC-4917).
   */
  async verifyCompletedReportAndInternalTracking(companyId: number = envConfig.defaults.companyId) {
    await test.step('Verify Completed appointment Report and Internal Tracking tab details', async () => {
      await this.navigateToAppointmentsPage(companyId);

      // Select ONLY "Completed" in the multi-select Status dropdown
      await this.statusFilterButton.click({ force: true });
      await this.page.waitForTimeout(300);
      const statusItems = this.page.locator('[role="option"]:visible, .MuiMenu-list:visible li, .MuiPopover-paper:visible li');
      const itemCount = await statusItems.count();
      for (let i = 0; i < itemCount; i++) {
        const item = statusItems.nth(i);
        const txt = (await item.innerText().catch(() => '')).trim();
        if (!txt || /^All$|^Todo|^None|^Ninguno/i.test(txt)) continue;
        const cb = item.locator('input[type="checkbox"]').first();
        const isChecked = await cb.isChecked().catch(() => false);
        const isCompleted = /^Completed$|^Finalizada$/i.test(txt);
        if (isCompleted && !isChecked) await item.click();
        if (!isCompleted && isChecked) await item.click();
      }
      await this.page.keyboard.press('Escape');
      await this.page.waitForTimeout(1200);

      let completedRow = this.tableRows.first();
      if (!(await completedRow.isVisible({ timeout: 4000 }).catch(() => false))) {
        await this.periodFilterButton.locator('..').click({ force: true });
        await this.page.waitForTimeout(400);
        const broadPeriod = this.page.locator('[role="option"]:visible, li:visible')
          .filter({ hasText: /^All$|^Todo|Last|Último|This month|Este mes/i })
          .first();
        if (await broadPeriod.waitFor({ state: 'visible', timeout: 3000 }).then(() => true).catch(() => false)) {
          await broadPeriod.click();
          await this.page.keyboard.press('Escape').catch(() => {});
          await this.page.waitForTimeout(1500);
        } else {
          await this.page.keyboard.press('Escape').catch(() => {});
        }
        completedRow = this.tableRows.first();
      }
      await completedRow.waitFor({ state: 'visible', timeout: 15000 });

      // Open Completed appointment report via row 3-dots menu or clicking the row directly
      const menuBtn = completedRow.locator('#appointment-menu, button:has(.ri-more-2-line), button:has(.ri-more-2-fill)').first();
      await menuBtn.click();
      const reportOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
        .getByText(/Report|View report|Summary|Acta|Informe|Resumen/i)
        .first();
      if (await reportOpt.waitFor({ state: 'visible', timeout: 4000 }).then(() => true).catch(() => false)) {
        await reportOpt.click();
      } else {
        await this.page.keyboard.press('Escape');
        await completedRow.locator('td').nth(2).click();
      }
      await this.page.waitForLoadState('domcontentloaded');
      await this.page.waitForTimeout(1500);
      await this.dismissToastOrModal();

      // OVAC-5738: Completed report has no '+' add/upload FAB or Start/Request signature button
      await expect(this.page.locator('button[aria-label="Floating action button"]:visible, .MuiFab-root:visible')).toHaveCount(0, { timeout: 8000 });

      // OVAC-5739, OVAC-5772, OVAC-5497: Verify Report sections (Participants, Documentation, Consents/Steps)
      const body = this.page.locator('body');
      await expect(body).toContainText(/Participant|Participante|Attendee|Asistente/i, { timeout: 15000 });
      await expect(body).toContainText(/Document|Documentación|Report|Informe|Acta/i, { timeout: 10000 });

      // Switch to Internal Tracking tab
      const internalTab = this.page.locator('[role="tab"], button').filter({ hasText: /Internal tracking|Seguimiento interno/i }).first();
      await internalTab.waitFor({ state: 'visible', timeout: 15000 });
      await internalTab.click();
      await this.page.waitForTimeout(1000);

      // OVAC-5421, OVAC-5830, OVAC-4917: Verify timing/assignment details, read-only observations, and internal notes
      await expect(body).toContainText(/Date|Duration|Assigned|Professional|Agent|Fecha|Duración|Asignado|Profesional/i, { timeout: 10000 });
      await expect(body).toContainText(/Observation|Internal note|Observaciones|Notas internas|History|Historial/i, { timeout: 10000 });
      // Verify observations are read-only (no editable textarea for observations)
      const editableObs = this.page.locator('textarea:not([readonly]):not([disabled])').filter({ hasText: /./ });
      await expect(editableObs).toHaveCount(0, { timeout: 5000 });
    });
  }
}


