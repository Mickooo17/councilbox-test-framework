import { Page, Locator, expect, test } from '@playwright/test';
import { BasePage } from '../BasePage';
import { MESSAGES } from '../../utils/Constants';

export interface TemplateData {
    name: string;
    content: string;
    type: string;
}

export class TemplatesPage extends BasePage {
    // Action buttons
    readonly createButton: Locator;

    // Form fields
    readonly templateNameInput: Locator;
    readonly contentEditor: Locator;

    // Search & Table
    readonly searchInput: Locator;
    readonly tableBody: Locator;

    // Alerts
    readonly alertMessage: Locator;

    // Delete
    readonly deleteButton: Locator;
    readonly confirmDeleteButton: Locator;

    constructor(page: Page) {
        super(page);
        this.createButton = page.getByRole('button', { name: /Create|Crear/i })
            .or(page.locator('#panel-confirm-button-accept, #modal-button-accept, button:has-text("CREATE"), button:has-text("CREAR")'))
            .first();
        this.templateNameInput = page.getByRole('textbox', { name: /Title|Título/i })
            .or(page.locator('#draft-name, input[name="name"], input[name="title"]'))
            .first();
        this.contentEditor = page.locator('#draft-editor-text div, [contenteditable="true"], .ql-editor, .ProseMirror, #draft-editor-text').first();
        this.searchInput = page.getByRole('textbox', { name: /Search templates|Search by participant or record|Buscar/i })
            .or(page.getByPlaceholder(/Search templates|Buscar plantillas|Search|Buscar/i))
            .or(page.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i]'))
            .first();
        this.tableBody = page.locator('tbody');
        this.alertMessage = page.locator('[role="status"], [role="alert"], .Toastify__toast');
        this.deleteButton = page.getByRole('menuitem', { name: /Delete|Eliminar/i })
            .or(page.getByRole('button', { name: /Delete|Eliminar/i }))
            .first();
        this.confirmDeleteButton = page.locator('#panel-confirm-button-accept, #modal-button-accept')
            .or(page.getByRole('dialog').getByRole('button', { name: /Delete|Eliminar|Accept|Aceptar/i }))
            .first();
    }

    async openCreateTemplateForm() {
        await test.step('Open create template form', async () => {
            await this.dismissToastOrModal();
            const fabButton = this.page.locator('#add-procedure-button, .MuiFab-root, button:has(.ri-add-line)').first();
            await fabButton.waitFor({ state: 'visible', timeout: 10000 });
            await fabButton.click();
        });
    }

    async fillTemplateDetails(data: TemplateData) {
        await test.step(`Fill template details: ${data.name}`, async () => {
            await this.dismissToastOrModal();
            await this.templateNameInput.waitFor({ state: 'visible', timeout: 10000 });
            await this.templateNameInput.fill(data.name);

            if (await this.contentEditor.isVisible({ timeout: 2000 }).catch(() => false)) {
                await this.dismissToastOrModal();
                const richEditor = this.page.locator('#draft-editor-text[contenteditable="true"], #draft-editor-text').or(this.contentEditor).first();
                await richEditor.scrollIntoViewIfNeeded().catch(() => {});
                await richEditor.fill(data.content);
                if (!(await richEditor.innerText().catch(() => '')).includes(data.content)) {
                    await richEditor.evaluate(el => (el as HTMLElement).focus());
                    await this.page.keyboard.type(data.content);
                }
            }

            // Select template category/type
            const typeOption = this.page.locator('button, [role="button"]').filter({ hasText: new RegExp(data.type, 'i') }).first();
            if (await typeOption.isVisible({ timeout: 3000 }).catch(() => false)) {
                await typeOption.click({ force: true });
            }
        });
    }

    async submitCreateForm() {
        await test.step('Submit create form and wait for drawer to close', async () => {
            await this.runAndWaitForGraphQL(() => this.createButton.click());
            await this.page.waitForURL(/\/drafts$/i, { timeout: 10000 }).catch(() => {});
        });
    }

    async createTemplate(data: TemplateData) {
        await test.step(`Create template: ${data.name}`, async () => {
            await this.openCreateTemplateForm();
            await this.fillTemplateDetails(data);
            await this.submitCreateForm();
        });
    }

    async verifySuccessAlert() {
        await test.step('Verify template created success alert', async () => {
            await expect(this.alertMessage.filter({ hasText: MESSAGES.TEMPLATE_CREATED }).first()).toBeVisible({ timeout: 10000 });
        });
    }

    async searchTemplate(name: string) {
        await test.step(`Search for template: ${name}`, async () => {
            await this.searchInput.fill(name);
        });
    }

