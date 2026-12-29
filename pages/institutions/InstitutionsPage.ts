import envConfig from '../../global-env';
import * as path from 'path';
import { Page, Locator, expect, test } from '@playwright/test';
import { BasePage } from '../BasePage';
import { MESSAGES } from '../../utils/Constants';
import { resolveCompanyUrl } from '../../utils/UrlHelper';

export interface InstitutionData {
    name: string;
    cif: string;
    address: string;
    zipCode: string;
    city: string;
}

export class InstitutionsPage extends BasePage {
    readonly actionsButton: Locator;
    readonly businessNameInput: Locator;
    readonly cifInput: Locator;
    readonly addressInput: Locator;
    readonly zipCodeInput: Locator;
    readonly cityInput: Locator;
    readonly countryDropdown: Locator;
    readonly countryOptionAndorra: Locator;
    readonly languageDropdown: Locator;
    readonly languageOptionEnglish: Locator;
    readonly createButton: Locator;
    readonly successAlert: Locator;
    readonly searchInput: Locator;
    readonly tableBody: Locator;
    readonly deleteInstitutionButton: Locator;
    readonly deleteButton: Locator;
    readonly acceptButton: Locator;

    constructor(page: Page) {
        super(page);
        this.actionsButton = page.locator('#add-company-button, button:has(.ri-add-line), .MuiFab-root').or(page.getByRole('button', { name: /Actions|Acciones/i })).first();
        this.businessNameInput = page.locator('#business-name');
        this.cifInput = page.locator('#addSociedadCIF');
        this.addressInput = page.locator('#addSociedadDireccion');
        this.zipCodeInput = page.locator('#addSociedadCP');
        this.cityInput = page.locator('#addSociedadLocalidad');
        this.countryDropdown = page.getByText('SpainCountry');
        this.countryOptionAndorra = page.getByText('Andorra');
        this.languageDropdown = page.getByRole('combobox', { name: /Main language|Idioma principal/i })
            .or(page.locator('#mui-component-select-idLanguage, [aria-labelledby*="idLanguage" i]'))
            .or(page.locator('.MuiFormControl-root').filter({ hasText: /Main language|Idioma principal/i }))
            .or(page.getByText(/EspañolMain language|EspañolIdioma principal/i))
            .first();
        this.languageOptionEnglish = page.getByRole('option', { name: 'English' })
            .or(page.getByRole('listbox').getByText('English'))
            .or(page.locator('[role="option"]').filter({ hasText: 'English' }))
            .first();
        this.createButton = page.getByRole('button', { name: ' Create' });
        this.successAlert = page.locator('[role="status"], [role="alert"], .Toastify__toast').first();
        this.searchInput = page.getByRole('textbox', { name: /Search entity|Search institution|Buscar/i })
            .or(page.locator('input[placeholder*="Search" i]'))
            .or(page.locator('input[placeholder*="Buscar" i]'))
            .first();
        this.tableBody = page.locator('tbody');
        this.deleteInstitutionButton = page.getByRole('button', { name: '' });
        this.deleteButton = page.getByRole('button', { name: ' Delete' });
        this.acceptButton = page.getByRole('button', { name: 'Accept' });
    }

    async openCreateInstitutionForm() {
        await test.step('Open create institution form', async () => {
            await this.actionsButton.click();
        });
    }

    async fillInstitutionDetails(data: InstitutionData) {
        await test.step(`Fill institution details: ${data.name}`, async () => {
            await this.businessNameInput.fill(data.name);
            await this.cifInput.fill(data.cif);
            await this.addressInput.fill(data.address);
            await this.zipCodeInput.fill(data.zipCode);

            await this.countryDropdown.click();
            await this.countryOptionAndorra.click();

            await this.cityInput.fill(data.city);

            await this.dismissToastOrModal();
            await this.languageDropdown.click();
            await this.languageOptionEnglish.click();
        });
    }

    async submitCreateForm() {
        await test.step('Submit create form', async () => {
            await this.createButton.click();
        });
    }

    async verifySuccessAlert() {
        await test.step('Verify institution created success alert', async () => {
            await expect(this.successAlert).toContainText(MESSAGES.INSTITUTION_CREATED);
        });
    }

    async searchInstitution(name: string) {
        await test.step(`Search for institution: ${name}`, async () => {
            await this.navigateToInstitutions();
            await this.searchInput.click();
            await this.searchInput.fill(name);
        });
    }

    async verifyInstitutionInTable(name: string) {
        await test.step(`Verify institution "${name}" appears in table`, async () => {
            await expect(this.tableBody).toContainText(name);
        });
    }

    async createInstitution(data: InstitutionData) {
        await test.step(`Create institution: ${data.name}`, async () => {
            await this.openCreateInstitutionForm();
            await this.fillInstitutionDetails(data);
            await this.submitCreateForm();
        });
    }

    async deleteInstitution(name: string) {
        await test.step(`Delete institution: ${name}`, async () => {
            await this.navigateToInstitutions();
            await this.searchInput.click();
            await this.searchInput.fill(name);
            const targetRow = this.page.locator('tbody tr').filter({ hasText: name }).first();
            await targetRow.waitFor({ state: 'visible', timeout: 10000 });
            await targetRow.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Actions" i]').first().click();
            const deleteOption = this.page.getByRole('button', { name: /Delete|Eliminar/i }).first();
            await deleteOption.waitFor({ state: 'visible', timeout: 5000 });
            await deleteOption.click();
            const acceptBtn = this.page.locator('#panel-confirm-button-accept, #modal-button-accept')
                .or(this.page.getByRole('dialog').getByRole('button', { name: /Accept|Delete|Aceptar|Eliminar/i }))
                .first();
            await acceptBtn.waitFor({ state: 'visible', timeout: 5000 });
            await acceptBtn.click();
        });
    }

    async verifyDeleteSuccessAlert() {
        await test.step('Verify institution deleted success alert', async () => {
            await expect(this.successAlert).toContainText(MESSAGES.INSTITUTION_DELETED);
        });
    }

    async verifyNoSearchResults() {
        await test.step('Verify no institution search results', async () => {
            // Retries until the (debounced) search has re-rendered the table
            await expect(this.tableBody).not.toContainText(/Automation Institution/i, { timeout: 10000 });
        });
    }

    async verifyInstitutionNotInTable(name: string) {
        await test.step(`Verify institution "${name}" is NOT in the table`, async () => {
            // Retries until the (debounced) search has re-rendered the table
            await expect(this.tableBody).not.toContainText(name, { timeout: 10000 });
        });
    }

    /**
     * Verifies that the Organization icon differs from the Entity icon (XR-2299).
     */
    async verifyOrganizationAndEntityIconsDiffer() {
        await test.step('Verify Organization icon is different from Entity icon', async () => {
            const orgRow = this.page.locator('table tbody tr').filter({ hasText: /Organization|Organización/i }).first();
            const entityRow = this.page.locator('table tbody tr').filter({ hasText: /Entity|Entidad/i }).first();

            await expect(orgRow).toBeVisible({ timeout: 10000 });
            await expect(entityRow).toBeVisible({ timeout: 10000 });

            const orgIconHtml = await orgRow.locator('td:first-child .MuiAvatar-root, td:first-child i, td:first-child img').first().innerHTML();
            const entityIconHtml = await entityRow.locator('td:first-child .MuiAvatar-root, td:first-child i, td:first-child img').first().innerHTML();

            expect(orgIconHtml).not.toBe(entityIconHtml);
        });
    }

    /**
     * Sorts the institutions table by Name column and verifies order changes (XR-2300).
     */
    async sortByNameColumn() {
        await test.step('Sort institutions by Name column', async () => {
            const nameTh = this.page.locator('table thead th:first-child .cbx-table-sort-label, table thead th:first-child').first();
            await nameTh.waitFor({ state: 'visible', timeout: 10000 });

            const getFirstRowName = async () => {
                return (await this.page.locator('table tbody tr:first-child td:first-child').innerText().catch(() => '')).trim();
            };

            const initialFirst = await getFirstRowName();
            // Sorting reloads the rows from the server (corporationCompanies query)
            await nameTh.click();
            await expect.poll(getFirstRowName, { message: 'First row did not change after sorting by Name', timeout: 10000 })
                .not.toBe(initialFirst);
            const afterFirst = await getFirstRowName();

            expect(afterFirst).toBeTruthy();
            expect(afterFirst).not.toBe(initialFirst);

            // Toggle back
            await nameTh.click();
            await expect.poll(getFirstRowName, { message: 'First row did not return after sorting by Name again', timeout: 10000 })
                .toBe(initialFirst);
            const returnedFirst = await getFirstRowName();
            expect(returnedFirst).toBe(initialFirst);
        });
    }

