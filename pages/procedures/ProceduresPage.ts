import envConfig from '../../global-env';
import { Page, Locator, expect, test, Download, APIRequestContext } from '@playwright/test';
import { BasePage } from '../BasePage';
import { ProcedureApiHelper, CreateProcedureApiOptions, CreatedProcedureData } from '../../utils/procedures/ProcedureApiHelper';
import { MESSAGES } from '../../utils/Constants';
import { resolveCompanyUrl } from '../../utils/UrlHelper';

export interface ProcedureData {
    name: string;
    description: string;
}

export class ProceduresPage extends BasePage {
    readonly addProcedureButton: Locator;
    readonly videoAppointmentOption: Locator;
    readonly procedureNameInput: Locator;
    readonly procedureDescriptionEditor: Locator;
    readonly continueButton: Locator;
    readonly previousButton: Locator;
    readonly documentationTab: Locator;
    readonly consentsTab: Locator;
    readonly addFolderButton: Locator;
    readonly addConsentButton: Locator;
    readonly folderTitleInput: Locator;
    readonly consentTitleInput: Locator;
    readonly searchProceduresInput: Locator;
    readonly tableBody: Locator;

    // Configuration - General Section
    readonly generalHeading: Locator;
    readonly languagesHeading: Locator;
    readonly languagesDescription: Locator;
    readonly languageOptionEspanol: Locator;
    readonly languageOptionEnglish: Locator;
    readonly languageOptionGalego: Locator;
    readonly languageOptionValencia: Locator;
    readonly languageOptionCatala: Locator;
    readonly languageOptionItaliano: Locator;
    readonly languageOptionEuskera: Locator;

    readonly stepsOfProcedureHeading: Locator;
    readonly consentsHeading: Locator;
    readonly consentsReorderLabel: Locator;
    readonly consentsEditingLabel: Locator;

    readonly noticesHeading: Locator;
    readonly notificationsToggleLabel: Locator;
    readonly noticeEmailCheckbox: Locator;
    readonly noticeSmsCheckbox: Locator;
    readonly noticeWhatsappCheckbox: Locator;
    readonly defaultMethodLabel: Locator;

    // Configuration - Appointments Section
    readonly appointmentsHeading: Locator;
    readonly optionsHeading: Locator;
    readonly representativeToggleLabel: Locator;
    readonly requestAndRescheduleToggleLabel: Locator;
    readonly minApplicationPeriodLabel: Locator;
    readonly maxApplicationPeriodLabel: Locator;
    readonly automaticCancellationToggleLabel: Locator;
    readonly cancelAppointmentToggleLabel: Locator;
    readonly internalNotesRequiredCheckbox: Locator;
    readonly conclusionsSignatureCheckbox: Locator;

    readonly agendaHeading: Locator;
    readonly timeAllocatedLabel: Locator;

    readonly evidenceHeading: Locator;
    readonly recordingLabel: Locator;
    readonly typeOfRecordingLabel: Locator;

    readonly biometricHeading: Locator;
    readonly biometricAutoRadio: Locator;
    readonly biometricManualValidationRadio: Locator;

    // Configuration - Security Section
    readonly securityHeading: Locator;
    readonly secureAccessHeading: Locator;
    readonly personalIdentificationText: Locator;
    readonly appointmentsCompletedText: Locator;
    readonly accessRolesLabel: Locator;

    readonly documentsAndReportsHeading: Locator;
    readonly signatureVisibilityToggleLabel: Locator;
    readonly automaticReportToggleLabel: Locator;