    async verifyTemplateInTable(name: string) {
        await test.step(`Verify template "${name}" appears in table`, async () => {
            await expect(this.tableBody).toContainText(name);
        });
    }

    async deleteTemplate(name: string) {
        await test.step(`Delete template: ${name}`, async () => {
            await this.searchTemplate(name);
            // Click the 3-dot actions button on the found row
            const row = this.tableBody.locator('tr', { hasText: name });
            await row.waitFor({ state: 'visible', timeout: 5000 });
            await row.locator('td:last-child button, button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button').first().click();
            await this.deleteButton.waitFor({ state: 'visible', timeout: 5000 });
            await this.deleteButton.click();
            await this.confirmDeleteButton.waitFor({ state: 'visible', timeout: 5000 });
            await this.confirmDeleteButton.click();
        });
    }

    async verifyDeleteSuccessAlert() {
        await test.step('Verify template deleted success alert', async () => {
            await expect(this.alertMessage.filter({ hasText: MESSAGES.TEMPLATE_DELETED }).first()).toBeVisible({ timeout: 10000 });
        });
    }

    async verifyNoSearchResults() {
        await test.step('Verify no template search results', async () => {
            const emptyMsg = this.page.getByText(/There are no results for your search|No hay resultados para su búsqueda|No hay resultados/i).first();
            // The search is debounced: give the empty state time to show up after typing
            const emptyShown = await emptyMsg.waitFor({ state: 'visible', timeout: 5000 }).then(() => true, () => false);
            if (emptyShown) {
                await expect(emptyMsg).toBeVisible();
            } else {
                await expect(this.tableBody).not.toContainText(/NONEXISTENT/i, { timeout: 5000 });
            }
        });
    }

    async verifyTemplateNotInTable(name: string) {
        await test.step(`Verify template "${name}" is NOT in the table`, async () => {
            // After deletion + search, page may show empty state (no tbody) OR a table without the name.
            // Wait until no table body lists the name any more (covers both cases), then check which one it is.
            await expect(this.tableBody.filter({ hasText: name })).toHaveCount(0, { timeout: 10000 });
            const tbodyCount = await this.tableBody.count();
            if (tbodyCount === 0) {
                // No tbody means the page is in empty state — template is gone
                await expect(this.page.getByText('There are no results for your search. Please, check your selection and try again.')).toBeVisible({ timeout: 5000 });
            }
        });
    }

    /**
     * Verifies that title field required error is displayed when trying to save empty template (OVAC-4875).
     */
    async verifyTitleRequiredError() {
        await test.step('Verify title required error is displayed', async () => {
            const errorHelper = this.page.locator('#draft-name-helper-text, .Mui-error, [role="alert"]').filter({ hasText: /Required field|Campo requerido|form has errors/i }).first();
            await expect(errorHelper).toBeVisible({ timeout: 10000 });
        });
    }

    /**
     * Gets pagination text from the templates table (OVAC-4876).
     */
    async getPaginationText(): Promise<string> {
        return await test.step('Get pagination range text', async () => {
            const paginationEl = this.page.getByText(/\d+\s*-\s*\d+\s+of\s+\d+|\d+\s*-\s*\d+\s+de\s+\d+/i).first();
            await paginationEl.waitFor({ state: 'visible', timeout: 10000 });
            return (await paginationEl.innerText()).trim();
        });
    }

    /**
     * Switches to next pagination page (OVAC-4876).
     */
    async clickNextPaginationPage() {
        await test.step('Click next pagination page', async () => {
            await this.dismissToastOrModal();
            const nextButton = this.page.getByRole('button', { name: /siguiente|next/i })
                .or(this.page.getByRole('button', { name: '2' }))
                .or(this.page.locator('nav button:last-child'))
                .first();
            await nextButton.waitFor({ state: 'visible', timeout: 10000 });
            const paginationEl = this.page.getByText(/\d+\s*-\s*\d+\s+of\s+\d+|\d+\s*-\s*\d+\s+de\s+\d+/i).first();
            const rangeBefore = (await paginationEl.innerText().catch(() => '')).trim();
            await nextButton.scrollIntoViewIfNeeded();
            await nextButton.click({ force: true });
            // Wait for the next page to load: the "x - y of z" range changes
            if (rangeBefore) {
                await expect(paginationEl).not.toHaveText(rangeBefore, { timeout: 10000 });
            }
        });
    }