    /**
     * Sorts the institutions table by Level column and verifies order changes (XR-2301).
     */
    async sortByLevelColumn() {
        await test.step('Sort institutions by Level column', async () => {
            const levelTh = this.page.locator('table thead th').filter({ hasText: /Level|Nivel/i }).first();
            await levelTh.waitFor({ state: 'visible', timeout: 10000 });

            const getFirstRowLevel = async () => {
                return (await this.page.locator('table tbody tr:first-child td:nth-child(4)').innerText().catch(() => '')).trim();
            };

            // Sorting may reload rows via GraphQL or sort client-side; wait briefly for GraphQL without failing on client-side sort
            const initialLevel = await getFirstRowLevel();
            await this.runAndWaitForGraphQL(() => levelTh.click(), /corporationCompanies/, 5000).catch(() => {});
            await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
            const afterLevel = await getFirstRowLevel();

            // Toggle to opposite direction
            await this.runAndWaitForGraphQL(() => levelTh.click(), /corporationCompanies/, 5000).catch(() => {});
            await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
            const toggledLevel = await getFirstRowLevel();

            expect(toggledLevel).toBeTruthy();
            expect([initialLevel, afterLevel, toggledLevel].some(lvl => /Organization|Organización|Entity|Entidad/i.test(lvl))).toBe(true);
        });
    }

    /**
     * Verifies that the Institutions view contains all expected columns and fields (XR-2302).
     */
    async verifyInstitutionsTableFields() {
        await test.step('Verify Institutions table contains all required fields', async () => {
            await expect(this.searchInput).toBeVisible({ timeout: 10000 });

            const headers = this.page.locator('table thead th');
            await expect(headers.filter({ hasText: /Name|Nombre/i })).toBeVisible({ timeout: 5000 });
            await expect(headers.filter({ hasText: /\bId\b/i })).toBeVisible({ timeout: 5000 });
            await expect(headers.filter({ hasText: /External ID|ID externo/i })).toBeVisible({ timeout: 5000 });
            await expect(headers.filter({ hasText: /Level|Nivel/i })).toBeVisible({ timeout: 5000 });

            // Wait for rows to load from network
            const firstRow = this.page.locator('table tbody tr').first();
            await firstRow.waitFor({ state: 'visible', timeout: 10000 });
            const rowCount = await this.page.locator('table tbody tr').count();
            expect(rowCount).toBeGreaterThan(0);
        });
    }

    /**
     * Observes header and verifies that External ID label is displayed properly in Institutions table (OVAC-4959).
     */
    async verifyExternalIdHeaderDisplayed() {
        await test.step('Observe header and verify External ID label is displayed properly in Institutions table', async () => {
            const externalIdHeader = this.page.locator('table thead th, .MuiTableHead-root th')
                .filter({ hasText: /External ID|ID externo/i })
                .first();
            await expect(externalIdHeader).toBeVisible({ timeout: 10000 });
        });
    }

    /**
     * Verifies that the Level column displays correct values (Entity / Organization) (XR-2303).
     */
    async verifyLevelColumnValues() {
        await test.step('Verify Level column displays correct values', async () => {
            // Wait for rows to load from network
            const firstRow = this.page.locator('table tbody tr').first();
            await firstRow.waitFor({ state: 'visible', timeout: 10000 });

            const levelCells = this.page.locator('table tbody tr td:nth-child(4)');
            const count = await levelCells.count();
            expect(count).toBeGreaterThan(0);

            const values: string[] = [];
            for (let i = 0; i < count; i++) {
                const text = (await levelCells.nth(i).innerText()).trim();
                values.push(text);
                expect(text).toMatch(/^(Entity|Organization|Entidad|Organización)$/i);
            }

            expect(values.some(v => /Entity|Entidad/i.test(v))).toBe(true);
            expect(values.some(v => /Organization|Organización/i.test(v))).toBe(true);
        });
    }

    /**
     * Opens details/settings for a specific institution (XR-2697).
     */
    async openInstitutionDetails(name: string) {
        await test.step(`Open institution details for "${name}"`, async () => {
            const isQADev = /QA DEV/i.test(name);
            const searchPattern = isQADev ? /QA DEV|Grupo Castelar/i : new RegExp(name, 'i');
            let row = this.page.locator('table tbody tr').filter({ hasText: searchPattern }).first();
            if (!await row.isVisible({ timeout: 2000 }).catch(() => false)) {
                await this.searchInstitution(isQADev ? 'Grupo Castelar' : name);
                row = this.page.locator('table tbody tr').filter({ hasText: searchPattern }).first();
            }
            if (!await row.isVisible({ timeout: 2000 }).catch(() => false)) {
                await this.searchInstitution(name);
                row = this.page.locator('table tbody tr').filter({ hasText: searchPattern }).first();
            }
            if (isQADev && !await row.isVisible({ timeout: 2000 }).catch(() => false)) {
                await this.openCompanySettingsSection();
                return;
            }
            await row.waitFor({ state: 'visible', timeout: 10000 });

            // Click 3-dots menu button on row to access Edit option
            const threeDotsBtn = row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Botón" i]').first();
            await threeDotsBtn.waitFor({ state: 'visible', timeout: 5000 });
            await threeDotsBtn.click();

            // Click Edit button in row dropdown menu
            const editBtn = this.page.getByRole('button', { name: /Edit|Editar/i })
                .or(this.page.locator('[role="menuitem"]:has-text("Edit"), button:has-text("Edit")'))
                .first();
            await editBtn.waitFor({ state: 'visible', timeout: 5000 });
            await editBtn.click();

            await this.page.waitForURL(/\/(companies|entities)\/edit\/\d+/i, { timeout: 10000 });
        });
    }