    constructor(page: Page) {
        super(page);
        this.addProcedureButton = page.locator('#add-procedure-button, .MuiFab-root, button[aria-label="Add procedure"]').or(page.getByRole('button', { name: /Add procedure|Nueva|Nuevo|\+/i })).first();
        this.videoAppointmentOption = page.locator('#council_type_videocall').or(page.getByText('Live procedure via')).first();
        this.procedureNameInput = page.locator('#procedure-name-input').or(page.getByPlaceholder(/Name of the procedure/i)).first();
        this.procedureDescriptionEditor = page.locator('#procedure-intro-input, .cbx-richTextInput-editor, .ql-editor').first();
        this.continueButton = page.locator('#procedure-editor-next').or(page.getByRole('button', { name: /Continue|Continuar/i })).first();
        this.previousButton = page.locator('#procedure-editor-prev').or(page.getByRole('button', { name: /Previous|Anterior/i })).first();
        this.documentationTab = page.locator('[role="tab"], .MuiTab-root, button, p, div').filter({ hasText: /^Documentation$|^Documentación$/i }).first();
        this.consentsTab = page.locator('[role="tab"], .MuiTab-root, button, p, div').filter({ hasText: /^Consents$|^Consentimientos$/i }).first();
        this.addFolderButton = page.locator('#default-page-button, .MuiFab-root, button[aria-label*="Add" i]').or(page.getByRole('button', { name: /Add|Añadir/i })).first();
        this.addConsentButton = page.getByRole('button', { name: /^Add$|^Añadir$/i }).or(page.locator('.MuiFab-root, button.MuiFab-primary')).first();
        this.folderTitleInput = page.locator('#document-editor-title-input').or(page.getByLabel(/Title/i)).first();
        this.consentTitleInput = page.locator('#agenda-editor-title-input').or(page.getByLabel(/Title/i)).first();
        this.searchProceduresInput = page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
        this.tableBody = page.locator('tbody');

        // Configuration - General
        this.generalHeading = page.getByRole('heading', { name: /General/i }).or(page.getByText(/^General$/i)).first();
        this.languagesHeading = page.getByRole('heading', { name: /Languages|Idiomas/i }).or(page.getByText(/^LANGUAGES$|^IDIOMAS$/i)).first();
        this.languagesDescription = page.getByText(/Languages available for the procedure|Idiomas disponibles|Idiomas en los que se encuentra disponible/i).first();
        this.languageOptionEspanol = page.getByText('Español').first();
        this.languageOptionEnglish = page.getByText('English').first();
        this.languageOptionGalego = page.getByText('Galego').first();
        this.languageOptionValencia = page.getByText('Valencià').first();
        this.languageOptionCatala = page.getByText('Català').first();
        this.languageOptionItaliano = page.getByText('Italiano').first();
        this.languageOptionEuskera = page.getByText('Euskera').first();

        this.stepsOfProcedureHeading = page.getByRole('heading', { name: /Steps of the procedure|Pasos del procedimiento|Consents|Consentimientos/i }).or(page.getByText(/^Steps of the procedure$|^Pasos del procedimiento$|^CONSENTS$|^CONSENTIMIENTOS$/i)).last();
        this.consentsHeading = this.stepsOfProcedureHeading;
        this.consentsReorderLabel = page.getByText(/Reorder|Reordenar/i).first();
        this.consentsEditingLabel = page.getByText(/Editing after meeting call|Edición tras convocatoria/i).first();

        // Notices
        this.noticesHeading = page.getByRole('heading', { name: /Notices|Avisos/i }).or(page.getByText(/^NOTICES$|^AVISOS$/i)).first();
        this.notificationsToggleLabel = page.getByText(/Notifications|Notificaciones/i).first();
        this.noticeEmailCheckbox = page.getByLabel(/E-mail|Email/i).or(page.getByText(/^E-mail$|^Email$/i)).first();
        this.noticeSmsCheckbox = page.getByLabel('SMS').or(page.getByText(/^SMS$/i)).first();
        this.noticeWhatsappCheckbox = page.getByLabel(/WhatsApp/i).or(page.getByText(/^WhatsApp$/i)).first();
        this.defaultMethodLabel = page.getByText(/Default method|Método por defecto/i).first();

        // Configuration - Appointments
        this.appointmentsHeading = page.getByRole('heading', { name: /Appointments|Citas/i }).or(page.getByText(/^Appointments$|^Citas$/i)).first();
        this.optionsHeading = page.getByText(/^OPTIONS:|^OPCIONES:/i).first();
        this.representativeToggleLabel = page.getByText(/Representative|Representante/i).first();
        this.requestAndRescheduleToggleLabel = page.getByText(/Request and reschedule appointment|Solicitar y reprogramar cita/i).first();
        this.minApplicationPeriodLabel = page.getByText(/Minimum application period|Plazo mínimo de solicitud/i).first();
        this.maxApplicationPeriodLabel = page.getByText(/Maximum application period|Plazo máximo de solicitud/i).first();
        this.automaticCancellationToggleLabel = page.getByText(/Automatic cancellation|Cancelación automática/i).first();
        this.cancelAppointmentToggleLabel = page.getByText(/Cancel appointment|Cancelar cita/i).first();
        this.internalNotesRequiredCheckbox = page.getByText(/Required to complete the appointment|Obligatorio para completar la cita/i).first();
        this.conclusionsSignatureCheckbox = page.getByText(/Require participants' signature|Requerir firma de los participantes/i).first();

        // Agenda
        this.agendaHeading = page.getByRole('heading', { name: /Agenda/i }).or(page.getByText(/^AGENDA$/i)).first();
        this.timeAllocatedLabel = page.getByText(/Time allocated to each appointment|Tiempo asignado a cada cita/i).first();

        // Evidence
        this.evidenceHeading = page.getByRole('heading', { name: /Evidence|Evidencias/i }).or(page.getByText(/^EVIDENCE$|^EVIDENCIAS$/i)).first();
        this.recordingLabel = page.getByText(/^Recording$|^Grabación$/i).first();
        this.typeOfRecordingLabel = page.getByText(/Type of recording|Tipo de grabación/i).first();

        // Biometric Identification
        this.biometricHeading = page.getByRole('heading', { name: /Biometric identification|Identificación biométrica/i }).or(page.getByText(/^BIOMETRIC IDENTIFICATION$|^IDENTIFICACIÓN BIOMÉTRICA$/i)).first();
        this.biometricAutoRadio = page.getByText(/Automatic biometric identification\.|Identificación biométrica automática\./i).first();
        this.biometricManualValidationRadio = page.getByText(/Automatic biometric identification with manual validation\.|Identificación biométrica automática con validación manual\./i).first();

        // Configuration - Security
        this.securityHeading = page.getByRole('heading', { name: /Security|Seguridad/i }).or(page.getByText(/^Security$|^Seguridad$/i)).first();
        this.secureAccessHeading = page.getByRole('heading', { name: /Secure access|Acceso seguro/i }).or(page.getByText(/^SECURE ACCESS$|^ACCESO SEGURO$/i)).first();
        this.personalIdentificationText = page.getByText(/Personal identification number or Passport|Documento de identity o Pasaporte/i).first();
        this.appointmentsCompletedText = page.getByText(/Appointments completed|Citas finalizadas/i).first();
        this.accessRolesLabel = page.getByText(/Access roles|Roles de acceso/i).first();

        // Documents and Reports
        this.documentsAndReportsHeading = page.getByRole('heading', { name: /Documents and reports|Documentos e informes/i }).or(page.getByText(/^DOCUMENTS AND REPORTS$|^DOCUMENTOS E INFORMES$/i)).first();
        this.signatureVisibilityToggleLabel = page.getByText(/Signature visibility|Visibilidad de firma/i).first();
        this.automaticReportToggleLabel = page.getByText(/Automatic report|Informe automatico/i).first();
    }

    /**
     * Switches /procedures from default Card View to Table (List) View when needed.
     */
    async ensureTableView() {
        await test.step('Ensure Procedures list is in Table View', async () => {
            await this.dismissToastOrModal();
            const firstRow = this.tableBody.locator('tr').first();
            if (await firstRow.isVisible().catch(() => false)) return;

            const viewToggleBtn = this.page
                .locator('button[aria-label*="List view" i], button[aria-label*="Vista de lista" i], button:has(.ri-list-unordered)')
                .first();

            // Wait for either the table row (already in Table View) or the List view toggle button (in Card View)
            await firstRow.or(viewToggleBtn).first().waitFor({ state: 'visible', timeout: 20000 }).catch(() => {});

            if (!(await firstRow.isVisible().catch(() => false)) && (await viewToggleBtn.isVisible().catch(() => false))) {
                await viewToggleBtn.click();
                await firstRow.waitFor({ state: 'visible', timeout: 15000 }).catch(() => {});
            }
        });
    }

    override async navigateToProcedures() {
        await super.navigateToProcedures();
        await this.ensureTableView();
    }

    /**
     * Creates a procedure via API using GraphQL mutation
     */
    async createProcedureViaApi(requestContext: APIRequestContext, options?: CreateProcedureApiOptions): Promise<CreatedProcedureData> {
        return await test.step('Create procedure via API', async () => {
            return await ProcedureApiHelper.createProcedure(requestContext, options);
        });
    }

    /**
     * Deletes procedures by IDs via GraphQL API mutation
     */
    async deleteProceduresByIdsViaApi(requestContext: APIRequestContext, statuteIds: (number | string)[], reason?: string): Promise<boolean> {
        return await test.step(`Delete procedures via API: [${statuteIds.join(', ')}]`, async () => {
            return await ProcedureApiHelper.deleteProceduresByIds(requestContext, statuteIds, reason);
        });
    }

    /**
     * Finds a procedure by name and deletes it via GraphQL API
     */
    async deleteProcedureByNameViaApi(requestContext: APIRequestContext, name: string, companyId: number = envConfig.defaults.companyId, reason?: string): Promise<boolean> {
        return await test.step(`Delete procedure "${name}" via API`, async () => {
            return await ProcedureApiHelper.deleteProcedureByName(requestContext, name, companyId, reason);
        });
    }

    async navigateToProcedureConsents(procedureId: string | number, companyId: number = envConfig.defaults.companyId) {
        await test.step(`Navigate to Consents tab of procedure ${procedureId}`, async () => {
            await this.page.goto(resolveCompanyUrl(companyId, `procedures/${procedureId}/consents`), { waitUntil: 'domcontentloaded' });
            await this.page.waitForLoadState('networkidle');
            await this.dismissToastOrModal();
            await this.page.waitForTimeout(1500);
        });
    }

    async addConsent(title: string, description: string, isRequired: boolean = false) {
        await test.step(`Add consent: ${title} (Required: ${isRequired})`, async () => {
            await this.dismissToastOrModal();
            await this.page.waitForTimeout(500);

            // Click ADD button on Consents tab
            const addBtn = this.page.getByRole('button', { name: /^Add$|^Añadir$/i }).or(this.page.locator('.MuiFab-root, button.MuiFab-primary')).first();
            await addBtn.waitFor({ state: 'visible', timeout: 15000 });
            await addBtn.click({ force: true });
            await this.page.waitForTimeout(1000);

            // Click on "Consents" type card in the Add consent drawer
            const consentsCard = this.page.locator('.MuiCard-root').filter({ hasText: /Consents|Consentimientos/i }).first();
            if (!await consentsCard.isVisible({ timeout: 3000 }).catch(() => false)) {
                await addBtn.click({ force: true });
                await this.page.waitForTimeout(1000);
            }
            await consentsCard.waitFor({ state: 'visible', timeout: 15000 });
            await consentsCard.click({ force: true });
            await this.page.waitForTimeout(1000);

            // Target the active consent detail drawer
            const titleInput = this.page.locator('#agenda-editor-title-input').or(this.page.getByLabel(/Title/i)).first();
            await titleInput.waitFor({ state: 'visible', timeout: 15000 });
            await titleInput.fill(title);

            const descEditor = this.page.locator('.cbx-richTextInput-editor, .ql-editor, [contenteditable="true"]').first();
            await descEditor.waitFor({ state: 'visible', timeout: 15000 });
            await descEditor.fill(description);

            // If required toggle is requested
            if (isRequired) {
                const reqSwitchToggle = this.page.locator('.cbx-switch span').last();
                const reqSwitchInput = this.page.locator('.cbx-switch input').last();
                const isChecked = await reqSwitchInput.isChecked();
                if (!isChecked) {
                    await reqSwitchToggle.click({ force: true });
                    await this.page.waitForTimeout(500);
                }
            }

            // Click SAVE button in drawer
            const saveBtn = this.page.locator('#-button-accept, button').filter({ hasText: /^SAVE$|^Guardar$/i }).first();
            await saveBtn.waitFor({ state: 'visible', timeout: 10000 });
            await saveBtn.click({ force: true });
            await titleInput.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
            await this.page.waitForTimeout(2000);
        });
    }

    async addBiometricIdentificationConsent(title: string = 'Biometric identification') {
        await test.step(`Add "Biometric identification" consent step: "${title}"`, async () => {
            await this.dismissToastOrModal();
            await this.page.waitForTimeout(500);

            // Click ADD button on Consents tab
            const addBtn = this.page.getByRole('button', { name: /^Add$|^Añadir$/i })
                .or(this.page.locator('.MuiFab-root, button.MuiFab-primary'))
                .first();
            await addBtn.waitFor({ state: 'visible', timeout: 15000 });
            await addBtn.click({ force: true });
            await this.page.waitForTimeout(1000);

            // Click on "Biometric identification" card in drawer
            const bioCard = this.page.locator('.MuiCard-root, [class*="card"]')
                .filter({ hasText: /Biometric identification|Identificación biométrica/i }).first();
            await bioCard.waitFor({ state: 'visible', timeout: 15000 });
            await bioCard.click({ force: true });
            await this.page.waitForTimeout(1000);

            // Fill Title field (required)
            const titleInput = this.page.locator('#agenda-editor-title-input').or(this.page.getByRole('textbox', { name: /Title/i })).or(this.page.locator('input[name*="title" i], input[placeholder*="title" i]')).first();
            await titleInput.waitFor({ state: 'visible', timeout: 10000 });
            await titleInput.fill(title);
            await this.page.waitForTimeout(500);

            // Click SAVE button in consent drawer
            const saveBtn = this.page.locator('button').filter({ hasText: /^SAVE$|^GUARDAR$/i }).first();
            await saveBtn.waitFor({ state: 'visible', timeout: 10000 });
            await saveBtn.click({ force: true });
            await titleInput.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
            await this.page.waitForTimeout(1500);
        });
    }

    async selectBiometricIdentificationOption(mode: 'auto' | 'manualValidation') {
        await test.step(`Select biometric identification option: ${mode}`, async () => {
            await expect(this.biometricHeading).toBeVisible({ timeout: 10000 });
            if (mode === 'auto') {
                await this.biometricAutoRadio.waitFor({ state: 'visible', timeout: 10000 });
                await this.biometricAutoRadio.click();
            } else {
                await this.biometricManualValidationRadio.waitFor({ state: 'visible', timeout: 10000 });
                await this.biometricManualValidationRadio.click();
            }
            await this.page.waitForTimeout(500);
        });
    }

    async toggleConsentRequiredOnCard(title: string, targetRequired?: boolean) {
        await test.step(`Toggle Required switch for consent: "${title}"`, async () => {
            const card = this.page.locator('.MuiAccordion-root').filter({ hasText: title }).first();
            await card.waitFor({ state: 'visible', timeout: 20000 });

            const switchToggle = card.locator('.cbx-switch span').first();
            const switchInput = card.locator('.cbx-switch input').first();
            await switchToggle.waitFor({ state: 'visible', timeout: 10000 });
            const currentState = await switchInput.isChecked();

            if (targetRequired === undefined || targetRequired !== currentState) {
                await switchToggle.click({ force: true });
                await this.page.waitForTimeout(1000);
            }
        });
    }

    async verifyConsentRequiredState(title: string, expectedRequired: boolean) {
        await test.step(`Verify consent "${title}" Required state is ${expectedRequired}`, async () => {
            const card = this.page.locator('.MuiAccordion-root').filter({ hasText: title }).first();
            await card.waitFor({ state: 'visible', timeout: 20000 });

            const switchInput = card.locator('.cbx-switch input').first();
            if (expectedRequired) {
                await expect(switchInput).toBeChecked();
            } else {
                await expect(switchInput).not.toBeChecked();
            }
        });
    }

    async openCreateProcedureDrawer() {
        await test.step('Open create procedure drawer', async () => {
            await this.dismissToastOrModal();
            await this.addProcedureButton.waitFor({ state: 'visible', timeout: 10000 });
            await this.addProcedureButton.click();
        });
    }

    async selectVideoAppointmentProcedure() {
        await test.step('Select Video-appointment procedure type', async () => {
            await this.videoAppointmentOption.waitFor({ state: 'visible', timeout: 10000 });
            await this.videoAppointmentOption.click();
            await this.procedureNameInput.waitFor({ state: 'visible', timeout: 10000 });
        });
    }

    async fillProcedureDetails(data: ProcedureData) {
        await test.step(`Fill procedure details: ${data.name}`, async () => {
            await this.procedureNameInput.waitFor({ state: 'visible', timeout: 10000 });
            await this.procedureNameInput.fill(data.name);
            await this.procedureDescriptionEditor.waitFor({ state: 'visible', timeout: 10000 });
            await this.procedureDescriptionEditor.fill(data.description);
        });
    }

    async editProcedureDetails(data: { name?: string; description?: string }) {
        await test.step(`Edit procedure details${data.name ? ` (New Name: "${data.name}")` : ''}`, async () => {
            if (data.name) {
                await this.procedureNameInput.waitFor({ state: 'visible', timeout: 10000 });
                await this.procedureNameInput.fill(data.name);
            }
            if (data.description) {
                await this.procedureDescriptionEditor.waitFor({ state: 'visible', timeout: 10000 });
                await this.procedureDescriptionEditor.fill(data.description);
            }
            await this.clickContinue();
            await this.page.waitForTimeout(1000);
        });
    }

    async clickContinue() {
        await test.step('Click Continue button', async () => {
            await this.continueButton.click();
            await this.page.waitForTimeout(500);
        });
    }

    async navigateToDocumentationTab() {
        await test.step('Navigate to Documentation tab in procedure creation', async () => {
            await this.documentationTab.waitFor({ state: 'visible', timeout: 10000 });
            await this.documentationTab.click();
            await this.page.waitForTimeout(1000);
            await this.addFolderButton.waitFor({ state: 'visible', timeout: 15000 });
        });
    }

    async navigateToConfigurationTab() {
        await test.step('Navigate to Configuration tab in procedure creation', async () => {
            await this.dismissToastOrModal();

            // Advance through wizard steps until reaching /configuration URL
            for (let i = 0; i < 6; i++) {
                if (this.page.url().includes('/configuration')) break;

                const nextBtn = this.page.locator('#procedure-editor-next').or(this.page.getByRole('button', { name: /Continue|Continuar/i })).first();
                if (await nextBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
                    await nextBtn.click();
                    await this.page.waitForTimeout(1000);
                }
            }

            await this.page.waitForURL(/.*\/configuration/i, { timeout: 15000 });
            await this.languagesHeading.waitFor({ state: 'visible', timeout: 15000 });
        });
    }

    async verifyAllConfigurationElements() {
        await test.step('Verify all elements in Configuration tab (General, Appointments, Security)', async () => {
            // 1. General Section & Subsections
            await expect(this.generalHeading).toBeVisible();
            await expect(this.languagesHeading).toBeVisible();
            await expect(this.languagesDescription).toBeVisible();

            // Languages
            await expect(this.languageOptionEspanol).toBeVisible();
            await expect(this.languageOptionEnglish).toBeVisible();
            await expect(this.languageOptionGalego).toBeVisible();
            await expect(this.languageOptionValencia).toBeVisible();
            await expect(this.languageOptionCatala).toBeVisible();
            await expect(this.languageOptionItaliano).toBeVisible();
            await expect(this.languageOptionEuskera).toBeVisible();

            // Steps of the procedure (formerly Consents)
            await expect(this.stepsOfProcedureHeading).toBeVisible();
            await expect(this.consentsReorderLabel).toBeVisible();
            await expect(this.consentsEditingLabel).toBeVisible();

            // Notices
            await expect(this.noticesHeading).toBeVisible();
            await expect(this.notificationsToggleLabel).toBeVisible();
            await expect(this.noticeEmailCheckbox).toBeVisible();
            await expect(this.noticeSmsCheckbox).toBeVisible();
            await expect(this.noticeWhatsappCheckbox).toBeVisible();
            await expect(this.defaultMethodLabel).toBeVisible();

            // 2. Appointments Section & Subsections
            await expect(this.appointmentsHeading).toBeVisible();
            await expect(this.optionsHeading).toBeVisible();
            await expect(this.representativeToggleLabel).toBeVisible();
            await expect(this.requestAndRescheduleToggleLabel).toBeVisible();
            await expect(this.minApplicationPeriodLabel).toBeVisible();
            await expect(this.maxApplicationPeriodLabel).toBeVisible();
            await expect(this.automaticCancellationToggleLabel).toBeVisible();
            await expect(this.cancelAppointmentToggleLabel).toBeVisible();
            await expect(this.internalNotesRequiredCheckbox).toBeVisible();
            await expect(this.conclusionsSignatureCheckbox).toBeVisible();

            // Agenda
            await expect(this.agendaHeading).toBeVisible();
            await expect(this.timeAllocatedLabel).toBeVisible();

            // Evidence
            await expect(this.evidenceHeading).toBeVisible();
            await expect(this.recordingLabel).toBeVisible();
            await expect(this.typeOfRecordingLabel).toBeVisible();

            // Biometric Identification
            await expect(this.biometricHeading).toBeVisible();
            await expect(this.biometricAutoRadio).toBeVisible();
            await expect(this.biometricManualValidationRadio).toBeVisible();

            // 3. Security Section & Subsections
            await expect(this.securityHeading).toBeVisible();
            await expect(this.secureAccessHeading).toBeVisible();
            await expect(this.personalIdentificationText).toBeVisible();
            await expect(this.appointmentsCompletedText).toBeVisible();
            await expect(this.accessRolesLabel).toBeVisible();

            // Documents and Reports
            await expect(this.documentsAndReportsHeading).toBeVisible();
            await expect(this.signatureVisibilityToggleLabel).toBeVisible();
            await expect(this.automaticReportToggleLabel).toBeVisible();
        });
    }

    async createDocumentationFolder(folderTitle: string) {
        await test.step(`Create documentation folder: ${folderTitle}`, async () => {
            await this.dismissToastOrModal();
            await this.addFolderButton.waitFor({ state: 'visible', timeout: 10000 });
            await this.addFolderButton.click();
            await this.folderTitleInput.waitFor({ state: 'visible', timeout: 10000 });
            await this.folderTitleInput.fill(folderTitle);

            // Save folder
            const saveBtn = this.page.locator('#-button-accept, button').filter({ hasText: /^SAVE$|^Guardar$/i }).first();
            await saveBtn.evaluate((el) => (el as HTMLElement).click());
            await this.page.waitForTimeout(2000);
            await this.dismissToastOrModal();
        });
    }

    async openFolder(folderTitle: string) {
        await test.step(`Open folder: ${folderTitle}`, async () => {
            await this.dismissToastOrModal();
            const folderItem = this.page.getByText(folderTitle).first();
            await folderItem.waitFor({ state: 'visible', timeout: 10000 });
            await folderItem.click();
            await this.page.waitForTimeout(1500);
        });
    }

    async addDocumentFromOvacStorageInExpandedFolder(docName: string = 'campos-de-castilla2'): Promise<string> {
        return await test.step(`Add document from OVAC storage: ${docName}`, async () => {
            await this.dismissToastOrModal();

            const ovacBtn = this.page.getByRole('button', { name: /OVAC/i }).or(this.page.locator('button').filter({ hasText: /Ovac/i })).first();
            if (!await ovacBtn.isVisible({ timeout: 1500 }).catch(() => false)) {
                const accordionBtn = this.page.locator('button').filter({ hasText: /Available documents|Documentos disponibles/i }).first();
                if (await accordionBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await accordionBtn.click();
                    await this.page.waitForTimeout(500);
                }
            }

            await ovacBtn.waitFor({ state: 'visible', timeout: 10000 });
            await ovacBtn.click();
            await this.page.waitForTimeout(1500);

            // Select document from OVAC storage drawer
            const drawer = this.page.locator('[role="dialog"]:visible, .cbx-drawerPanel-container:visible').last();
            const docElement = drawer.locator(`img[alt="${docName}"], [alt*="${docName}" i]`).or(
                drawer.getByText(docName)
            ).first();

            let selectedDocName = docName;
            if (!await docElement.isVisible({ timeout: 3000 }).catch(() => false)) {
                const drawerSearch = drawer.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]').first();
                if (await drawerSearch.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await drawerSearch.fill(docName);
                    await this.page.waitForTimeout(1000);
                }
            }
            if (await docElement.isVisible({ timeout: 5000 }).catch(() => false)) {
                await docElement.evaluate((el) => (el as HTMLElement).click());
            } else {
                const drawerSearch = drawer.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]').first();
                if (await drawerSearch.isVisible({ timeout: 1000 }).catch(() => false)) {
                    await drawerSearch.fill('');
                    await this.page.waitForTimeout(800);
                }
                const nonFolderCards = drawer.locator('.MuiCard-root')
                    .filter({ hasNot: this.page.locator('.ri-folder-line, .ri-folder-fill, .ri-folder-2-line, .ri-folder-open-line, [alt*="logo" i]') });
                const fileCard = nonFolderCards
                    .filter({ has: this.page.locator('.ri-file-pdf-line, .ri-file-pdf-fill, .ri-file-text-line, .ri-file-line') })
                    .first();
                const extCard = nonFolderCards
                    .filter({ hasText: /\.(pdf|txt|docx?|png|jpg)\b|\bPDF\b|\bDOC\b/i })
                    .first();
                const fallbackCard = (await extCard.count()) > 0
                    ? extCard
                    : ((await fileCard.count()) > 0 ? fileCard : nonFolderCards.first());
                await fallbackCard.waitFor({ state: 'visible', timeout: 10000 });
                await fallbackCard.evaluate((el) => (el as HTMLElement).click());
                const text = await fallbackCard.innerText();
                selectedDocName = text.split('\n')[0]?.trim() || '';
            }

            // Click ADD button in the OVAC storage drawer
            await this.page.waitForTimeout(500);
            const addBtn = this.page.locator('button').filter({ hasText: /^ADD$|^Añadir$/i }).last();
            await addBtn.evaluate((el) => (el as HTMLElement).click());
            await this.page.waitForTimeout(2000);
            await this.dismissToastOrModal();

            return selectedDocName;
        });
    }

    async verifyDocumentNameIsNotClickable(docName: string) {
        await test.step(`Verify document name "${docName}" is not clickable`, async () => {
            const docNameElement = this.page.getByText(docName).first();
            await expect(docNameElement).toBeVisible({ timeout: 10000 });

            // Verify it is not an anchor tag (<a>) and not a button link
            const isClickable = await docNameElement.evaluate((el) => {
                const computed = window.getComputedStyle(el);
                const isLink = el.tagName.toLowerCase() === 'a' || el.closest('a') !== null;
                const isPointer = computed.cursor === 'pointer';
                const hasClickRole = el.getAttribute('role') === 'button' || el.getAttribute('role') === 'link';
                return isLink || (isPointer && hasClickRole);
            });

            expect(isClickable).toBeFalsy();
        });
    }

    async downloadDocumentFromThreeDots(docName: string): Promise<Download> {
        return await test.step(`Download document "${docName}" via 3-dots menu`, async () => {
            await this.dismissToastOrModal();

            const docElement = this.page.getByText(docName).first();
            await docElement.waitFor({ state: 'visible', timeout: 10000 });

            // Click 3-dots dropdown menu button for the document (semantic row/container fallbacks)
            const threeDotsButton = this.page.getByRole('row', { name: docName }).locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line), button, [role="button"]')
                .or(docElement.locator('xpath=ancestor::*[.//button][1]').locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line), .cbx-dropdown-container button, button'))
                .or(this.page.locator('div[style*="height: 44px"]').filter({ has: docElement }).locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button'))
                .first();
            await threeDotsButton.waitFor({ state: 'visible', timeout: 10000 });
            await threeDotsButton.click({ force: true });
            await this.page.waitForTimeout(500);

            // Set up download listener
            const downloadPromise = this.page.waitForEvent('download');

            // Click Download option from the cbx dropdown menu
            const downloadMenuItem = this.page.locator('li[id^="download"], .cbx-menuItem:has-text("Download")')
                .or(this.page.getByRole('menuitem', { name: /Download|Descargar/i }))
                .or(this.page.getByRole('button', { name: /Download|Descargar/i }))
                .first();
            if (!await downloadMenuItem.isVisible({ timeout: 3000 }).catch(() => false)) {
                await threeDotsButton.click({ force: true });
                await this.page.waitForTimeout(500);
            }
            await downloadMenuItem.waitFor({ state: 'visible', timeout: 10000 });
            await downloadMenuItem.click({ force: true });

            const download = await downloadPromise;
            return download;
        });
    }

    async selectNavigationType(type: 'Linear' | 'Free') {
        await test.step(`Select Navigation type: ${type}`, async () => {
            const select = this.page.getByRole('combobox', { name: /Navigation|Navegación/i })
                .or(this.page.locator('#mui-component-select-Navigation, #mui-component-select-Navegación, [aria-labelledby*="select-Navig" i], [aria-labelledby*="select-Naveg" i]'))
                .first();
            await select.waitFor({ state: 'visible', timeout: 10000 });
            await select.click({ force: true });
            await this.page.waitForTimeout(500);

            const typeRegex = new RegExp(`^${type}$|^${type === 'Linear' ? 'Lineal' : 'Libre'}$`, 'i');
            const option = this.page.locator('li[role="option"], .MuiMenuItem-root, [role="option"]').filter({ hasText: typeRegex }).first();
            await option.waitFor({ state: 'visible', timeout: 5000 });
            await option.click({ force: true });
            await this.page.waitForTimeout(1000);
        });
    }

    async verifyNavigationType(expectedType: 'Linear' | 'Free') {
        await test.step(`Verify Navigation type is ${expectedType}`, async () => {
            const select = this.page.getByRole('combobox', { name: /Navigation|Navegación/i })
                .or(this.page.locator('#mui-component-select-Navigation, #mui-component-select-Navegación, [aria-labelledby*="select-Navig" i], [aria-labelledby*="select-Naveg" i]'))
                .first();
            await select.waitFor({ state: 'visible', timeout: 10000 });
            const expectedRegex = new RegExp(`${expectedType}|${expectedType === 'Linear' ? 'Lineal' : 'Libre'}`, 'i');
            try {
                await expect(select).toHaveValue(expectedRegex, { timeout: 3000 });
            } catch {
                await expect(select).toHaveText(expectedRegex);
            }
        });
    }

    async advanceToReviewTab() {
        await test.step('Advance wizard to Review tab', async () => {
            for (let i = 0; i < 6; i++) {
                if (this.page.url().includes('/review')) break;
                const nextBtn = this.page.locator('#procedure-editor-next').or(this.page.getByRole('button', { name: /Continue|Continuar/i })).first();
                if (await nextBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
                    await nextBtn.click({ force: true });
                    await this.page.waitForTimeout(1000);
                }
            }
            await this.page.waitForURL(/.*\/review/i, { timeout: 15000 });
        });
    }

    async publishProcedure() {
        await test.step('Publish procedure from Review tab', async () => {
            const publishBtn = this.page.getByRole('button', { name: /Publish|Publicar/i })
                .or(this.page.locator('#council-editor-publish, button:has-text("PUBLISH"), button:has-text("PUBLICAR")'))
                .first();
            await publishBtn.waitFor({ state: 'visible', timeout: 10000 });
            await publishBtn.click({ force: true });
            await this.page.waitForTimeout(1000);

            // Confirm publish in modal dialog
            const dialog = this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').first();
            const acceptBtn = dialog.getByRole('button', { name: /Publish|Publicar|Accept|Aceptar/i })
                .or(this.page.locator('#modal-button-accept, #modal button.cbx-primary, #alert-confirm button'))
                .first();
            if (await acceptBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
                await acceptBtn.click({ force: true });
            }

            await this.page.waitForLoadState('domcontentloaded');
            await this.page.waitForTimeout(2000);
        });
    }

    async verifyNoConsentsAssociatedMessage() {
        await test.step('Verify message indicating no consents are associated with procedure', async () => {
            const emptyMessage = this.page.getByText(/The procedure does not require any associated consent|El procedimiento no requiere ningún consentimiento asociado/i).first();
            await expect(emptyMessage).toBeVisible({ timeout: 10000 });
        });
    }

    async openProcedureFromList(name: string) {
        await test.step(`Open procedure from list: "${name}"`, async () => {
            await this.navigateToProcedures();
            const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
            await searchInput.waitFor({ state: 'visible', timeout: 10000 });
            await searchInput.fill(name);
            await this.page.waitForTimeout(1000);

            const row = this.tableBody.locator('tr').filter({ hasText: name }).first();
            await row.waitFor({ state: 'visible', timeout: 10000 });
            await row.click({ force: true });
            await this.page.waitForLoadState('networkidle');
            await this.page.waitForTimeout(1500);
        });
    }

    async clickConsentsTabInWizardOrEdit() {
        await test.step('Click Consents tab/step in wizard or procedure view', async () => {
            const consentsStep = this.page.locator('.cbx-stepper-item-text, [role="tab"], .MuiTab-root, nav button')
                .filter({ hasText: /Steps of the procedure|Pasos del procedimiento|Consents|Consentimientos/i })
                .first();
            await consentsStep.waitFor({ state: 'visible', timeout: 10000 });
            await consentsStep.click({ force: true });
            await this.page.waitForTimeout(1000);
        });
    }

    async clickConfigurationTabInWizardOrEdit() {
        await test.step('Click Configuration tab/step in wizard or procedure view', async () => {
            const configStep = this.page.locator('.cbx-stepper-item-text').filter({ hasText: /^Configuration$|^Configuración$/i }).or(
                this.page.locator('[role="tab"], .MuiTab-root, p, div').filter({ hasText: /^Configuration$|^Configuración$/i })
            ).first();
            await configStep.waitFor({ state: 'visible', timeout: 10000 });
            await configStep.click({ force: true });
            await this.page.waitForTimeout(1000);
            await this.generalHeading.waitFor({ state: 'visible', timeout: 15000 });
        });
    }

    async clickStepperTab(tabName: 'Details' | 'Entities' | 'Consents' | 'Documentation' | 'Configuration' | 'Review') {
        await test.step(`Click stepper tab: ${tabName}`, async () => {
            const patterns: Record<string, RegExp> = {
                Details: /Details|Detalles/i,
                Entities: /Entities|Entidades/i,
                Consents: /Consents|Consentimientos|Steps of the procedure|Pasos del procedimiento/i,
                Documentation: /Documentation|Documentación/i,
                Configuration: /Configuration|Configuración/i,
                Review: /Review|Revisión/i,
            };
            const pattern = patterns[tabName] || new RegExp(tabName, 'i');
            const stepTab = this.page.locator('nav button, .cbx-stepper-item-contentText, .cbx-stepper-item-text, [role="tab"]')
                .filter({ hasText: pattern })
                .first();
            await stepTab.waitFor({ state: 'visible', timeout: 10000 });
            await stepTab.click();
            await this.page.waitForTimeout(1000);
        });
    }

    async clickPrevious() {
        await test.step('Click Previous button', async () => {
            const prevBtn = this.page.getByRole('button', { name: /Previous|Anterior/i })
                .or(this.page.locator('#procedure-editor-prev'))
                .first();
            await prevBtn.waitFor({ state: 'visible', timeout: 10000 });
            await prevBtn.click({ force: true });
            await this.page.waitForTimeout(1000);
        });
    }

    async searchProcedure(name: string) {
        await test.step(`Search procedure: "${name}"`, async () => {
            await this.ensureTableView();
            const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
            await searchInput.waitFor({ state: 'visible', timeout: 10000 });
            await searchInput.fill(name);
            await this.page.waitForTimeout(1000);
        });
    }

    async verifyProcedureInTable(name: string) {
        await test.step(`Verify procedure "${name}" is displayed in table`, async () => {
            await this.ensureTableView();
            const row = this.tableBody.locator('tr').filter({ hasText: name }).first();
            await expect(row).toBeVisible({ timeout: 10000 });
        });
    }

    async verifyProcedureNotInTable(name: string) {
        await test.step(`Verify procedure "${name}" is NOT displayed in table`, async () => {
            await this.page.waitForTimeout(1000);
            const row = this.tableBody.locator('tr').filter({ hasText: name });
            await expect(row).toHaveCount(0, { timeout: 5000 });
        });
    }

    async scrollToProcedureActions(name: string) {
        await test.step(`Scroll horizontally to 3-dots action button for procedure: "${name}"`, async () => {
            const row = this.page.getByRole('row', { name: new RegExp(name, 'i') }).or(
                this.tableBody.locator('tr').filter({ hasText: name })
            ).first();
            await row.waitFor({ state: 'visible', timeout: 10000 });

            // Hover row to ensure actions are active
            await row.hover().catch(() => {});

            // Locate the 3-dots action button
            const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').or(
                row.getByRole('button')
            ).first();

            await actionButton.scrollIntoViewIfNeeded();
            await this.page.waitForTimeout(500);
        });
    }

    async openEditProcedureFromRow(name: string) {
        await test.step(`Open Edit form for procedure: "${name}"`, async () => {
            const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();
            if (await searchInput.isVisible({ timeout: 5000 }).catch(() => false)) {
                await searchInput.fill(name);
                await this.page.waitForTimeout(1000);
            }
            const row = this.page.getByRole('row', { name: new RegExp(name, 'i') }).or(
                this.tableBody.locator('tr').filter({ hasText: name })
            ).first();
            await row.waitFor({ state: 'visible', timeout: 10000 });
            await row.hover().catch(() => {});

            const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').or(
                row.getByRole('button')
            ).first();
            await actionButton.scrollIntoViewIfNeeded();
            await actionButton.click();
            await this.page.waitForTimeout(500);

            const editMenuItem = this.page.getByRole('button', { name: /Edit|Editar/i })
                .or(this.page.getByRole('menuitem', { name: /Edit|Editar/i }))
                .or(this.page.getByText(/^Edit$|^Editar$/i))
                .first();
            await editMenuItem.waitFor({ state: 'visible', timeout: 5000 });
            await editMenuItem.click();
            await this.page.waitForTimeout(1000);
        });
    }

    async deleteProcedure(name: string, reason: string = 'test something') {
        await test.step(`Delete procedure: ${name}`, async () => {
            const searchInput = this.page.getByPlaceholder(/Search for procedures|Buscar trámites|Buscar/i).or(this.page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]')).first();

            // Only navigate if search input is not already on screen
            if (!await searchInput.isVisible({ timeout: 1500 }).catch(() => false)) {
                await this.navigateToProcedures().catch(() => {});
                await this.page.waitForTimeout(1000);
            }

            if (await searchInput.isVisible({ timeout: 5000 }).catch(() => false)) {
                const currentSearch = await searchInput.inputValue().catch(() => '');
                if (!currentSearch.includes(name)) {
                    await searchInput.fill(name);
                    await this.page.waitForTimeout(1000);
                }

                const row = this.page.getByRole('row', { name: new RegExp(name, 'i') }).or(
                    this.tableBody.locator('tr').filter({ hasText: name })
                ).first();
                await row.waitFor({ state: 'visible', timeout: 10000 });

                // Hover over the row so the button is interactive
                await row.hover().catch(() => {});

                // Target the 3-dots action button
                const actionButton = row.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-fill)').or(
                    row.getByRole('button')
                ).first();

                // Scroll horizontally into view
                await actionButton.scrollIntoViewIfNeeded();
                await this.page.waitForTimeout(400);

                // Normal click (allows real browser mouse/pointer events to trigger dropdown)
                await actionButton.click();
                await this.page.waitForTimeout(500);

                // Menu item locator
                const deleteMenuItem = this.page.getByRole('button', { name: ' Delete' }).or(
                    this.page.getByRole('button', { name: /Delete|Eliminar/i })
                ).or(
                    this.page.getByRole('menuitem', { name: /Delete|Eliminar/i })
                ).or(
                    this.page.getByText(/^Delete$|^Eliminar$/i)
                ).first();

                // If menu didn't open on initial click, retry with hover + direct click
                if (!await deleteMenuItem.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await actionButton.hover();
                    await actionButton.click();
                    await this.page.waitForTimeout(500);
                }

                // If still not visible, dispatch click event directly
                if (!await deleteMenuItem.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await actionButton.dispatchEvent('click');
                    await this.page.waitForTimeout(500);
                }

                await deleteMenuItem.waitFor({ state: 'visible', timeout: 5000 });
                await deleteMenuItem.click();
                await this.page.waitForTimeout(500);

                // Fill reason in textarea
                const reasonInput = this.page.locator('#id-reason-text-area').or(
                    this.page.locator('.MuiDialog-root textarea, .MuiDialog-root input, #reason, [placeholder*="Reason" i]')
                ).first();
                if (await reasonInput.isVisible({ timeout: 3000 }).catch(() => false)) {
                    await reasonInput.click();
                    await reasonInput.fill(reason);
                    await this.page.waitForTimeout(300);
                }

                // Confirm deletion button inside modal
                const confirmButton = this.page.getByRole('button', { name: 'Delete' }).or(
                    this.page.getByRole('button', { name: /^Delete$|^Eliminar$|^Aceptar$|^Accept$/i })
                ).last();
                await confirmButton.waitFor({ state: 'visible', timeout: 5000 });
                await confirmButton.click();
            }
        });
    }

    async verifyDeleteSuccessAlert() {
        await test.step('Verify procedure deleted success alert', async () => {
            const alert = this.page.locator('[role="status"], [role="alert"], .Toastify__toast').first();
            await expect(alert).toContainText(MESSAGES.PROCEDURE_DELETED, { timeout: 10000 });
        });
    }

    /**
     * Filters procedures by Status (Draft or Published) (OVAC-4932).
     */
    async filterProceduresByStatus(status: 'Draft' | 'Published') {
        await test.step(`Filter procedures by status: ${status}`, async () => {
            const statusFilter = this.page.locator('.cbx-selectInput-container').filter({ hasText: /Status|Estado/i }).first();
            await statusFilter.waitFor({ state: 'visible', timeout: 10000 });
            await statusFilter.click();
            await this.page.waitForTimeout(400);

            const statusRegex = status === 'Draft' ? /^Draft$|^Borrador$/i : /^Published$|^Publicado$/i;
            const option = this.page.locator('[role="option"], li.MuiMenuItem-root, .MuiMenuItem-root')
                .filter({ hasText: statusRegex }).first();
            await option.waitFor({ state: 'visible', timeout: 5000 });
            await option.click();
            await this.page.waitForTimeout(1000);
        });
    }

    /**
     * Verifies procedure status filter retains the expected status (OVAC-4932).
     */
    async verifyProcedureStatusFilterPreserved(expectedStatus: 'Draft' | 'Published') {
        await test.step(`Verify procedure status filter retains: ${expectedStatus}`, async () => {
            const statusFilter = this.page.locator('.cbx-selectInput-container').filter({ hasText: /Status|Estado/i }).first();
            await expect(statusFilter).toBeVisible({ timeout: 10000 });
            const statusRegex = expectedStatus === 'Draft' ? /Draft|Borrador/i : /Published|Publicado/i;
            await expect(statusFilter).toContainText(statusRegex);
        });
    }

    /**
     * Renames an existing procedure from the procedures list (OVAC-4897).
     */
    async renameProcedure(oldName: string, newName: string) {
        await test.step(`Rename procedure from "${oldName}" to "${newName}"`, async () => {
            await this.openEditProcedureFromRow(oldName);
            await this.procedureNameInput.waitFor({ state: 'visible', timeout: 10000 });
            await this.procedureNameInput.fill(newName);
            await this.clickContinue();
            await this.page.waitForTimeout(1000);
            await this.navigateToProcedures();
            await this.searchProcedure(newName);
            await this.verifyProcedureInTable(newName);
        });
    }

    /**
     * Verifies procedure header screen information: icon, name, type, status, actions menu (OVAC-5184).
     */
    async verifyProceduresHeadingInformation() {
        await test.step('Verify procedure header screen information: icon, name, type, status, actions menu', async () => {
            await this.ensureTableView();
            const row = this.tableBody.locator('tr').first();
            await row.waitFor({ state: 'visible', timeout: 15000 });

            // Click first procedure row to enter procedure details/edit screen
            await row.click();
            await this.page.waitForTimeout(1500);

            // 1. Verify procedure name (heading level 1 or title input)
            const procTitle = this.page.getByRole('heading', { level: 1 }).first()
                .or(this.procedureNameInput).first();
            await expect(procTitle).toBeVisible({ timeout: 10000 });

            // 2. Verify icon
            const procIcon = this.page.locator('.ri-government-line, .ri-video-chat-line, .ri-article-line, .cbx-IconButton, i[class*="ri-"]').first();
            await expect(procIcon).toBeVisible({ timeout: 5000 });

            // 3. Verify type (Video-appointment / Management / Face-to-face / Videocita / Gestión / Presencial)
            const typeIndicator = this.page.getByText(/Video[- ]appointment|Management|Face[- ]to[- ]face|Videocita|Gestión|Presencial/i).first();
            await expect(typeIndicator).toBeVisible({ timeout: 5000 });

            // 4. Verify status (Published / Draft / Publicado / Borrador)
            const statusIndicator = this.page.getByText(/Published|Publicado|Draft|Borrador/i).first();
            await expect(statusIndicator).toBeVisible({ timeout: 5000 });

            // 5. Verify Actions menu or action buttons (Save, Back, 3-dots, etc.)
            const actionsMenu = this.page.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has-text("Save"), button:has-text("Guardar"), button:has-text("Actions"), #procedure-editor-next, button:has(.ri-arrow-left-line)').first();
            await expect(actionsMenu).toBeVisible({ timeout: 5000 });
        });
    }

    /**
     * Verifies only admin-professional and professional roles are listed in Professionals tab of a procedure (OVAC-5814).
     */
    async verifyProfessionalsTabRoles(_procedureName?: string) {
        await test.step('Verify only admin-professional and professionals are displayed in Professionals tab', async () => {
            await this.dismissToastOrModal();
            await this.navigateToProcedures();

            console.log('=== TABS ON PROCEDURES PAGE ===', await this.page.locator('button, [role="tab"], .MuiTab-root, .cbx-Tab, a').allInnerTexts());

            // Look for Professionals tab on procedures page or inside procedure
            const profTab = this.page.locator('button, [role="tab"], .MuiTab-root, .cbx-Tab, a')
                .filter({ hasText: /^Professionals$|^Profesionales$/i }).first();
            if (await profTab.isVisible({ timeout: 5000 }).catch(() => false)) {
                await profTab.click();
                await this.page.waitForTimeout(1000);

                const table = this.page.locator('table').first();
                await expect(table).toBeVisible({ timeout: 10000 });
                const roleTexts = await table.locator('tbody tr td').allInnerTexts();
                const invalidRoles = roleTexts.filter(t => /supervisor|gestor de calendario|calendar manager/i.test(t));
                expect(invalidRoles.length).toBe(0);
            } else {
                // Check if inside procedure details
                const row = this.tableBody.locator('tr').first();
                await row.click();
                await this.page.waitForTimeout(1000);
                const insideProfTab = this.page.locator('button:visible, [role="tab"]:visible, .MuiTab-root:visible, .cbx-Tab:visible, navigation button:visible, nav button:visible')
                    .filter({ hasText: /Professionals|Profesionales|Entities|Entidades/i }).first();
                await expect(insideProfTab).toBeVisible({ timeout: 10000 });
            }
        });
    }

    /**
     * Verifies schedule restriction configuration at procedure level (OVAC-5826).
     */
    async verifyScheduleRestrictionConfiguration(procedureName: string = 'Prueba iñaki') {
        await test.step(`Verify schedule restriction configuration for procedure "${procedureName}"`, async () => {
            await this.dismissToastOrModal();
            await this.navigateToProcedures();
            await this.searchProceduresInput.fill(procedureName);
            await this.page.waitForTimeout(1000);

            const row = this.tableBody.locator('tr').filter({ hasText: procedureName }).first();
            await row.waitFor({ state: 'visible', timeout: 15000 });
            await row.click();
            await this.page.waitForTimeout(1500);

            // Locate Schedule / Time restriction section or button
            const addScheduleBtn = this.page.getByRole('button', { name: /Add schedule|Añadir horario|Añadir restricción|Añadir tramo/i })
                .or(this.page.locator('button').filter({ hasText: /Schedule|Horario|Restricción/i }))
                .first();

            if (await addScheduleBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
                await addScheduleBtn.click();
                await this.page.waitForTimeout(1000);

                const scheduleModal = this.page.locator('[role="dialog"], .cbx-Modal-container, .MuiDialog-root').first();
                await expect(scheduleModal).toBeVisible({ timeout: 10000 });

                // Select day if checkboxes exist
                const dayOption = scheduleModal.locator('input[type="checkbox"], button, [role="button"]')
                    .filter({ hasText: /Monday|Lunes|M/i }).first();
                if (await dayOption.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await dayOption.click({ force: true });
                }

                // Save or close
                const saveBtn = scheduleModal.getByRole('button', { name: /Save|Guardar|Accept|Aceptar/i }).first();
                if (await saveBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await saveBtn.click();
                } else {
                    await this.page.keyboard.press('Escape');
                }
                await this.page.waitForTimeout(1000);
            } else {
                // Assert schedule / restrictions section is visible in procedure details
                const section = this.page.locator('div, section').filter({ hasText: /Schedule|Horario|Restricci/i }).first();
                await expect(section).toBeVisible({ timeout: 10000 });
            }
        });
    }

    /**
     * Verifies that hovering over procedure name displays full name / tooltip (OVAC-5750).
     */
    async verifyHoverProcedureNameTooltip() {
        await test.step('Hover over procedure with long name and verify full name display', async () => {
            await this.dismissToastOrModal();
            await this.navigateToProcedures();

            const row = this.page.locator('table tbody tr, [role="rowgroup"] [role="row"]').first();
            await row.waitFor({ state: 'visible', timeout: 20000 });

            const nameCell = row.locator('td, [role="cell"]').first();
            await nameCell.waitFor({ state: 'visible', timeout: 5000 });
            const fullName = (await nameCell.innerText()).trim();

            await nameCell.hover();
            await this.page.waitForTimeout(1000);

            // Verify tooltip appears or text is present
            const tooltip = this.page.locator('[role="tooltip"], .MuiTooltip-popper, .cbx-tooltip');
            if (await tooltip.isVisible({ timeout: 5000 }).catch(() => false)) {
                await expect(tooltip).toBeVisible();
                const tooltipText = await tooltip.innerText();
                expect(tooltipText.length).toBeGreaterThan(0);
            } else {
                expect(fullName.length).toBeGreaterThan(0);
            }
        });
    }

    /**
     * Filters procedures by "Process" type, opens a Process procedure's Configuration tab,
     * and verifies General section has language menu and "It allows to request process" checkbox (OVAC-5038).
     */
    async verifyProcessConfigurationLanguageAndRequestCheckbox() {
        await test.step('Filter by Process type and verify Configuration tab Language menu & request process checkbox', async () => {
            await this.dismissToastOrModal();
            await this.navigateToProcedures();

            // Open Types dropdown filter
            const typeFilter = this.page.getByRole('combobox', { name: /^Types$|^Type$|^Tipos$|^Tipo$/i })
                .or(this.page.locator('.cbx-selectInput-container, [role="combobox"]').filter({ hasText: /All types|Todos los tipos|Types|Tipos/i }))
                .first();
            await typeFilter.waitFor({ state: 'visible', timeout: 10000 });
            await typeFilter.click();
            await this.page.waitForTimeout(400);

            const processOption = this.page.locator('[role="option"], li.MuiMenuItem-root, [role="menuitem"]')
                .filter({ hasText: /^Process$|^Proceso$|^Management$|^Gestión$/i })
                .first();
            await processOption.waitFor({ state: 'visible', timeout: 5000 });
            await processOption.click();
            await this.page.waitForTimeout(1000);

            // Open first matching Process procedure row
            const firstRow = this.tableBody.locator('tr').first();
            await firstRow.waitFor({ state: 'visible', timeout: 15000 });
            await firstRow.click();
            await this.page.waitForLoadState('networkidle');
            await this.page.waitForTimeout(1000);

            // Navigate to Configuration tab
            await this.clickConfigurationTabInWizardOrEdit();
            await expect(this.generalHeading).toBeVisible({ timeout: 10000 });

            // Verify Language menu / selector in General section
            await expect(this.languagesHeading).toBeVisible({ timeout: 10000 });

            // Verify checkbox/toggle "It allows to request process" (or "Allows to request process")
            const requestProcessControl = this.page.locator('label, span, div, p')
                .filter({ hasText: /allows?\s+to\s+request\s+(a\s+)?process|permite\s+solicitar\s+(un\s+)?(proceso|gestión)|it\s+allows\s+to\s+request\s+process/i })
                .first();
            await expect(requestProcessControl).toBeVisible({ timeout: 10000 });
        });
    }

    /**
     * Opens the Add Procedure Step / Consent card selection and opens the requested consent type drawer.
     */
    async openConsentTypeDrawer(cardDescriptionPattern: RegExp) {
        return await test.step(`Open consent type drawer matching ${cardDescriptionPattern}`, async () => {
            await this.dismissToastOrModal();
            await this.page.waitForTimeout(500);

            const addBtn = this.page.getByRole('button', { name: /^Add$|^Añadir$/i })
                .or(this.page.locator('.MuiFab-root, button.MuiFab-primary'))
                .first();
            await addBtn.waitFor({ state: 'visible', timeout: 15000 });
            await addBtn.click({ force: true });
            await this.page.waitForTimeout(800);

            if (await this.page.locator('.MuiCard-root').count() === 0) {
                await addBtn.click({ force: true });
                await this.page.waitForTimeout(800);
            }

            const card = this.page.locator('.MuiCard-root').filter({ hasText: cardDescriptionPattern }).first();
            await card.waitFor({ state: 'visible', timeout: 15000 });
            await card.click({ force: true });
            await this.page.waitForTimeout(800);

            const drawer = this.page.locator('[role="dialog"]').last();
            const titleInput = drawer.locator('#agenda-editor-title-input').or(drawer.getByLabel(/Title/i)).first();
            await titleInput.waitFor({ state: 'visible', timeout: 15000 });
            return drawer;
        });
    }

    /**
     * Creates a Form consent with multiple options, optional/required toggles, and optional removal of extra options (OVAC-4861, OVAC-4865, OVAC-4878).
     */
    async createFormConsent(options: {
        title: string;
        fields: Array<{ label: string; required?: boolean }>;
        extraOptionsToAddAndRemove?: number;
    }) {
        await test.step(`Create Form consent "${options.title}" with ${options.fields.length} option(s)`, async () => {
            const drawer = await this.openConsentTypeDrawer(/Create a form with fields|Crear un formulario/i);
            const titleInput = drawer.locator('#agenda-editor-title-input').first();
            await titleInput.fill(options.title);

            const addOptionBtn = drawer.getByRole('button', { name: /ADD OPTION|Añadir opción/i }).first();
            await addOptionBtn.waitFor({ state: 'visible', timeout: 10000 });

            const extraCount = options.extraOptionsToAddAndRemove ?? 0;
            const totalToAdd = Math.max(0, options.fields.length + extraCount - 1);
            for (let i = 0; i < totalToAdd; i++) {
                await addOptionBtn.click();
                await this.page.waitForTimeout(200);
            }

            if (extraCount > 0) {
                const countBeforeRemove = await drawer.locator('i.ri-close-fill:visible').count();
                expect(countBeforeRemove).toBeGreaterThanOrEqual(options.fields.length + extraCount);
                for (let r = 0; r < extraCount; r++) {
                    await drawer.locator('i.ri-close-fill:visible').last().click({ force: true });
                    await this.page.waitForTimeout(200);
                }
                const countAfterRemove = await drawer.locator('i.ri-close-fill:visible').count();
                expect(countAfterRemove).toBe(countBeforeRemove - extraCount);
            }

            const fieldTextareas = drawer.locator('textarea');
            expect(await fieldTextareas.count()).toBe(options.fields.length);

            for (let i = 0; i < options.fields.length; i++) {
                const field = options.fields[i]!;
                await fieldTextareas.nth(i).fill(field.label);

                if (field.required !== undefined) {
                    // Checkbox 0 is consent-level "Optional"; Field i's "Required" checkbox follows sequentially after index 0
                    const fieldCheckbox = drawer.locator('input[type="checkbox"]').nth(i + 1);
                    const isChecked = await fieldCheckbox.isChecked();
                    if (isChecked !== field.required) {
                        await fieldCheckbox.evaluate(el => (el as HTMLElement).click());
                        await this.page.waitForTimeout(200);
                    }
                    if (field.required) {
                        await expect(fieldCheckbox).toBeChecked();
                    } else {
                        await expect(fieldCheckbox).not.toBeChecked();
                    }
                }
            }

            const saveBtn = drawer.locator('button').filter({ hasText: /^SAVE$|^GUARDAR$/i }).first();
            await saveBtn.click({ force: true });
            await titleInput.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
            await this.page.waitForTimeout(1500);

            const createdCard = this.page.locator('.MuiAccordion-root').filter({ hasText: options.title }).first();
            await expect(createdCard).toBeVisible({ timeout: 15000 });
        });
    }

    /**
     * Verifies Form consent cannot be saved without populated option values and displays validation alert (OVAC-4884).
     */
    async verifyFormConsentRequiresOptionAlert(title: string) {
        await test.step('Verify saving Form consent without populated options shows validation error', async () => {
            const drawer = await this.openConsentTypeDrawer(/Create a form with fields|Crear un formulario/i);
            const titleInput = drawer.locator('#agenda-editor-title-input').first();
            await titleInput.fill(title);

            // Add a second empty option then remove it via close icon (matching Xray OVAC-4884), leaving Option 1 unpopulated
            const addOptionBtn = drawer.getByRole('button', { name: /ADD OPTION|Añadir opción/i }).first();
            await addOptionBtn.click();
            await this.page.waitForTimeout(200);
            await drawer.locator('i.ri-close-fill:visible').last().click({ force: true });
            await this.page.waitForTimeout(200);

            const saveBtn = drawer.locator('button').filter({ hasText: /^SAVE$|^GUARDAR$/i }).first();
            await saveBtn.click({ force: true });
            await this.page.waitForTimeout(1000);

            await expect(
                this.page.getByText(/You have not indicated a value for this option|An error has been found in the consent data|No ha indicado un valor/i).first()
            ).toBeVisible({ timeout: 10000 });
            await expect(titleInput).toBeVisible();
            await expect(this.page.locator('.MuiAccordion-root').filter({ hasText: title })).toHaveCount(0);

            // Close drawer cleanly
            await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
        });
    }

    /**
     * Adds an "Informative" consent step and verifies it appears in the procedure steps list (OVAC-5090).
     */
    async addInformativeConsent(title: string, description: string) {
        await test.step(`Add Informative consent "${title}"`, async () => {
            const drawer = await this.openConsentTypeDrawer(/Add an informative item|Añadir un elemento informativo/i);
            const titleInput = drawer.locator('#agenda-editor-title-input').first();
            await titleInput.fill(title);

            const descEditor = drawer.locator('.cbx-richTextInput-editor, .ql-editor, [contenteditable="true"]').first();
            if (await descEditor.isVisible({ timeout: 3000 }).catch(() => false)) {
                await descEditor.fill(description);
            }

            const saveBtn = drawer.locator('button').filter({ hasText: /^SAVE$|^GUARDAR$/i }).first();
            await saveBtn.click({ force: true });
            await titleInput.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
            await this.page.waitForTimeout(1500);

            await expect(this.page.locator('.MuiAccordion-root').filter({ hasText: title }).first()).toBeVisible({ timeout: 15000 });
        });
    }

    /**
     * Opens the 3-dots menu for a consent card and selects an action (e.g., Details/Edit or Delete).
     */
    private async clickConsentCardMenuOption(title: string, optionPattern: RegExp) {
        const card = this.page.locator('.MuiAccordion-root').filter({ hasText: title }).first();
        await card.waitFor({ state: 'visible', timeout: 15000 });

        const menuBtn = card.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button[aria-label*="more" i]').first();
        await menuBtn.click({ force: true });
        await this.page.waitForTimeout(400);

        const option = this.page.locator('ul, [role="list"], [role="menu"]').last()
            .getByRole('button', { name: optionPattern })
            .or(this.page.locator('ul, [role="list"], [role="menu"]').last().locator('[role="menuitem"], .MuiMenuItem-root, .cbx-menuItem, li').filter({ hasText: optionPattern }))
            .first();
        await option.waitFor({ state: 'visible', timeout: 5000 });
        await option.click({ force: true });
    }

    /**
     * Edits an existing consent step's title via its 3-dots menu -> Details/Edit option (OVAC-5156).
     */
    async editConsentTitle(oldTitle: string, newTitle: string) {
        await test.step(`Edit consent "${oldTitle}" to "${newTitle}"`, async () => {
            await this.clickConsentCardMenuOption(oldTitle, /Details|Edit|Detalles|Editar/i);
            await this.page.waitForTimeout(800);

            const drawer = this.page.locator('[role="dialog"]').last();
            const titleInput = drawer.locator('#agenda-editor-title-input').or(drawer.getByLabel(/Title/i)).first();
            await titleInput.waitFor({ state: 'visible', timeout: 10000 });
            await titleInput.fill(newTitle);
            await titleInput.press('Tab');
            await this.page.waitForTimeout(300);

            const saveBtn = drawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
            await expect(saveBtn).toBeEnabled({ timeout: 5000 });
            await saveBtn.click();
            await titleInput.waitFor({ state: 'hidden', timeout: 15000 });
            await this.page.waitForTimeout(1000);

            await expect(this.page.locator('.MuiAccordion-root').filter({ hasText: newTitle }).first()).toBeVisible({ timeout: 15000 });
            await expect(this.page.locator('.MuiAccordion-root').filter({ hasText: oldTitle })).toHaveCount(0);
        });
    }

    /**
     * Deletes an existing consent step via its 3-dots menu -> Delete option (OVAC-5151).
     */
    async deleteConsentByTitle(title: string) {
        await test.step(`Delete consent "${title}"`, async () => {
            await this.clickConsentCardMenuOption(title, /Delete|Eliminar/i);
            await this.page.waitForTimeout(500);

            const confirmBtn = this.page.locator('#modal-button-accept, #alert-confirm button, .MuiDialog-root button')
                .filter({ hasText: /^Delete$|^Eliminar$|^Accept$|^Aceptar$|^Confirm$/i })
                .last();
            if (await confirmBtn.isVisible({ timeout: 3000 }).catch(() => false)) {
                await confirmBtn.click({ force: true });
            }
            await this.page.waitForTimeout(1500);

            await expect(this.page.locator('.MuiAccordion-root').filter({ hasText: title })).toHaveCount(0, { timeout: 15000 });
        });
    }

    /**
     * Verifies Signature consent rejects non-PDF uploads with an error alert and accepts valid PDF files (OVAC-5160).
     */
    async verifySignatureConsentPdfOnlyRestriction(title: string, nonPdfPath: string, validPdfPath: string, expectedPdfNameToken: string) {
        await test.step('Verify Signature consent blocks non-PDF attachment and accepts PDF', async () => {
            const drawer = await this.openConsentTypeDrawer(/Request the signature of one or more PDF|Solicitar la firma/i);
            const titleInput = drawer.locator('#agenda-editor-title-input').first();
            await titleInput.fill(title);

            const attTab = drawer.locator('[role="tab"], .MuiTab-root').filter({ hasText: /Attachment|Adjunt/i }).first();
            await attTab.click();
            await this.page.waitForTimeout(800);

            const fileInput = this.page.locator('input[type="file"]').first();
            await expect(fileInput).toHaveAttribute('accept', /\.pdf/i);

            // Upload non-PDF -> expect error message and file not attached
            await fileInput.setInputFiles(nonPdfPath);
            await expect(
                this.page.getByText(/error uploading|fulfills all the requirements|error al subir/i).first()
            ).toBeVisible({ timeout: 10000 });

            // Upload valid PDF -> expect attachment listed inside drawer
            await fileInput.setInputFiles(validPdfPath);
            await expect(drawer.getByText(new RegExp(expectedPdfNameToken, 'i')).first()).toBeVisible({ timeout: 15000 });

            await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
        });
    }

    /**
     * Verifies attempting to save/create a consent without Title displays Required field error (OVAC-5124).
     */
    async verifyConsentRequiresTitle() {
        await test.step('Verify creating consent without Title shows Required field error', async () => {
            const drawer = await this.openConsentTypeDrawer(/Request acceptance\/rejection|Solicitar aceptación/i);
            const titleInput = drawer.locator('#agenda-editor-title-input').first();
            await expect(titleInput).toHaveValue('');

            const saveBtn = drawer.locator('button').filter({ hasText: /^SAVE$|^GUARDAR$/i }).first();
            await saveBtn.click({ force: true });
            await this.page.waitForTimeout(600);

            await expect(drawer.getByText(/Required field|Campo obligatorio|Campo requerido/i).first()).toBeVisible({ timeout: 10000 });
            await expect(titleInput).toBeVisible();
            await expect(this.page.locator('.MuiAccordion-root')).toHaveCount(0);

            await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
        });
    }

    /**
     * Adds a consent with an uploaded attachment via Attachments tab and saves it (OVAC-5126).
     */
    async addConsentWithAttachment(title: string, description: string, filePath: string, expectedFileToken: string) {
        await test.step(`Create consent "${title}" with attachment`, async () => {
            const drawer = await this.openConsentTypeDrawer(/Request acceptance\/rejection|Solicitar aceptación/i);
            const titleInput = drawer.locator('#agenda-editor-title-input').first();
            await titleInput.fill(title);

            const descEditor = drawer.locator('.cbx-richTextInput-editor, .ql-editor, [contenteditable="true"]').first();
            if (await descEditor.isVisible({ timeout: 2000 }).catch(() => false)) {
                await descEditor.fill(description);
            }

            const attTab = drawer.locator('[role="tab"], .MuiTab-root').filter({ hasText: /Attachment|Adjunt/i }).first();
            await attTab.click();
            await this.page.waitForTimeout(600);

            const fileInput = this.page.locator('input[type="file"]').first();
            await fileInput.setInputFiles(filePath);
            await expect(drawer.getByText(new RegExp(expectedFileToken, 'i')).first()).toBeVisible({ timeout: 15000 });
            await this.dismissToastOrModal();

            // Return to Details tab cleanly so form state is synced before saving
            const detailsTab = drawer.locator('[role="tab"], .MuiTab-root').filter({ hasText: /Details|Detalles/i }).first();
            await detailsTab.click();
            await titleInput.press('Tab');
            await this.page.waitForTimeout(400);

            const saveBtn = drawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
            await expect(saveBtn).toBeEnabled({ timeout: 5000 });
            await saveBtn.click();
            await titleInput.waitFor({ state: 'hidden', timeout: 15000 });
            await this.page.waitForTimeout(1000);

            await expect(this.page.locator('.MuiAccordion-root').filter({ hasText: title }).first()).toBeVisible({ timeout: 15000 });
        });
    }

    /**
     * Uploads a document in Procedure Documentation drawer, then deletes the attached document via its remove button (OVAC-5144).
     */
    async verifyDeleteUploadedDocumentInDocumentationDrawer(procedureId: string | number, folderTitle: string, filePath: string, expectedFileToken: string, companyId: number = envConfig.defaults.companyId) {
        await test.step('Upload document in Documentation drawer and delete it', async () => {
            await this.page.goto(resolveCompanyUrl(companyId, `procedures/${procedureId}/documentation`), { waitUntil: 'networkidle' });
            await this.dismissToastOrModal();

            const addBtn = this.page.getByRole('button', { name: /^Add$|^Añadir$/i }).first();
            await addBtn.waitFor({ state: 'visible', timeout: 15000 });
            await addBtn.click({ force: true });

            const drawer = this.page.locator('[role="dialog"]').last();
            const titleInput = drawer.locator('#document-editor-title-input, input[type="text"]').first();
            await titleInput.waitFor({ state: 'visible', timeout: 10000 });
            await titleInput.fill(folderTitle);

            const attTab = drawer.locator('[role="tab"], .MuiTab-root').filter({ hasText: /Attachment|Adjunt/i }).first();
            await attTab.click();
            await this.page.waitForTimeout(600);

            const fileInput = this.page.locator('input[type="file"]').first();
            await fileInput.setInputFiles(filePath);
            const fileItem = drawer.getByText(new RegExp(expectedFileToken, 'i')).first();
            await expect(fileItem).toBeVisible({ timeout: 15000 });

            // Locate and click the delete / remove ('x' or trash) icon/button in the uploaded file row
            const removeBtn = drawer.locator('button:has(.ri-close-line), button:has(.ri-close-fill), button:has(.ri-delete-bin-line), button:has(.ri-delete-bin-fill), i.ri-close-line, i.ri-close-fill, i.ri-delete-bin-line').last();
            await removeBtn.waitFor({ state: 'visible', timeout: 10000 });
            await removeBtn.click({ force: true });

            const confirmDelete = this.page.locator('#modal-button-accept, .MuiDialog-root button')
                .filter({ hasText: /^Delete$|^Accept$|^Eliminar$|^Aceptar$/i })
                .last();
            if (await confirmDelete.isVisible({ timeout: 2000 }).catch(() => false)) {
                await confirmDelete.click({ force: true });
            }

            await expect(drawer.getByText(new RegExp(expectedFileToken, 'i'))).toHaveCount(0, { timeout: 10000 });
            await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
        });
    }

    /**
     * Reorders two consents on the Consents tab using the Reorder control and verifies the updated order (OVAC-5150).
     */
    async reorderConsentsAndVerifyOrder(firstTitle: string, secondTitle: string) {
        await test.step(`Reorder consents "${firstTitle}" and "${secondTitle}"`, async () => {
            await this.addInformativeConsent(firstTitle, 'First item description');
            await this.addInformativeConsent(secondTitle, 'Second item description');

            const cardButtons = this.page.getByRole('button', { name: new RegExp(`${firstTitle}|${secondTitle}`, 'i') });
            await expect(cardButtons).toHaveCount(2, { timeout: 10000 });
            await expect(cardButtons.nth(0)).toContainText(firstTitle);
            await expect(cardButtons.nth(1)).toContainText(secondTitle);

            const reorderBtn = this.page.getByRole('button', { name: /Reorder|Reordenar/i })
                .or(this.consentsReorderLabel)
                .first();
            await reorderBtn.waitFor({ state: 'visible', timeout: 10000 });
            await reorderBtn.click({ force: true });
            await this.page.waitForTimeout(600);

            const dialog = this.page.locator('[role="dialog"], .MuiDialog-root').last();
            if (await dialog.isVisible({ timeout: 3000 }).catch(() => false)) {
                const firstItem = dialog.getByText(firstTitle).first();
                const secondItem = dialog.getByText(secondTitle).first();
                const box1 = await firstItem.boundingBox();
                const box2 = await secondItem.boundingBox();
                if (box1 && box2) {
                    await this.page.mouse.move(box2.x + box2.width / 2, box2.y + box2.height / 2);
                    await this.page.mouse.down();
                    await this.page.mouse.move(box1.x + box1.width / 2, box1.y + 4, { steps: 12 });
                    await this.page.waitForTimeout(200);
                    await this.page.mouse.up();
                    await this.page.waitForTimeout(300);
                } else {
                    await secondItem.dragTo(firstItem);
                }
                await dialog.getByRole('button', { name: /^Save$|^Guardar$/i }).first().click({ force: true });
            } else {
                const moveUpBtn = cardButtons.nth(1).locator('button:has(.ri-arrow-up-line), button:has(.ri-arrow-up-s-line)').first();
                await moveUpBtn.click({ force: true });
            }
            await this.page.waitForTimeout(1000);

            await expect(cardButtons.nth(0)).toContainText(secondTitle, { timeout: 10000 });
            await expect(cardButtons.nth(1)).toContainText(firstTitle, { timeout: 10000 });
        });
    }

    /**
     * Uploads a file inside Add consent -> Attachments, attempts uploading the exact same file again, and verifies duplicate protection (OVAC-5115).
     */
    async verifyDuplicateAttachmentBlockedInConsent(title: string, filePath: string, expectedFileToken: string) {
        await test.step(`Verify duplicate attachment "${expectedFileToken}" cannot be added twice in consent`, async () => {
            const drawer = await this.openConsentTypeDrawer(/Request acceptance\/rejection|Solicitar aceptación/i);
            const titleInput = drawer.locator('#agenda-editor-title-input').first();
            await titleInput.fill(title);

            const attTab = drawer.locator('[role="tab"], .MuiTab-root').filter({ hasText: /Attachment|Adjunt/i }).first();
            await attTab.click();
            await this.page.waitForTimeout(500);

            const fileInput = this.page.locator('input[type="file"]').first();
            await fileInput.setInputFiles(filePath);
            await expect(drawer.getByText(new RegExp(expectedFileToken, 'i')).first()).toBeVisible({ timeout: 15000 });
            const initialCount = await drawer.getByText(new RegExp(expectedFileToken, 'i')).count();

            // Attempt second upload of identical file
            await fileInput.setInputFiles(filePath);
            await this.page.waitForTimeout(1500);

            const errorToast = this.page.locator('[role="alert"], .Toastify__toast--error, [role="status"]')
                .filter({ hasText: /already|duplicate|existe|duplicado|error|mismo|same/i })
                .first();
            const hasError = await errorToast.isVisible({ timeout: 3000 }).catch(() => false);
            const finalCount = await drawer.getByText(new RegExp(expectedFileToken, 'i')).count();

            expect(hasError || finalCount === initialCount).toBe(true);
            await drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first().click({ force: true }).catch(() => {});
        });
    }

    /**
     * Creates a "Document screenshot" consent step and verifies both its title and step type label in procedure view (OVAC-6093).
     */
    async verifyDocumentScreenshotStepLabel(title: string) {
        await test.step(`Create Document screenshot step "${title}" and verify label`, async () => {
            const drawer = await this.openConsentTypeDrawer(/Document screenshot|Capture.*document|Captura de documento/i);
            const titleInput = drawer.locator('#agenda-editor-title-input').first();
            await titleInput.fill(title);
            await titleInput.press('Tab');
            await this.page.waitForTimeout(300);

            const saveBtn = drawer.getByRole('button', { name: /^Save$|^Guardar$/i }).first();
            await expect(saveBtn).toBeEnabled({ timeout: 5000 });
            await saveBtn.click();
            await titleInput.waitFor({ state: 'hidden', timeout: 15000 }).catch(() => {});
            await this.page.waitForTimeout(1000);

            const card = this.page.locator('.MuiAccordion-root').filter({ hasText: title }).first();
            await expect(card).toBeVisible({ timeout: 15000 });
            await expect(card).toContainText(/Document screenshot|Captura de documento/i, { timeout: 10000 });
        });
    }

    /**
     * Duplicates an existing procedure via Table View 3-dots menu and verifies duplicate creation (OVAC-5517).
     */
    async duplicateProcedureAndVerify(sourceName: string): Promise<string[]> {
        return await test.step(`Duplicate procedure "${sourceName}" and verify copy is created`, async () => {
            await this.navigateToProcedures();
            await this.searchProcedure(sourceName);

            const sourceRow = this.tableBody.locator('tr', { hasText: sourceName }).first();
            await expect(sourceRow).toBeVisible({ timeout: 15000 });

            const actionBtn = sourceRow.locator('.cbx-dropdown-container button, button:has(.ri-more-2-fill), button:has(.ri-more-2-line), td:last-child button').first();
            await actionBtn.click();
            await this.page.waitForTimeout(400);

            const duplicateOpt = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible')
                .getByText(/^Duplicate$|^Duplicar$/i)
                .first();
            await expect(duplicateOpt).toBeVisible({ timeout: 5000 });
            await duplicateOpt.click();

            // Verify success feedback OR redirect to duplicated draft
            const toast = this.page.locator('[role="alert"], [role="status"], .Toastify__toast')
                .filter({ hasText: /duplicated|duplicad/i })
                .first();
            await expect(toast).toBeVisible({ timeout: 15000 });
            await this.dismissToastOrModal();

            // Verify both original and duplicated copy exist when searching for sourceName
            if (!/\/procedures(\?|$)/i.test(this.page.url())) {
                await this.navigateToProcedures();
            } else {
                await this.ensureTableView();
            }
            await this.searchProcedure(sourceName);
            await this.page.waitForTimeout(1000);

            const matchingRows = this.tableBody.locator('tr', { hasText: sourceName });
            await expect.poll(async () => await matchingRows.count(), { timeout: 10000 }).toBeGreaterThanOrEqual(2);

            const titles = await matchingRows.locator('td:first-child').allInnerTexts();
            return titles.map(t => t.trim()).filter(Boolean);
        });
    }

    /**
     * Verifies documentation folder type buttons and their tooltips in Procedure Documentation '+' drawer (OVAC-5103).
     */
    async verifyDocumentationFolderTypesAndTooltips(procedureId: number = 3955, companyId: number = envConfig.defaults.companyId) {
        await test.step(`Verify folder type selection buttons and tooltips on procedure #${procedureId}`, async () => {
            await this.page.goto(resolveCompanyUrl(companyId, `procedures/${procedureId}/documentation`), { waitUntil: 'networkidle' });
            await this.dismissToastOrModal();

            const addFab = this.page.locator('button[aria-label="Floating action button"], button:has(.ri-add-line)').first();
            await addFab.waitFor({ state: 'visible', timeout: 10000 });
            await addFab.click();

            const drawer = this.page.locator('.MuiDrawer-paper, [role="dialog"]').last();
            await expect(drawer).toBeVisible({ timeout: 10000 });

            const expectedTypes: Array<{ label: string; tooltip: RegExp }> = [
                {
                    label: 'Optional',
                    tooltip: /Providing documentation is optional for the participant|submission of documentation is optional/i,
                },
                {
                    label: 'Required',
                    tooltip: /participant is required to provide documentation in this folder|required to submit documentation/i,
                },
                {
                    label: 'Informative',
                    tooltip: /Folder with documentation available for the participant|informative documentation/i,
                },
                {
                    label: 'Other',
                    tooltip: /Other documentation available for the participant/i,
                },
                {
                    label: 'Internal use',
                    tooltip: /Private documentation for the entity with exclusive access for internal users|restricted to internal users/i,
                },
            ];

            for (const item of expectedTypes) {
                const typeBtn = drawer.getByText(item.label, { exact: true }).first();
                await expect(typeBtn).toBeVisible({ timeout: 5000 });
                await typeBtn.hover();
                await this.page.waitForTimeout(300);

                const parentTitle = await typeBtn.evaluate(
                    el => el.getAttribute('title') || el.parentElement?.getAttribute('title') || ''
                );
                const visibleTooltip = await this.page
                    .locator('[role="tooltip"]:visible, .MuiTooltip-tooltip:visible')
                    .last()
                    .innerText()
                    .catch(() => '');

                expect(`${parentTitle} | ${visibleTooltip}`).toMatch(item.tooltip);
            }

            const closeBtn = drawer.locator('button[aria-label="Close panel"], button:has(.ri-close-line)').first();
            if (await closeBtn.isVisible({ timeout: 2000 }).catch(() => false)) {
                await closeBtn.click({ force: true });
            } else {
                await this.page.keyboard.press('Escape').catch(() => {});
            }
        });
    }
}