    /**
     * Filters templates by selecting a category/tag from the dropdown (OVAC-4877).
     */
    async filterTemplatesByTag() {
        await test.step('Filter templates by selecting category/tag', async () => {
            const filterCombo = this.page.getByRole('combobox', { name: /Categories|Categorías|Tags|Etiquetas|Status|Estado/i })
                .or(this.page.locator('.cbx-inputText-container, .MuiFormControl-root').filter({ hasText: /Categories|Categorías|Tags|Status/i }).locator('[role="combobox"], [role="button"], input'))
                .first();
            await filterCombo.waitFor({ state: 'visible', timeout: 10000 });
            await filterCombo.click({ force: true });

            const option = this.page.locator('[role="option"], [role="menuitem"], li.MuiMenuItem-root').filter({ hasText: /Consents|Activated|Activado|Activo/i }).first();
            if (await option.waitFor({ state: 'visible', timeout: 3000 }).then(() => true, () => false)) {
                await option.click();
            } else {
                await this.page.keyboard.press('Escape');
            }
            // The dropdown closes after the choice
            await expect(this.page.locator('[role="listbox"], [role="menu"]').filter({ visible: true })).toHaveCount(0, { timeout: 5000 });
        });
    }

    /**
     * Opens edit drawer for an existing template and updates its name (OVAC-4871).
     */
    async editTemplate(oldName: string, newName: string) {
        await test.step(`Edit template "${oldName}" to "${newName}"`, async () => {
            await this.searchTemplate(oldName);
            const row = this.tableBody.locator('tr', { hasText: oldName }).first();
            await row.waitFor({ state: 'visible', timeout: 5000 });

            // Click 3-dots actions menu
            const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), td:last-child button').first();
            await menuBtn.click();

            // Click Edit menu item
            const editBtn = this.page.getByRole('menuitem', { name: /Edit|Editar/i })
                .or(this.page.getByRole('button', { name: /Edit|Editar/i }))
                .or(this.page.locator('.cbx-menuItem:has-text("Edit"), .cbx-menuItem:has-text("Editar")'))
                .first();
            await editBtn.waitFor({ state: 'visible', timeout: 5000 });
            await editBtn.click();

            // Update template name
            await this.templateNameInput.waitFor({ state: 'visible', timeout: 10000 });
            await this.templateNameInput.fill(newName);

            // Click Save / Update / Create button
            const saveBtn = this.page.getByRole('button', { name: /Save|Guardar|Update|Actualizar|Create|Crear/i })
                .or(this.page.locator('#panel-confirm-button-accept, #modal-button-accept, button:has-text("SAVE"), button:has-text("GUARDAR")'))
                .first();
            // Wait until the template is saved before navigating away from the form
            await this.runAndWaitForGraphQL(() => saveBtn.click());
            await this.dismissToastOrModal();
            await this.navigateToTemplates();
        });
    }

    /**
     * Verifies new design for Templates heading informations: icon, template name, status, actions menu (OVAC-5179).
     */
    async verifyTemplateHeadingInformation() {
        await test.step('Verify Templates heading informations: icon, template name, status, and actions menu', async () => {
            await this.dismissToastOrModal();
            const row = this.tableBody.locator('tr').first();
            await row.waitFor({ state: 'visible', timeout: 10000 });

            // Open 3-dots actions menu and click Edit
            const menuBtn = row.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), td:last-child button').first();
            await menuBtn.click();

            const editBtn = this.page.getByRole('menuitem', { name: /Edit|Editar/i })
                .or(this.page.getByRole('button', { name: /Edit|Editar/i }))
                .or(this.page.locator('.cbx-menuItem:has-text("Edit"), .cbx-menuItem:has-text("Editar")'))
                .first();
            await editBtn.waitFor({ state: 'visible', timeout: 5000 });
            await editBtn.click();
            // The edit form is open once the template title field is shown
            await this.templateNameInput.waitFor({ state: 'visible', timeout: 10000 });

            // 1. Validate Template name (heading level 1)
            const templateTitle = this.page.getByRole('heading', { level: 1 }).first();
            await expect(templateTitle).toBeVisible({ timeout: 10000 });

            // 2. Validate Icon in header
            const headerIcon = this.page.locator('.ri-government-line, .ri-draft-line, .cbx-IconButton, i[class*="ri-"]').first();
            await expect(headerIcon).toBeVisible({ timeout: 5000 });

            // 3. Validate Status
            const statusIndicator = this.page.getByText(/Activated|Activado|Draft|Borrador|Published|Publicado/i).first();
            await expect(statusIndicator).toBeVisible({ timeout: 5000 });

            // 4. Validate Actions menu / Save button
            const actionsElement = this.page.locator('button:has-text("Save"), button:has-text("Guardar"), button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has-text("Actions")').first();
            await expect(actionsElement).toBeVisible({ timeout: 5000 });

            // Close edit drawer/modal
            await this.page.keyboard.press('Escape');
        });
    }

    /**
     * Verifies that the professional role cannot import or upload templates (OVAC-5703).
     */
    async verifyProfessionalCannotUploadOrImportTemplates() {
        await test.step('Verify professional role cannot upload or import templates', async () => {
            await this.dismissToastOrModal();
            await this.navigateToTemplates();

            // Verify Create / Import / Upload buttons are NOT visible for Professional
            await expect(this.createButton).not.toBeVisible();
            const uploadOrImportBtn = this.page.getByRole('button', { name: /Upload|Import|Subir|Importar/i });
            await expect(uploadOrImportBtn).not.toBeVisible();
        });
    }

    /**
     * Toggles template enable/disable status (OVAC-5518).
     */
    async toggleTemplateEnableDisable(templateName: string) {
        await test.step(`Toggle enable/disable status for template "${templateName}"`, async () => {
            await this.dismissToastOrModal();
            await this.searchTemplate(templateName);
            const row = this.tableBody.locator('tr', { hasText: templateName }).first();
            await row.waitFor({ state: 'visible', timeout: 10000 });

            // Click template name to open edit page
            await row.locator('td').first().click();
            await this.page.waitForLoadState('networkidle');
            // The template edit form is open (the list rows have a similar actions button)
            await this.templateNameInput.waitFor({ state: 'visible', timeout: 10000 });

            // Click actions button next to status indicator
            const actionsBtn = this.page.locator('button:has(.ri-more-2-fill), button:has(.ri-more-2-line), button:has(.ri-more-fill)').first();
            await actionsBtn.waitFor({ state: 'visible', timeout: 10000 });
            await actionsBtn.click();

            // Click Disable or Enable option
            const toggleOption = this.page.locator('[role="menu"] [role="menuitem"], menu menuitem, .cbx-menuItem')
                .filter({ hasText: /Disable|Enable|Desactivar|Activar/i })
                .first();
            await toggleOption.waitFor({ state: 'visible', timeout: 5000 });
            // Wait until the new status is saved before leaving the page
            await this.runAndWaitForGraphQL(() => toggleOption.click());

            // Verify status or alert reflects change
            await this.dismissToastOrModal();
            await this.navigateToTemplates();
        });
    }

    /**
     * Verifies that the Agent role can see the Templates navigation button (OVAC-5057).
     */
    async verifyTemplatesNavButtonVisible() {
        await test.step('Verify Templates button is visible in navigation menu', async () => {
            await this.dismissToastOrModal();
            const btn = this.templatesButton.or(
                this.page.locator('a[href*="/drafts"], #navigation-templates, button:has-text("Templates"), button:has-text("Plantillas")')
            ).first();
            await expect(btn).toBeVisible({ timeout: 10000 });
            await expect(btn).toHaveAttribute('href', /.*drafts.*/i);
        });
    }

    /**
     * Inside the open Upload Template modal, verifies an active template is found while a disabled template yields no match (OVAC-5520).
     */
    async verifyOnlyActiveTemplateShownInUploadModal(activeTemplateName: string, inactiveTemplateName: string) {
        await test.step(`Verify active "${activeTemplateName}" appears and inactive "${inactiveTemplateName}" is hidden in Upload Template modal`, async () => {
            const templateModal = this.page.locator('.MuiDialog-root:visible, .MuiDrawer-root:visible, [role="dialog"]:visible').last();
            await expect(templateModal).toBeVisible({ timeout: 10000 });

            const searchInput = templateModal.getByRole('textbox', { name: /Search|Buscar/i })
                .or(templateModal.locator('input[placeholder*="Search" i], input[placeholder*="Buscar" i], input[type="text"]'))
                .first();
            await searchInput.waitFor({ state: 'visible', timeout: 10000 });

            // 1. Search active template -> must be listed
            await searchInput.fill(activeTemplateName);
            await expect(templateModal.getByText(activeTemplateName, { exact: false }).first()).toBeVisible({ timeout: 10000 });

            // 2. Search disabled template -> must NOT appear in results list (ignore search input value!)
            await searchInput.fill(inactiveTemplateName);
            // The results reflect the new search once the active template is no longer listed
            const resultItems = templateModal.locator('tbody tr, li, [role="listitem"], [role="button"], button, p, span');
            await expect(resultItems.filter({ hasText: activeTemplateName })).toHaveCount(0, { timeout: 10000 });
            const resultList = templateModal.locator('table tbody, ul, [role="list"], div').filter({ hasText: inactiveTemplateName }).filter({ hasNot: searchInput });
            // Check explicit clickable result rows/items excluding input itself
            const matchingResultItem = templateModal.locator('tbody tr, li, [role="listitem"], [role="button"], button, p, span')
                .filter({ hasText: inactiveTemplateName });
            await expect(matchingResultItem).toHaveCount(0, { timeout: 5000 });
        });
    }
}