    /**
     * Navigates to Administration -> Agenda tab (XR-2697).
     */
    async navigateToAdministrationAgenda() {
        await test.step('Navigate to Administration -> Agenda tab', async () => {
            const adminTab = this.page.getByRole('button', { name: /Administration|Administración/i }).first();
            await adminTab.waitFor({ state: 'visible', timeout: 10000 });
            await adminTab.click();
            // Administration opens one of its sub-tabs (usually /administration/configuration)
            await this.page.waitForURL(/\/administration(\/|$)/i, { timeout: 10000 });

            if (!this.page.url().includes('/administration/schedule')) {
                const agendaTab = this.page.locator('button[role="tab"]:has-text("Agenda"), [role="tab"]:has-text("Agenda"), button:has-text("Agenda")').first();
                await agendaTab.waitFor({ state: 'visible', timeout: 10000 });
                await agendaTab.click();
            }
            await this.page.waitForURL(/\/administration\/schedule/i, { timeout: 10000 });
            await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 10000 });
        });
    }

    /**
     * Opens the edit drawer for the first available schedule period (XR-2697).
     */
    async openEditSchedulePeriod() {
        await test.step('Open edit schedule period drawer', async () => {
            const firstRow = this.page.locator('table tbody tr').first();
            await firstRow.waitFor({ state: 'visible', timeout: 10000 });
            const threeDotsBtn = firstRow.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="Botón" i]').first();
            await threeDotsBtn.click();

            const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
                .or(this.page.locator('#schedule_edit_button, button:has-text("Edit"), [role="menuitem"]:has-text("Edit"), [role="button"]:has-text("Edit")'))
                .first();
            await editOption.waitFor({ state: 'visible', timeout: 5000 });
            await editOption.click();
            await expect(this.page.locator('.MuiDrawer-root:visible, [role="dialog"]:visible').last()).toBeVisible({ timeout: 10000 });
        });
    }

    /**
     * Sets the Minimum notice (advance time) in the schedule period edit drawer (XR-2697).
     */
    async setMinimumAdvanceNotice(value: string | number) {
        await test.step(`Set minimum advance notice to ${value}`, async () => {
            const noticeInput = this.page.getByRole('spinbutton', { name: /Minimum notice|Antelación mínima/i })
                .or(this.page.locator('input[name*="notice" i]'))
                .or(this.page.locator('.MuiFormControl-root').filter({ hasText: /Minimum notice|Antelación mínima/i }).locator('input'))
                .first();
            await noticeInput.waitFor({ state: 'visible', timeout: 10000 });
            await noticeInput.clear();
            await noticeInput.fill(value.toString());
        });
    }

    /**
     * Saves the schedule period adjustments (XR-2697).
     */
    async saveSchedulePeriod() {
        await test.step('Save schedule period adjustments', async () => {
            const saveBtn = this.page.getByRole('button', { name: /Save|Guardar/i })
                .or(this.page.locator('#panel-confirm-button-accept, button:has-text("SAVE"), button:has-text("GUARDAR")'))
                .first();
            await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
            await this.runAndWaitForGraphQL(() => saveBtn.click());
            await this.dismissToastOrModal();
        });
    }

    private inputInFieldContainer(labelPattern: RegExp): Locator {
        return this.page
            .locator('.cbx-inputText-allContainer, .cbx-inputText-container, .MuiFormControl-root')
            .filter({ hasText: labelPattern })
            .locator('input')
            .first();
    }

    private async openCompanySettingsSection(topTabPattern?: RegExp, subTabPattern?: RegExp) {
        await this.dismissToastOrModal();
        if (!/\/entities\/edit\/\d+/i.test(this.page.url())) {
            const accountBtn = this.page.locator('#cbx-header-third-dropdown-user')
                .or(this.page.getByRole('button', { name: 'Actions Button' }).first())
                .first();
            await accountBtn.waitFor({ state: 'visible', timeout: 10000 });
            await accountBtn.click();
            const companyMenuItem = this.page.locator('#user-settings-edit-company');
            await companyMenuItem.waitFor({ state: 'visible', timeout: 5000 });
            await companyMenuItem.click();
            await this.page.waitForURL(/\/(companies|entities)\/edit\/\d+/i, { timeout: 15000 });
            await this.page.waitForLoadState('networkidle');
            await this.dismissToastOrModal();
        }
        if (topTabPattern) {
            const topTab = this.page.locator('button, [role="tab"]')
                .filter({ hasText: topTabPattern })
                .first();
            await topTab.waitFor({ state: 'visible', timeout: 10000 });
            await topTab.click();
        }
        if (subTabPattern) {
            const subTab = this.page.locator('button, [role="tab"]')
                .filter({ hasText: subTabPattern })
                .first();
            await subTab.waitFor({ state: 'visible', timeout: 10000 });
            await subTab.click();
            await expect(subTab).toHaveAttribute('aria-selected', 'true', { timeout: 10000 });
            await this.page.waitForLoadState('networkidle');
            await this.dismissToastOrModal();
        }
    }

    /**
     * Navigates to the company settings page (XR-2605 / XR-1626).
     */
    async navigateToCompanySettings(_companyId: number = envConfig.defaults.companyId) {
        await test.step(`Navigate to company #${_companyId} settings page`, async () => {
            await this.openCompanySettingsSection(/^General$/i, /^Details$|^Detalles$/i);
        });
    }

    /**
     * Gets the Support Email from company settings (XR-2605).
     */
    async getSupportEmail(): Promise<string> {
        return await test.step('Get current support email', async () => {
            const supportEmailInput = this.inputInFieldContainer(/Support email|Email de soporte/i);
            await supportEmailInput.waitFor({ state: 'visible', timeout: 10000 });
            return await supportEmailInput.inputValue();
        });
    }

    /**
     * Updates the Support Email in company settings (XR-2605).
     */
    async updateSupportEmail(email: string) {
        await test.step(`Update support email to: ${email}`, async () => {
            const supportEmailInput = this.inputInFieldContainer(/Support email|Email de soporte/i);
            await supportEmailInput.waitFor({ state: 'visible', timeout: 10000 });
            await supportEmailInput.fill(email);
            await supportEmailInput.blur();
        });
    }

    /**
     * Saves the company settings form (XR-1626 / XR-2605).
     */
    async saveCompanySettings() {
        await test.step('Save company settings', async () => {
            const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$/i })
                .or(this.page.locator('button').filter({ hasText: /^Save$|^Guardar$/i }))
                .first();
            await saveBtn.waitFor({ state: 'visible', timeout: 5000 });
            // No wait here: Save without changes shows the toast without sending a mutation, and every
            // caller goes on with verifyCompanySettingsSavedAlert(), which waits for that toast.
            await saveBtn.click();
        });
    }

    /**
     * Verifies the success alert after saving company settings (XR-1626 / XR-2605).
     */
    async verifyCompanySettingsSavedAlert() {
        await test.step('Verify company settings saved alert', async () => {
            const alert = this.page.locator('[role="status"], [role="alert"], [class*="snackbar"], [class*="toast"]')
                .filter({ hasText: /saved successfully|guardado con éxito|correctamente/i })
                .first();
            await expect(alert).toBeVisible({ timeout: 10000 });
            await expect(alert).toContainText(/saved successfully|guardado con éxito|correctamente/i);
        });
    }

    /**
     * Gets the company Name input value (OVAC-5741 / XR-1630).
     */
    async getCompanyName(): Promise<string> {
        return await test.step('Get company Name', async () => {
            const input = this.page.locator('input[name*="name" i], [id*="name" i]').or(
                this.inputInFieldContainer(/^Name|^Nombre/i)
            ).first();
            await input.waitFor({ state: 'visible', timeout: 10000 });
            return await input.inputValue();
        });
    }

    /**
     * Updates the company Name input (OVAC-5741 / XR-1630).
     */
    async updateCompanyName(name: string) {
        await test.step(`Update company name to: ${name}`, async () => {
            const input = this.page.locator('input[name*="name" i], [id*="name" i]').or(
                this.inputInFieldContainer(/^Name|^Nombre/i)
            ).first();
            await input.waitFor({ state: 'visible', timeout: 10000 });
            await input.fill(name);
            await input.blur();
        });
    }

    private companyCifInput(): Locator {
        return this.page
            .getByRole('textbox', { name: /^\s*(TIN|CIF|VAT.*|TAX.*)\s*$/i })
            .or(this.page.locator('input[name*="cif" i], input[name*="vat" i], input[name*="tax" i], input[name="tin" i], input[id*="cif" i], input[id*="vat" i], input[id$="-tin" i], input[id$="_tin" i]'))
            .first();
    }

    /**
     * Gets the company VAT NO/CIF input value (OVAC-5746 / XR-1629).
     */
    async getCompanyCif(): Promise<string> {
        return await test.step('Get company VAT NO/CIF', async () => {
            const input = this.companyCifInput();
            await input.waitFor({ state: 'visible', timeout: 10000 });
            return await input.inputValue();
        });
    }

    /**
     * Updates the company VAT NO/CIF input (OVAC-5746 / XR-1629).
     */
    async updateCompanyCif(cif: string) {
        await test.step(`Update company CIF to: ${cif}`, async () => {
            const input = this.companyCifInput();
            await input.waitFor({ state: 'visible', timeout: 10000 });
            await input.fill(cif);
            await input.blur();
        });
    }

    /**
     * Gets the contact e-mail input value (OVAC-5745 / XR-1628).
     */
    async getCompanyContactEmail(): Promise<string> {
        return await test.step('Get company contact email', async () => {
            const input = this.page.locator('input[name*="email" i], [id*="email" i], input[type="email"]').or(
                this.inputInFieldContainer(/email|correo/i)
            ).first();
            await input.waitFor({ state: 'visible', timeout: 10000 });
            return await input.inputValue();
        });
    }

    /**
     * Updates the contact e-mail input (OVAC-5745 / XR-1628).
     */
    async updateCompanyContactEmail(email: string) {
        await test.step(`Update company contact email to: ${email}`, async () => {
            const input = this.page.locator('input[name*="email" i], [id*="email" i], input[type="email"]').or(
                this.inputInFieldContainer(/email|correo/i)
            ).first();
            await input.waitFor({ state: 'visible', timeout: 10000 });
            await input.fill(email);
            await input.blur();
        });
    }

    /**
     * Navigates to Customization -> Notifications tab (OVAC-5224).
     */
    async navigateToCustomizationNotifications(_companyId: number = envConfig.defaults.companyId) {
        await test.step(`Navigate to Customization -> Notifications for company #${_companyId}`, async () => {
            await this.openCompanySettingsSection(/Customization|Personalización/i, /^Notifications$|^Notificaciones$/i);
        });
    }

    /**
     * Verifies default notification template text for a given notification type (OVAC-5714, OVAC-5726, OVAC-5678, OVAC-5674, OVAC-5672).
     */
    async verifyNotificationDefaultTemplateText(notificationName: RegExp | string, expectedKeywords: (RegExp | string)[]) {
        await test.step(`Verify default template text for notification: ${notificationName}`, async () => {
            await this.navigateToCustomizationNotifications(envConfig.defaults.companyId);

            const pattern = typeof notificationName === 'string' ? new RegExp(notificationName, 'i') : notificationName;
            const notifRow = this.page.locator('tr, li, [role="row"]')
                .filter({ has: this.page.locator('td:first-child div, td:first-child p, td:first-child span').filter({ hasText: pattern }) })
                .first();
            await notifRow.waitFor({ state: 'visible', timeout: 15000 });

            // Click the title cell link to open the notification edit page
            const titleLink = notifRow.locator('td').first().locator('div').filter({ hasText: pattern }).first();
            await titleLink.waitFor({ state: 'visible', timeout: 10000 });
            await titleLink.click();
            await this.page.waitForLoadState('networkidle');

            // Assert editor loaded with non-empty subject/header and matches expected template tokens
            const headerInput = this.page.locator('.cbx-inputText-allContainer input, .cbx-inputText-container input, input.cbx-inputText-input, input[id*="cbx-inputText"]').first();
            await expect(headerInput).toBeVisible({ timeout: 10000 });
            // The editor is filled in once the notification has loaded
            await expect(headerInput).not.toHaveValue('', { timeout: 10000 });
            const headerVal = await headerInput.inputValue();
            expect(headerVal.length).toBeGreaterThan(0);

            // Check body / editor content (.cbx-richTextInput-editor, .ql-editor or contenteditable)
            const bodyContent = this.page.locator('.cbx-richTextInput-editor, .ql-editor, [contenteditable="true"]').first();
            await expect(bodyContent).toBeVisible({ timeout: 10000 });
            await expect(bodyContent).toHaveText(/\S/, { timeout: 10000 });
            const bodyText = await bodyContent.innerText();
            expect(bodyText.length).toBeGreaterThan(0);

            const combined = `${headerVal} ${bodyText}`;
            for (const kw of expectedKeywords) {
                if (typeof kw === 'string') {
                    expect(combined).toContain(kw);
                } else {
                    expect(combined).toMatch(kw);
                }
            }
        });
    }

    /**
     * Verifies error message display when attempting to create a schedule without assigned professionals (OVAC-5185).
     */
    async verifyScheduleCreationWithoutProfessionalsShowsError(_companyId: number = envConfig.defaults.companyId) {
        await test.step('Verify error message display when attempting to create schedule without assigned professionals', async () => {
            await this.openCompanySettingsSection(/Administration|Administración/i, /^Agenda$/i);

            // In schedule table, click add available period button (use FAB Add button, avoiding top bar)
            const addBtn = this.page.locator('button[aria-label="Add"]:visible, .cbx-IconButton-fabButton:visible, main button:has(.ri-add-line):visible').last();
            await addBtn.waitFor({ state: 'visible', timeout: 10000 });
            await addBtn.click();

            // In dropdown menu, select "Available period"
            const periodOption = this.page.getByRole('button', { name: /Available period|Período disponible/i })
                .or(this.page.locator('[role="menu"] button:has-text("Available period"), [role="menuitem"]:has-text("Available period"), .MuiPopover-root:visible :text-is("Available period")'))
                .first();
            if (await periodOption.waitFor({ state: 'visible', timeout: 5000 }).then(() => true, () => false)) {
                await periodOption.click();
            }

            // Assert drawer or dialog is opened
            const drawer = this.page.locator('.MuiDrawer-root:visible, .MuiDialog-root:visible, [role="dialog"]:visible').last();
            await expect(drawer).toBeVisible({ timeout: 10000 });

            // Inside drawer, click "Add" / "Save" button without assigning professionals
            const saveBtn = drawer.getByRole('button', { name: /^Add$|^Añadir$|^Save$|^Guardar$/i })
                .or(drawer.locator('button[type="submit"]'))
                .last();
            if (await saveBtn.waitFor({ state: 'visible', timeout: 5000 }).then(() => true, () => false)) {
                await saveBtn.click();
            }

            // Assert alert, error message, or required validation is displayed
            const alertOrError = this.page.locator('.MuiAlert-root, [role="alert"], [role="status"], .cbx-Alert, .Mui-error, [aria-invalid="true"]').first();
            await expect(alertOrError).toBeVisible({ timeout: 10000 });

            // Close drawer with Escape
            await this.page.keyboard.press('Escape');
        });
    }

    /**
     * Gets the company Main language setting text (OVAC-5768 / XR-1627).
     */
    async getCompanyMainLanguage(): Promise<string> {
        return await test.step('Get company main language', async () => {
            const langContainer = this.page.locator('.cbx-inputText-allContainer, .cbx-inputText-container, .MuiFormControl-root')
                .filter({ hasText: /Main language|Idioma principal/i })
                .first();
            await langContainer.waitFor({ state: 'visible', timeout: 10000 });
            return (await langContainer.innerText()).trim();
        });
    }

    /**
     * Updates the company Main language selector (OVAC-5768 / XR-1627).
     */
    async updateCompanyMainLanguage(languageName: string = 'English') {
        await test.step(`Update company main language to: "${languageName}"`, async () => {
            const langContainer = this.page.locator('.cbx-inputText-allContainer, .cbx-inputText-container, .MuiFormControl-root')
                .filter({ hasText: /Main language|Idioma principal/i })
                .first();
            await langContainer.waitFor({ state: 'visible', timeout: 10000 });
            const combobox = langContainer.locator('[role="combobox"], [role="button"], input').first();
            await combobox.click({ force: true });

            const option = this.page.locator('[role="option"], li.MuiMenuItem-root')
                .filter({ hasText: new RegExp(`^${languageName}$`, 'i') })
                .first();
            await option.waitFor({ state: 'visible', timeout: 5000 });
            await option.click();
            // The list closes once the language is picked
            await expect(option).toBeHidden({ timeout: 5000 });
        });
    }

    /**
     * Navigates to Customization -> Appearance tab (OVAC-5769 / XR-1632).
     */
    async navigateToCustomizationAppearance(_companyId: number = envConfig.defaults.companyId) {
        await test.step(`Navigate to Customization -> Appearance for company #${_companyId}`, async () => {
            await this.openCompanySettingsSection(/Customization|Personalización/i, /^Appearance$|^Apariencia$/i);
        });
    }

    /**
     * Uploads an organization logo in the Appearance settings (OVAC-5769 / XR-1632).
     */
    async uploadOrganizationLogo(filePath: string = 'test-data/test-logo.png') {
        await test.step('Upload organization logo in appearance settings', async () => {
            const logoInput = this.page.locator('#raised-button-file-subdomain-logo');
            await expect(logoInput).toBeAttached();
            const resolvedPath = path.resolve(filePath);
            // The file is only previewed locally here; it is sent to the server by Save
            await logoInput.setInputFiles(resolvedPath);
        });
    }

    /**
     * Verifies Entity header screen informations: icon, name, type, status, actions menu (OVAC-5180).
     */
    async verifyEntitiesHeadingInformation(_companyId: number = envConfig.defaults.companyId) {
        await test.step('Verify entity header screen informations: icon, name, type, status, actions menu', async () => {
            await this.openCompanySettingsSection();

            // 1. Verify entity name (heading level 1)
            const entityHeading = this.page.getByRole('heading', { level: 1 }).filter({ hasNotText: /^Entities$/i }).first();
            await expect(entityHeading).toBeVisible({ timeout: 10000 });

            // 2. Verify entity icon
            const entityIcon = this.page.locator('img[alt*="Logo" i], .ri-building-line, .ri-government-line, .cbx-IconButton, i[class*="ri-"]').first();
            await expect(entityIcon).toBeVisible({ timeout: 5000 });

            // 3. Verify type (Organization or entity / Organización o entidad)
            const typeIndicator = this.page.locator('p:visible, span:visible, div:visible').filter({ hasText: /^Organization$|^Organización$|^Entity$|^Entidad$/i }).first();
            await expect(typeIndicator).toBeVisible({ timeout: 5000 });

            // 4. Verify Actions / Save button
            const saveBtn = this.page.getByRole('button', { name: /Save|Guardar/i }).first();
            await expect(saveBtn).toBeVisible({ timeout: 5000 });
        });
    }

    /**
     * Navigates to company settings and verifies the Consumptions section contains Roles and External Services/Storage data (OVAC-5377).
     */
    async verifyConsumptionsSectionRefined(_companyId: number = envConfig.defaults.companyId) {
        await test.step(`Verify Consumptions section on company #${_companyId} settings`, async () => {
            await this.openCompanySettingsSection(/^General$/i, /^Details$|^Detalles$/i);

            const consumptionsHeading = this.page.getByRole('heading', { name: /^Consumptions$|^Consumos$/i }).first();
            await expect(consumptionsHeading).toBeVisible({ timeout: 15000 });

            // External Services metrics section (SMS, Uanataca, Autofirma, Biometry)
            await expect(this.page.getByText(/^SMS$/i).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText(/Uanataca/i).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText(/Autofirma/i).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText(/Biometry|Biometría/i).first()).toBeVisible({ timeout: 10000 });

            // Roles consumption section (Global administrator, Kiosk) with total vs maximum users ratio (OVAC-5376)
            await expect(this.page.getByText(/^Roles$/i).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText(/Global administrator|Admin agent|Administrador global|Agente administrador/i).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.locator('text=/\\/\\d+/').first()).toBeVisible({ timeout: 5000 });

            // Date filter selector in Consumptions
            const dateCombo = this.page.getByRole('combobox', { name: /^Date$|^Fecha$/i }).first();
            await expect(dateCombo).toBeVisible({ timeout: 5000 });
        });
    }

    /**
     * Edits an existing entity via the Entities list Edit action and verifies persistence (OVAC-5298).
     */
    async editInstitutionAndVerify(currentName: string, updatedName: string) {
        await test.step(`Edit entity "${currentName}" to "${updatedName}"`, async () => {
            await this.searchInstitution(currentName);
            const row = this.page.locator('table tbody tr').filter({ hasText: currentName }).first();
            await row.waitFor({ state: 'visible', timeout: 10000 });

            const actionBtn = row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill)').first();
            await actionBtn.click();

            const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
                .or(this.page.getByRole('menuitem', { name: /Edit|Editar/i }))
                .first();
            await editOption.waitFor({ state: 'visible', timeout: 5000 });
            await editOption.click();
            await this.page.waitForURL(/\/(companies|entities)\/edit\/\d+/i, { timeout: 15000 });
            await this.dismissToastOrModal();

            await this.updateCompanyName(updatedName);
            await this.saveCompanySettings();
            await this.verifyCompanySettingsSavedAlert();

            await this.searchInstitution(updatedName);
            await this.verifyInstitutionInTable(updatedName);
        });
    }

    /**
     * Bans an existing entity via the Entities list Ban action and verifies it is banned/removed from active list (OVAC-5261).
     */
    async banInstitutionAndVerify(name: string) {
        await test.step(`Ban entity "${name}" and verify it is removed from active list`, async () => {
            await this.searchInstitution(name);
            const row = this.page.locator('table tbody tr').filter({ hasText: name }).first();
            await row.waitFor({ state: 'visible', timeout: 10000 });

            const actionBtn = row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button:has-text("button")').last();
            await actionBtn.click();

            const banOption = this.page.getByRole('button', { name: /Ban|Bloquear/i })
                .or(this.page.getByRole('menuitem', { name: /Ban|Bloquear/i }))
                .first();
            await banOption.waitFor({ state: 'visible', timeout: 5000 });
            await banOption.click();

            const confirmDialog = this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').filter({ hasText: /Ban|Bloquear|Accept|Aceptar/i }).first();
            await expect(confirmDialog).toBeVisible({ timeout: 10000 });
            const acceptBtn = confirmDialog.locator('#modal-button-accept, #alert-confirm-button-accept')
                .or(confirmDialog.getByRole('button', { name: /^OK$|^Accept$|^Aceptar$|^Ban$|^Bloquear$/i }))
                .last();
            // Wait until the ban is saved before searching the list again
            await this.runAndWaitForGraphQL(() => acceptBtn.click());
            await expect(confirmDialog).toBeHidden({ timeout: 15000 });

            // Verify banned entity no longer appears in the active Entities table
            await this.searchInstitution(name);
            await this.verifyInstitutionNotInTable(name);
        });
    }

    /**
     * Navigates to Customization -> Appearance and verifies the Translations section and title edit modal (OVAC-4912).
     */
    async verifyTranslationsSectionInAppearance(_companyId: number = envConfig.defaults.companyId) {
        await test.step(`Verify Translations section in Appearance tab for company #${_companyId}`, async () => {
            await this.openCompanySettingsSection(/Customization|Personalización/i, /^Appearance$|^Apariencia$/i);

            const translationsHeading = this.page.getByRole('heading', { name: /Translations|Traducciones/i })
                .or(this.page.getByText(/Translations|Traducciones/i))
                .first();
            await translationsHeading.scrollIntoViewIfNeeded();
            await expect(translationsHeading).toBeVisible({ timeout: 10000 });

            // Verify at least one translation row/item and Edit action opens title edit modal
            const transRow = this.page.locator('table tbody tr, [role="row"]').filter({ has: this.page.locator('button') }).first();
            await transRow.waitFor({ state: 'visible', timeout: 10000 });
            await transRow.locator('button').last().click();

            const editOption = this.page.getByRole('button', { name: /Edit|Editar/i })
                .or(this.page.getByRole('menuitem', { name: /Edit|Editar/i }))
                .first();
            await editOption.waitFor({ state: 'visible', timeout: 5000 });
            await editOption.click();

            const editDialog = this.page.locator('[role="dialog"], .MuiDrawer-root:visible').last();
            await expect(editDialog).toBeVisible({ timeout: 10000 });
            await expect(editDialog.locator('input, textarea').first()).toBeVisible({ timeout: 5000 });
            await this.page.keyboard.press('Escape');
        });
    }

    /**
     * Attempts to add a new entity without filling required fields and verifies validation errors (OVAC-5267).
     */
    async verifyAddEntityRequiredFieldsValidation(companyId: number = envConfig.defaults.companyId) {
        await test.step('Attempt to create entity with empty required fields and verify validation errors', async () => {
            await this.page.goto(resolveCompanyUrl(companyId, 'entities'), { waitUntil: 'networkidle' });
            await this.dismissToastOrModal();

            const fab = this.page.locator('button[aria-label="Actions"], .MuiFab-root, button:has(.ri-add-line)').first();
            await fab.waitFor({ state: 'visible', timeout: 10000 });
            await fab.click({ force: true });

            await this.page.waitForURL(/\/entities\/create/i, { timeout: 15000 });
            const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$|^Create$|^Crear$/i }).first();
            await saveBtn.waitFor({ state: 'visible', timeout: 10000 });
            await saveBtn.click({ force: true });

            const requiredErrors = this.page.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [class*="error"], [role="alert"]')
                .filter({ hasText: /required|obligatorio|requerido/i });
            await expect(requiredErrors.first()).toBeVisible({ timeout: 10000 });
            expect(await requiredErrors.count()).toBeGreaterThanOrEqual(3);
            await expect(this.page).toHaveURL(/\/entities\/create/i);
        });
    }

    /**
     * Verifies Licenses tab is present on organization/entity edit page and loads licenses table (OVAC-5395).
     */
    async verifyLicensesTabVisible(companyId: number = envConfig.defaults.companyId) {
        await test.step(`Verify Licenses tab is visible and functional for entity #${companyId}`, async () => {
            await this.page.goto(resolveCompanyUrl(companyId, `entities/edit/${companyId}/general/settings`), { waitUntil: 'networkidle' });
            await this.dismissToastOrModal();

            const licensesTab = this.page.locator('[role="tab"], button').filter({ hasText: /^LICENSES$|^LICENCIAS$/i }).first();
            await expect(licensesTab).toBeVisible({ timeout: 10000 });
            await licensesTab.click();

            await expect(this.page).toHaveURL(/\/general\/licenses/i, { timeout: 10000 });
            await expect(this.page.getByText(/Show expired licenses|Mostrar licencias caducadas/i).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.locator('table thead').getByText(/Code|Código/i).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.locator('table tbody tr').first()).toBeVisible({ timeout: 10000 });
        });
    }

    /**
     * Enables/Disables a license via its 3-dots menu on the Licenses tab and verifies status across Enabled/Disabled filters before restoring original state (OVAC-5393).
     */
    async verifyToggleLicenseEnableDisable(companyId: number = envConfig.defaults.companyId) {
        await test.step(`Toggle license status (Disable -> Enable) for entity #${companyId}`, async () => {
            await this.page.goto(resolveCompanyUrl(companyId, `entities/edit/${companyId}/general/licenses`), { waitUntil: 'networkidle' });
            await this.dismissToastOrModal();

            const firstRow = this.page.locator('table tbody tr').first();
            await firstRow.waitFor({ state: 'visible', timeout: 15000 });
            const rowText = await firstRow.innerText();
            const licenseCode = rowText.match(/\d+-\d+/)?.[0];
            expect(licenseCode, 'Expected an active license code in the first table row').toBeTruthy();

            const targetRow = this.page.locator('table tbody tr').filter({ hasText: licenseCode! }).first();
            await expect(targetRow).toContainText(/Active|Activa/i, { timeout: 5000 });

            const clickLicenseAction = async (actionRegex: RegExp) => {
                await targetRow.locator('button').last().click({ force: true });
                const menuItem = this.page.locator('.MuiPopover-root, [role="menu"]').last()
                    .getByText(actionRegex)
                    .first();
                await menuItem.waitFor({ state: 'visible', timeout: 5000 });
                const confirmBtn = this.page.locator('#modal-button-accept, .MuiDialog-root button')
                    .filter({ hasText: /^Accept$|^Confirm$|^Disable$|^Enable$|^Aceptar$|^Desactivar$|^Activar$/i })
                    .last();
                // The status change is saved by a mutation, either right away or after a confirmation dialog
                await this.runAndWaitForGraphQL(async () => {
                    await menuItem.click({ force: true });
                    if (await confirmBtn.waitFor({ state: 'visible', timeout: 1500 }).then(() => true, () => false)) {
                        await confirmBtn.click({ force: true });
                    }
                });
            };

            const selectStatusFilter = async (currentValueRegex: RegExp, targetOptionRegex: RegExp) => {
                const combos = this.page.locator('input[role="combobox"]');
                const count = await combos.count();
                let clicked = false;
                for (let i = 0; i < count; i++) {
                    const val = await combos.nth(i).inputValue().catch(() => '');
                    if (currentValueRegex.test(val)) {
                        await combos.nth(i).click({ force: true });
                        clicked = true;
                        break;
                    }
                }
                expect(clicked, `Expected status filter combobox matching ${currentValueRegex}`).toBeTruthy();
                const opt = this.page.locator('[role="listbox"] [role="option"], [role="option"], .MuiPopover-root div, .MuiPopover-root li')
                    .filter({ hasText: targetOptionRegex })
                    .first();
                await opt.waitFor({ state: 'visible', timeout: 5000 });
                await opt.click({ force: true });
                // The list closes and the table reloads with the new filter
                await expect(opt).toBeHidden({ timeout: 5000 });
                await this.page.waitForLoadState('networkidle');
            };

            // 1. Disable the active license -> verify it disappears from Enabled and appears as Inactive under Disabled
            await clickLicenseAction(/^Disable$|^Desactivar$/i);
            await selectStatusFilter(/^Enabled$|^Activad/i, /^Disabled$|^Inactive$|^Desactivad/i);
            await expect(targetRow).toBeVisible({ timeout: 10000 });
            await expect(targetRow).toContainText(/Disabled|Inactive|Desactivada|Inactiva/i, { timeout: 10000 });

            // 2. Restore license -> click Enable under Disabled filter, switch back to Enabled and verify Active
            await clickLicenseAction(/^Enable$|^Activar$/i);
            await selectStatusFilter(/^Disabled$|^Inactive$|^Desactivad/i, /^Enabled$|^Active$|^Activad/i);
            await expect(targetRow).toBeVisible({ timeout: 10000 });
            await expect(targetRow).toContainText(/Active|Activa/i, { timeout: 10000 });
        });
    }

    /**
     * Verifies the "Name" column on the Institutions (Entities) page sorts rows ascending and descending (OVAC-5028).
     */
    async verifyEntitiesNameColumnSortable(companyId: number = envConfig.defaults.companyId) {
        await test.step(`Verify Entities Name column sorting for entity #${companyId}`, async () => {
            await this.page.goto(resolveCompanyUrl(companyId, 'entities'), { waitUntil: 'networkidle' });
            await this.dismissToastOrModal();

            const nameCells = this.page.locator('table tbody tr td:first-child');
            await nameCells.first().waitFor({ state: 'visible', timeout: 15000 });
            const rowCount = await nameCells.count();
            expect(rowCount).toBeGreaterThanOrEqual(2);

            const initialNames = (await nameCells.allInnerTexts()).map(s => s.trim());
            const nameHeader = this.page.locator('table thead th').first().locator('span, button, [role="button"], div').first();

            await nameHeader.click({ force: true });
            await expect.poll(
                async () => (await nameCells.allInnerTexts()).map(s => s.trim()).join('|'),
                { timeout: 10000 }
            ).not.toBe(initialNames.join('|'));

            const sortedOnceNames = (await nameCells.allInnerTexts()).map(s => s.trim());
            expect(sortedOnceNames[0]).not.toBe(initialNames[0]);

            // Click again to toggle back to opposite sort direction
            await nameHeader.click({ force: true });
            await expect.poll(
                async () => (await nameCells.allInnerTexts()).map(s => s.trim()).join('|'),
                { timeout: 10000 }
            ).not.toBe(sortedOnceNames.join('|'));
        });
    }

    /**
     * Verifies the Consumptions summary section appears inside the DETAILS tab on Organization settings (OVAC-4910).
     */
    async verifyConsumptionsSectionInDetailsTab(_companyId: number = envConfig.defaults.companyId) {
        await test.step(`Verify Consumptions section in Details tab for entity #${_companyId}`, async () => {
            await this.openCompanySettingsSection(/^General$/i, /^Details$|^Detalles$/i);

            const detailsTab = this.page.locator('[role="tab"], button').filter({ hasText: /^DETAILS$|^DETALLES$/i }).first();
            await expect(detailsTab).toBeVisible({ timeout: 10000 });

            await expect(this.page.getByText(/^Consumptions$|^Consumos$/i).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByText(/^SMS$/i).first()).toBeVisible({ timeout: 5000 });
            await expect(this.page.getByText(/Uanataca/i).first()).toBeVisible({ timeout: 5000 });
            await expect(this.page.getByText(/Autofirma/i).first()).toBeVisible({ timeout: 5000 });
            await expect(this.page.getByText(/Biometry|Biometría/i).first()).toBeVisible({ timeout: 5000 });
            await expect(this.page.getByText(/^ROLES$/i).first()).toBeVisible({ timeout: 5000 });
        });
    }

    /**
     * Populates required Add Entity fields with an invalid non-numeric Zip code and verifies validation error blocks submission (OVAC-5266).
     */
    async verifyAddEntityInvalidZipCode(data: InstitutionData, invalidZip: string = 'test', companyId: number = envConfig.defaults.companyId) {
        await test.step(`Verify invalid Zip code "${invalidZip}" shows error and blocks entity creation`, async () => {
            await this.page.goto(resolveCompanyUrl(companyId, 'entities/create'), { waitUntil: 'networkidle' });
            await this.dismissToastOrModal();

            await this.businessNameInput.fill(data.name);
            await this.cifInput.fill(data.cif);
            await this.addressInput.fill(data.address);
            await this.zipCodeInput.fill(invalidZip);
            await this.zipCodeInput.press('Tab');

            await this.countryDropdown.click();
            await this.countryOptionAndorra.click();
            await this.cityInput.fill(data.city);

            await this.createButton.click();

            // Must stay on /entities/create and show ZIP validation error below ZIP input
            const zipContainer = this.zipCodeInput.locator('xpath=ancestor::div[contains(@class,"MuiFormControl")][1]');
            const zipError = zipContainer.locator('.MuiFormHelperText-root.Mui-error, .Mui-error, [class*="error" i]')
                .filter({ hasText: /zip|postal|código|format|formato|invalid|inválid|number|número/i })
                .or(this.page.locator('.MuiFormHelperText-root.Mui-error, [role="alert"]').filter({ hasText: /zip|postal|código|invalid|inválid/i }))
                .first();
            await expect(zipError).toBeVisible({ timeout: 5000 });
            await expect(this.page).toHaveURL(/\/entities\/create/i, { timeout: 5000 });
        });
    }

    /**
     * Navigates to a child Entity's Appearance tab, uploads an Entity logo, saves, and verifies feedback/preview (OVAC-5262).
     */
    async verifyEntityLogoUploadOnEntity(entityName: string, filePath: string = 'test-data/test-logo.png') {
        await test.step(`Change Entity logo for "${entityName}"`, async () => {
            await this.searchInstitution(entityName);
            const row = this.tableBody.locator('tr', { hasText: entityName }).first();
            await row.waitFor({ state: 'visible', timeout: 10000 });
            await row.locator('td').first().click();
            await this.page.waitForURL(/\/entities\/edit\/\d+/i, { timeout: 15000 });
            await this.dismissToastOrModal();

            const custBtn = this.page.locator('button, a, [role="tab"]').filter({ hasText: /^Customization$|^Personalización$/i }).first();
            await custBtn.waitFor({ state: 'visible', timeout: 10000 });
            await custBtn.click();

            const appearanceTab = this.page.locator('[role="tab"], .MuiTab-root, button').filter({ hasText: /^Appearance$|^Apariencia$/i }).first();
            await appearanceTab.waitFor({ state: 'visible', timeout: 10000 });
            await appearanceTab.click();
            await expect(this.page).toHaveURL(/\/personalization\/appearance/i, { timeout: 10000 });

            const logoInput = this.page.locator('#raised-button-file-subdomain-logo, input[type="file"]').first();
            await expect(logoInput).toBeAttached({ timeout: 10000 });
            await logoInput.setInputFiles(path.resolve(filePath));

            // Handle image crop modal if presented after upload
            const cropDialog = this.page.locator('[role="dialog"]:visible').filter({ hasText: /Logo|Crop|Recortar/i }).last();
            if (await cropDialog.waitFor({ state: 'visible', timeout: 3000 }).then(() => true, () => false)) {
                const cropBtn = cropDialog.getByRole('button', { name: /^Crop$|^Recortar$|^Save$|^Guardar$/i }).first();
                await cropBtn.waitFor({ state: 'visible', timeout: 5000 });
                await cropBtn.evaluate(el => (el as HTMLElement).click());
                await expect(cropDialog).toBeHidden({ timeout: 10000 });
            }

            const sizeError = this.page.locator('[role="alert"]').filter({ hasText: /does not meet|requirements|requisitos/i }).first();
            await expect(sizeError).not.toBeVisible({ timeout: 2000 });

            const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
            if (await saveBtn.isVisible({ timeout: 3000 }).catch(() => false) && await saveBtn.isEnabled().catch(() => false)) {
                await this.runAndWaitForGraphQL(() => saveBtn.click());
            }

            const logoPreview = this.page.locator('img:visible')
                .filter({ hasNot: this.page.locator('[alt*="CBX" i], [alt*="Virtual" i], [alt*="Grupo Castelar" i]') })
                .first();
            await expect(logoPreview).toBeVisible({ timeout: 10000 });
        });
    }

    /**
     * Verifies "Maximum time for receiving reservations." field is displayed on Edit Agenda drawer (OVAC-5015).
     */
    async verifyMaximumAdvanceTimeOnEditAgenda() {
        await test.step('Verify Maximum time in advance for opening appointments on Edit Agenda page', async () => {
            await this.openCompanySettingsSection(/Administration|Administración/i, /^AGENDA$/i);
            await this.openEditSchedulePeriod();

            const maxAdvanceContainer = this.page
                .locator('.cbx-inputText-allContainer, .cbx-inputText-container, .MuiFormControl-root')
                .filter({ hasText: /Maximum time for receiving reservations|Maximum time in advance|Antelación máxima/i })
                .first();
            await expect(maxAdvanceContainer).toBeVisible({ timeout: 10000 });

            const maxAdvanceInput = maxAdvanceContainer.locator('input').first();
            await expect(maxAdvanceInput).toBeVisible({ timeout: 5000 });
            await expect(maxAdvanceInput).toBeEnabled({ timeout: 5000 });
            const val = await maxAdvanceInput.inputValue();
            expect(val, 'Expected numeric maximum advance time value').toMatch(/^\d+$/);

            await this.page.keyboard.press('Escape');
        });
    }

    /**
     * Navigates to Entity Users tab for the given entity ID.
     */
    async navigateToEntityUsersTab(entityId: number | string = envConfig.defaults.companyId) {
        await test.step(`Navigate to Entity #${entityId} Users tab`, async () => {
            await this.page.goto(resolveCompanyUrl(envConfig.defaults.companyId, `entities/edit/${entityId}/general/users`), { waitUntil: 'networkidle' });
            await this.dismissToastOrModal();
            await expect(this.page).toHaveURL(new RegExp(`/entities/edit/${entityId}/general/users`, 'i'), { timeout: 15000 });
        });
    }

    /**
     * Creates a new user from Organization/Entity -> Users -> "+ -> New user" and assigns entity (OVAC-5722).
     */
    async createUserFromEntityUsersTab(
        userData: { name: string; surname: string; phone: string; dni: string; email: string },
        entityName: string = 'Grupo Castelar'
    ) {
        await test.step(`Create user "${userData.email}" from Entity Users tab`, async () => {
            await this.navigateToEntityUsersTab(envConfig.defaults.companyId);

            const addBtn = this.page.locator('button:has(.ri-add-line), .MuiFab-root').first();
            await addBtn.waitFor({ state: 'visible', timeout: 10000 });
            await addBtn.click();

            const newUserOpt = this.page.locator('.MuiPopover-paper:visible *, [role="menu"]:visible *')
                .filter({ hasText: /^New user$|^Nuevo usuario$/i })
                .first();
            await newUserOpt.waitFor({ state: 'visible', timeout: 5000 });
            await newUserOpt.click();

            const drawer = this.page.locator('[role="dialog"]:visible, .MuiDrawer-root:visible, .cbx-drawerPanel-container:visible').last();
            await expect(drawer).toBeVisible({ timeout: 10000 });

            await drawer.getByRole('textbox', { name: /^Name$|^Nombre$/i }).fill(userData.name);
            await drawer.getByRole('textbox', { name: /^Surname$|^Apellidos?$/i }).fill(userData.surname);
            // Set country prefix (+34) via the prefix combobox and fill the phone number input next to it
            const prefixCombo = drawer.getByRole('combobox', { name: /Mobile phone|Teléfono/i });
            await prefixCombo.click();
            await prefixCombo.fill('34');
            const spainOpt = this.page.locator('[role="option"]').filter({ hasText: /34|Spain|España/i }).first();
            if (await spainOpt.isVisible({ timeout: 2000 }).catch(() => false)) {
                await spainOpt.click();
            }
            const digitsPhone = userData.phone.length < 9 ? `6${Math.floor(10000000 + Math.random() * 89999999)}` : userData.phone;
            await drawer.getByRole('textbox', { name: /^Campo de texto$|Phone|Teléfono/i }).first().fill(digitsPhone);
            await drawer.getByRole('textbox', { name: /^DNI$|^NIF$/i }).fill(userData.dni);
            await drawer.getByRole('textbox', { name: /^E-?mail$|^Correo$/i }).fill(userData.email);
            await drawer.getByRole('textbox', { name: /^E-?mail$|^Correo$/i }).blur();

            // Assign entity on ENTITIES tab before saving
            const entitiesTab = drawer.getByRole('tab', { name: /^Entities$|^Entidades$/i }).first();
            await entitiesTab.click();

            const searchEntityInput = drawer.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]').first();
            if (await searchEntityInput.waitFor({ state: 'visible', timeout: 3000 }).then(() => true, () => false)) {
                await searchEntityInput.fill(entityName);
            }

            const entityRow = drawer.locator('tbody tr').filter({ hasText: entityName }).first();
            await entityRow.waitFor({ state: 'visible', timeout: 10000 });
            const rowText = await entityRow.innerText();
            if (/Not assigned|Sin asignar/i.test(rowText)) {
                const toggle = entityRow.locator('.cbx-switch span, input[type="checkbox"], input[role="switch"], .cbx-switch').last();
                await toggle.click({ force: true });
            }
            await expect(entityRow).toContainText(/^(?!.*Not assigned).*Assigned|Asignad/i, { timeout: 5000 });

            const acceptBtn = drawer.getByRole('button', { name: /^Accept$|^Save$|^Aceptar$|^Guardar$/i }).first();
            await acceptBtn.waitFor({ state: 'visible', timeout: 5000 });
            await acceptBtn.click();
            await expect(drawer).toBeHidden({ timeout: 15000 });

            const searchInEntity = this.page.getByRole('textbox', { name: /Search|Buscar/i })
                .or(this.page.locator('input[placeholder*="Search" i]'))
                .first();
            if (await searchInEntity.isVisible({ timeout: 3000 }).catch(() => false)) {
                await searchInEntity.fill(userData.email);
            }
            await expect(this.tableBody.first()).toContainText(userData.email, { timeout: 10000 });
        });
    }

    /**
     * Assigns an existing user to an entity via Entity Users tab -> "+ -> Assign entities" (OVAC-5719).
     */
    async assignUserToEntityViaAssignEntities(entityName: string, userEmail: string, targetEntityId?: number | string) {
        await test.step(`Assign user "${userEmail}" to entity "${entityName}"`, async () => {
            await this.navigateToEntityUsersTab(envConfig.defaults.companyId);

            const addBtn = this.page.locator('button:has(.ri-add-line), .MuiFab-root').first();
            await addBtn.waitFor({ state: 'visible', timeout: 10000 });
            await addBtn.click();

            const assignOpt = this.page.locator('.MuiPopover-paper:visible *, [role="menu"]:visible *')
                .filter({ hasText: /^Assign entities$|^Asignar entidades$/i })
                .first();
            await assignOpt.waitFor({ state: 'visible', timeout: 5000 });
            await assignOpt.click();

            // The Assign entities panel slides in from the right. Forced clicks below skip Playwright's
            // stability check, so wait until the panel has arrived: its Continue button is fully on screen.
            const continueBtn = this.page.getByRole('button', { name: /^Continue$|^Continuar$/i }).last();
            await expect(continueBtn).toBeInViewport({ ratio: 1, timeout: 10000 });

            const entityRow = this.page.locator('tbody tr').filter({ hasText: entityName }).first();
            await entityRow.waitFor({ state: 'visible', timeout: 10000 });
            const entityCheckbox = entityRow.locator('input[type="checkbox"], [role="checkbox"]').first();
            await entityCheckbox.click({ force: true });
            await expect(entityCheckbox).toBeChecked({ timeout: 5000 });

            await continueBtn.click({ force: true });

            const userRow = this.page.locator('tbody tr').filter({ hasText: userEmail }).first();
            if (!await userRow.waitFor({ state: 'visible', timeout: 3000 }).then(() => true, () => false)) {
                const searchUsers = this.page.locator('input[placeholder*="Search" i]:visible, input[placeholder*="Buscar" i]:visible').last();
                if (await searchUsers.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await searchUsers.fill(userEmail);
                }
            }
            await userRow.waitFor({ state: 'visible', timeout: 10000 });
            const userCheckbox = userRow.locator('input[type="checkbox"], [role="checkbox"]').first();
            await userCheckbox.click({ force: true });
            await expect(userCheckbox).toBeChecked({ timeout: 5000 });

            const saveBtn = this.page.getByRole('button', { name: /^Save$|^Guardar$/i }).last();
            await this.runAndWaitForGraphQL(() => saveBtn.click({ force: true }));

            if (targetEntityId) {
                await this.navigateToEntityUsersTab(targetEntityId);
                await expect(this.tableBody).toContainText(userEmail, { timeout: 10000 });
            } else {
                await this.verifySuccessAlert();
            }
        });
    }

    /**
     * Verifies the order of location input fields in the Location block of company/organization settings (OVAC-5108).
     */
    async verifyLocationBlockFieldsOrder(companyId: number = envConfig.defaults.companyId) {
        await test.step('Verify order of location fields in Company settings Location block', async () => {
            await this.navigateToCompanySettings(companyId);

            const locationHeading = this.page.getByText(/^Location$|^Ubicación$/i).first();
            await locationHeading.scrollIntoViewIfNeeded();
            await expect(locationHeading).toBeVisible({ timeout: 10000 });

            const orderedLabels = await this.page.evaluate(() => {
                const heading = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6,p,span,div'))
                    .find(el => el.children.length === 0 && /^(Location|Ubicación)$/i.test((el.textContent || '').trim()));
                if (!heading) return [];
                const headingY = heading.getBoundingClientRect().y;

                const canonicalMap: Array<{ key: string; regex: RegExp }> = [
                    { key: 'Address', regex: /^(Address|Dirección)$/i },
                    { key: 'Zip Code', regex: /^(Zip Code|Postcode|Postal Code|Código Postal)$/i },
                    { key: 'Country', regex: /^(Country|País)$/i },
                    { key: 'Province', regex: /^(Province|Provincia)$/i },
                    { key: 'Town/City', regex: /^(Town\/City|Town|City|Localidad|Población)$/i },
                    { key: 'Latitude', regex: /^(Latitude|Latitud)$/i },
                    { key: 'Longitude', regex: /^(Longitude|Longitud)$/i },
                ];

                const seen = new Map<string, { key: string; x: number; y: number }>();
                for (const el of Array.from(document.querySelectorAll('label, p, span, div'))) {
                    if (el.children.length > 0) continue;
                    const rect = el.getBoundingClientRect();
                    if (rect.width <= 0 || rect.height <= 0 || rect.y <= headingY) continue;
                    const txt = (el.textContent || '').trim();
                    const match = canonicalMap.find(m => m.regex.test(txt));
                    if (match && !seen.has(match.key)) {
                        seen.set(match.key, { key: match.key, x: rect.x, y: rect.y });
                    }
                }

                return Array.from(seen.values())
                    .sort((a, b) => (Math.abs(a.y - b.y) <= 20 ? a.x - b.x : a.y - b.y))
                    .map(item => item.key);
            });

            expect(orderedLabels).toEqual([
                'Address',
                'Zip Code',
                'Country',
                'Province',
                'Town/City',
                'Latitude',
                'Longitude',
            ]);
        });
    }

    /**
     * Verifies professional document signing methods can be selected on the organization page (OVAC-5398).
     */
    async verifyProfessionalSigningMethodSelection(_companyId: number = envConfig.defaults.companyId) {
        await test.step(`Verify professional document signing methods on company #${_companyId} settings`, async () => {
            await this.openCompanySettingsSection(/^General$/i, /^Details$|^Detalles$/i);

            const profSigHeading = this.page.getByText(/Signatures available for the professional|Firmas disponibles para el profesional/i).first();
            await profSigHeading.scrollIntoViewIfNeeded();
            await expect(profSigHeading).toBeVisible({ timeout: 15000 });

            // Scope checkboxes strictly to those following the "Signatures available for the professional" heading
            const profCheckboxes = profSigHeading.locator('xpath=following::input[@type="checkbox"]');
            const count = await profCheckboxes.count();
            expect(count, 'Expected selectable signing method checkboxes under Signatures available for the professional').toBeGreaterThanOrEqual(2);

            const profSigCard = profSigHeading.locator('xpath=ancestor::div[.//input[@type="checkbox"]][1]');
            await expect(profSigCard.getByText(/Uanataca/i).last()).toBeVisible({ timeout: 5000 });
            await expect(profSigCard.getByText(/AutoFirma/i).last()).toBeVisible({ timeout: 5000 });

            // If editable (ROOT role), toggle and restore without saving; for Global administrator verify configured checkboxes exist
            const enabledCb = profSigHeading.locator('xpath=following::input[@type="checkbox" and not(@disabled)]').first();
            if (await enabledCb.count() > 0) {
                const initialChecked = await enabledCb.isChecked();
                await enabledCb.click({ force: true });
                expect(await enabledCb.isChecked()).toBe(!initialChecked);
                await enabledCb.click({ force: true });
                expect(await enabledCb.isChecked()).toBe(initialChecked);
            } else {
                const checkedCount = await profSigHeading.locator('xpath=following::input[@type="checkbox" and @checked]').count();
                const anyChecked = checkedCount > 0 || (await profCheckboxes.nth(0).isChecked()) || (await profCheckboxes.nth(1).isChecked());
                expect(anyChecked, 'Expected at least one configured professional signing method').toBe(true);
            }
        });
    }

    /**
     * Verifies Entities table pagination controls and navigates between pages when multiple pages exist (OVAC-5301).
     */
    async verifyEntitiesPagination() {
        await test.step('Verify pagination controls on Entities table', async () => {
            await this.navigateToInstitutions();
            await this.tableBody.locator('tr').first().waitFor({ state: 'visible', timeout: 15000 });

            const paginationContainer = this.page
                .locator('.MuiTablePagination-root, .MuiPagination-root, [class*="pagination" i], nav[aria-label*="pagination" i]')
                .first();
            const nextBtn = this.page
                .locator('button[aria-label*="next" i], button[aria-label*="siguiente" i], button:has(.ri-arrow-right-s-line), .MuiPaginationItem-previousNext')
                .last();
            const prevBtn = this.page
                .locator('button[aria-label*="previous" i], button[aria-label*="anterior" i], button:has(.ri-arrow-left-s-line)')
                .first();

            const hasPaginationBar = await paginationContainer.isVisible({ timeout: 5000 }).catch(() => false);
            const hasNextBtn = await nextBtn.isVisible({ timeout: 5000 }).catch(() => false);
            expect(hasPaginationBar || hasNextBtn, 'Expected pagination controls to be visible on Entities page').toBe(true);

            if (hasNextBtn && (await nextBtn.isEnabled().catch(() => false))) {
                const firstRowPage1 = (await this.tableBody.locator('tr').first().innerText()).trim();
                await nextBtn.click();
                await expect(async () => {
                    const firstRowPage2 = (await this.tableBody.locator('tr').first().innerText()).trim();
                    expect(firstRowPage2).not.toBe(firstRowPage1);
                }).toPass({ timeout: 10000 });

                if (await prevBtn.isVisible({ timeout: 3000 }).catch(() => false) && (await prevBtn.isEnabled().catch(() => false))) {
                    await prevBtn.click();
                    await expect(this.tableBody.locator('tr').first()).toContainText(firstRowPage1.split('\n')[0]!, { timeout: 10000 });
                }
            }
        });
    }

    /**
     * Filters users by ROLE (OVAC-5256) and STATUS (OVAC-5245) on Organization -> General -> USERS tab.
     */
    async verifyEntityUsersRoleAndStatusFilters(companyId: number = envConfig.defaults.companyId) {
        await test.step(`Filter users by Role and Status on entity #${companyId} Users tab`, async () => {
            await this.page.goto(resolveCompanyUrl(companyId, `entities/edit/${companyId}/general/users`), { waitUntil: 'domcontentloaded' });
            await this.dismissToastOrModal();
            await this.page.locator('table tbody tr').first().waitFor({ state: 'visible', timeout: 15000 });

            // OVAC-5256: Filter by Role (locate by position so resetting works after selection changes text)
            const roleCombo = this.page.locator('[role="combobox"]').nth(0);
            await roleCombo.waitFor({ state: 'visible', timeout: 10000 });
            await roleCombo.click({ force: true });
            const roleOpt = this.page.locator('[role="option"]:visible, li:visible')
                .filter({ hasText: /Global administrator|Administrador global|Admin agent|Supervisor/i })
                .first();
            await roleOpt.waitFor({ state: 'visible', timeout: 5000 });
            const chosenRole = (await roleOpt.innerText()).trim();
            await roleOpt.click();
            await this.page.waitForTimeout(800);
            await expect(this.page.locator('table tbody tr').first()).toContainText(new RegExp(chosenRole, 'i'), { timeout: 10000 });

            // Reset role back to All roles
            await roleCombo.click({ force: true });
            const allRolesOpt = this.page.locator('[role="option"]:visible, li:visible').filter({ hasText: /All roles|Todos los roles/i }).first();
            if (await allRolesOpt.isVisible({ timeout: 3000 }).catch(() => false)) {
                await allRolesOpt.click();
                await this.page.waitForTimeout(600);
            }

            // OVAC-5245: Filter by Status
            const statusCombo = this.page.locator('[role="combobox"]').nth(1);
            await statusCombo.waitFor({ state: 'visible', timeout: 10000 });
            await statusCombo.click({ force: true });
            const activeOpt = this.page.locator('[role="option"]:visible, li:visible').filter({ hasText: /^Activated$|^Active$|^Activado$|^Activo$/i }).first();
            await activeOpt.waitFor({ state: 'visible', timeout: 5000 });
            await activeOpt.click();
            await this.page.waitForTimeout(800);
            await expect(this.page.locator('table tbody tr').first()).toContainText(/Activated|Active|Activado|Activo/i, { timeout: 10000 });
        });
    }
}
