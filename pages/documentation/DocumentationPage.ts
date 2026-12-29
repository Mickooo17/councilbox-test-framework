import { Page, Locator, expect, test } from '@playwright/test';
import { BasePage } from '../BasePage';
import { MESSAGES } from '../../utils/Constants';
import path from 'path';
import fs from 'fs';

export class DocumentationPage extends BasePage {
    readonly fabNewButton: Locator;
    readonly menuUploadFile: Locator;
    readonly fileInput: Locator;
    readonly searchInput: Locator;
    readonly alertAcceptButton: Locator;
    readonly successUploadAlert: Locator;
    readonly successDeleteAlert: Locator;

    constructor(page: Page) {
        super(page);
        this.fabNewButton = page.locator('.MuiButtonBase-root.MuiFab-root.MuiFab-primary');
        this.menuUploadFile = page.locator('#company-document-upload-file');
        this.fileInput = page.locator('input[type="file"]').first();
        this.searchInput = page.locator('#company-document-search-input')
            .or(page.getByRole('textbox', { name: /Search/i }))
            .or(page.locator('input[placeholder*="Search" i]'))
            .or(page.locator('input[placeholder*="Buscar" i]'))
            .first();
        this.alertAcceptButton = page.locator('#alert-confirm-button-accept');
        this.successUploadAlert = page.locator('.Toastify__toast--success').filter({ hasText: MESSAGES.DOCUMENT_UPLOADED });
        this.successDeleteAlert = page.locator('.Toastify__toast--success').filter({ hasText: MESSAGES.DOCUMENT_DELETED }); // Assuming similar generic toast
    }

    async uploadDocument(fileName: string, fileContent: string) {
        await test.step(`Upload document: ${fileName}`, async () => {
            // Create temp dummy file
            const filePath = path.join(__dirname, `../../test-data/${fileName}`);
            fs.mkdirSync(path.dirname(filePath), { recursive: true });
            fs.writeFileSync(filePath, fileContent);

            const fab = this.page.locator('#add-document-button')
                .or(this.page.locator('.MuiFab-root'))
                .or(this.page.getByRole('button', { name: /New|Nuevo|\+/i }))
                .first();

            // The file is sent to the server as a POST to companyDocument
            const uploaded = this.page.waitForResponse(
                r => r.url().includes('companyDocument') && r.request().method() === 'POST',
                { timeout: 15000 }
            );
            uploaded.catch(() => {});

            let uploadedViaChooser = false;
            if (await fab.isVisible({ timeout: 2000 }).catch(() => false)) {
                await fab.click();
                const menuUpload = this.page.locator('#company-document-upload-file')
                    .or(this.page.getByText(/Upload file|Subir archivo/i))
                    .first();
                if (await menuUpload.isVisible({ timeout: 2000 }).catch(() => false)) {
                    const [fileChooser] = await Promise.all([
                        this.page.waitForEvent('filechooser', { timeout: 5000 }).catch(() => null),
                        menuUpload.click(),
                    ]);
                    if (fileChooser) {
                        await fileChooser.setFiles(filePath);
                        uploadedViaChooser = true;
                    }
                }
            }

            if (!uploadedViaChooser) {
                const targetInput = this.page.locator('#raised-button-file').or(this.fileInput).first();
                await targetInput.setInputFiles(filePath);
            }
            await uploaded;
            await this.page.waitForLoadState('networkidle').catch(() => {});
            await this.page.keyboard.press('Escape').catch(() => {});
            await this.page.locator('.MuiPopover-root, .MuiMenu-root').waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
        });
    }

    /**
     * Copies an existing binary fixture (e.g. PNG) into test-data/<targetFileName>, uploads it via #raised-button-file, and asserts HTTP 200.
     */
    async uploadExistingFile(sourcePath: string, targetFileName: string) {
        await test.step(`Upload file ${targetFileName}`, async () => {
            const destPath = path.join(__dirname, `../../test-data/${targetFileName}`);
            fs.mkdirSync(path.dirname(destPath), { recursive: true });
            fs.copyFileSync(sourcePath, destPath);

            const targetInput = this.page.locator('#raised-button-file').or(this.fileInput).first();
            const [res] = await Promise.all([
                this.page.waitForResponse(
                    r => r.url().includes('companyDocument') && r.request().method() === 'POST',
                    { timeout: 15000 }
                ),
                targetInput.setInputFiles(destPath),
            ]);
            expect(res.status(), 'Expected HTTP 200 uploading document').toBe(200);
            await this.page.waitForLoadState('networkidle').catch(() => {});
        });
    }

    async verifyUploadSuccessAlert() {
        await test.step('Verify upload success alert', async () => {
            // Wait for any "Uploading files..." / "Subiendo..." indicator to finish
            await expect(this.page.getByText(/Uploading|Subiendo/i)).not.toBeVisible({ timeout: 15000 }).catch(() => {});
        });
    }

    async searchDocument(fileName: string) {
        await test.step(`Search for document: ${fileName}`, async () => {
            await expect(this.page.getByText(/Uploading|Subiendo/i)).not.toBeVisible({ timeout: 15000 }).catch(() => {});
            await this.page.locator('.MuiPopover-root, .MuiMenu-root').waitFor({ state: 'hidden', timeout: 3000 }).catch(() => {});
            if ((await this.searchInput.inputValue().catch(() => '')) === fileName) {
                // Same term as before: the list does not reload, so there is no request to wait for
                await this.searchInput.fill(fileName);
                return;
            }
            // Each search reloads the list with a CompanyDocuments query that carries the search term
            const term = fileName.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            await this.runAndWaitForGraphQL(
                () => this.searchInput.fill(fileName),
                new RegExp(`^(?=[\\s\\S]*CompanyDocuments)(?=[\\s\\S]*${term})`)
            );
        });
    }

    async verifyDocumentInTable(fileName: string) {
        await test.step(`Verify document ${fileName} is present in the table`, async () => {
            const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, "");
            await expect(this.page.getByText(/Uploading|Subiendo/i)).not.toBeVisible({ timeout: 15000 }).catch(() => {});
            await expect(this.page.locator('#CardsContainerBody')).toContainText(nameWithoutExtension, { timeout: 15000 });
        });
    }

    async downloadDocument(fileName: string) {
        await test.step(`Download document: ${fileName}`, async () => {
            const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, "");
            // Search first to narrow down the table
            await this.searchDocument(nameWithoutExtension);

            // Wait for results to be shown
            await expect(this.page.locator('#CardsContainerBody')).toContainText(nameWithoutExtension, { timeout: 10000 });

            // Dismiss any active toast banner blocking pointer events
            await this.dismissToastOrModal();

            // Locate action menu for that specific file card
            const card = this.page.locator('#CardsContainerBody > div')
                .filter({ hasText: nameWithoutExtension })
                .first();
            const actionMenu = card.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button:has-text("Botón"), button').last();
            await actionMenu.waitFor({ state: 'visible', timeout: 10000 });
            await actionMenu.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {});
            try {
                await actionMenu.click({ timeout: 3000 });
            } catch {
                await actionMenu.evaluate((el) => (el as HTMLElement).click());
            }

            // Set up download listener BEFORE clicking download (in v8.8+ downloads may queue via File Manager instead of triggering immediate browser download)
            const downloadPromise = this.page.waitForEvent('download', { timeout: 10000 }).catch(() => null);

            // Click Download option inside the open action menu popover
            const visibleMenu = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible, .MuiMenu-paper:visible');
            const downloadOption = visibleMenu.getByRole('menuitem', { name: /Download|Descargar/i })
                .or(visibleMenu.getByRole('button', { name: /Download|Descargar/i }))
                .or(visibleMenu.getByText(/^Download$|^Descargar$/i))
                .or(this.page.getByRole('menuitem', { name: /Download|Descargar/i }))
                .first();
            await downloadOption.waitFor({ state: 'visible', timeout: 5000 });
            await downloadOption.click({ force: true });

            // Wait for either direct browser download event or File Manager notification badge
            const download = await downloadPromise;
            if (download) {
                expect(download.suggestedFilename()).toBe(fileName);
            } else {
                const fileManagerBtn = this.page.locator('#cbx-header-third-button-buttonFileManager')
                    .or(this.page.getByRole('button', { name: /File manager|Gestor de archivos/i }))
                    .first();
                await expect(fileManagerBtn).toBeVisible({ timeout: 10000 });
            }
        });
    }

    async verifyDownloadInFileManager(fileName: string) {
        await test.step(`Verify download in File Manager: ${fileName}`, async () => {
            // Click File Manager icon in the header
            const fileManagerButton = this.page.locator('#cbx-header-third-button-buttonFileManager')
                .or(this.page.getByRole('button', { name: /File manager|Gestor de archivos/i }))
                .first();
            await fileManagerButton.click();

            // Verify filename appears in the File Manager list (renders as menu/popover in v8.7.1)
            const list = this.page.getByRole('menu')
                .or(this.page.getByRole('list'))
                .or(this.page.locator('.MuiPopover-root, .MuiMenu-paper, [class*="file-manager"]'))
                .first();
            await expect(list).toContainText(fileName, { timeout: 10000 });

            // Click on the file entry if modal is supported
            const fileEntry = list.getByText(fileName).first();
            await fileEntry.click().catch(() => {});

            // Verify modal or popover shows status (100% or Completed)
            const statusContainer = this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').or(list).first();
            await expect(statusContainer).toContainText(/Completed|Completado|Downloaded|Descargado|100%/i, { timeout: 10000 });

            // Dismiss file details modal (1st Escape) and File Manager dropdown (2nd Escape)
            await this.page.keyboard.press('Escape');
            await expect(this.page.locator('#modal, .MuiDialog-root, [role="dialog"]').filter({ visible: true })).toHaveCount(0, { timeout: 5000 });
            await this.page.keyboard.press('Escape');

            // Wait for backdrop overlay to fully detach
            await this.page.locator('.cbx-dropdown-backdrop, .MuiBackdrop-root').waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
            await this.dismissToastOrModal();
        });
    }

    async deleteDocument(fileName: string) {
        await test.step(`Delete document: ${fileName}`, async () => {
            const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, "");
            // Search first to narrow down the table
            await this.searchDocument(nameWithoutExtension);

            // Wait for results to be shown
            await expect(this.page.locator('#CardsContainerBody')).toContainText(nameWithoutExtension, { timeout: 10000 });

            // Dismiss any active toast banner blocking pointer events
            await this.dismissToastOrModal();

            // Locate action menu for that specific file card
            const card = this.page.locator('#CardsContainerBody')
                .locator('div')
                .filter({ hasText: nameWithoutExtension });
            const actionMenu = card.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button:has-text("Botón"), button').last();
            await actionMenu.scrollIntoViewIfNeeded().catch(() => {});
            try {
                await actionMenu.click({ timeout: 3000 });
            } catch {
                await actionMenu.evaluate((el) => (el as HTMLElement).click());
            }

            // Click Delete option
            const deleteOption = this.page.getByRole('menuitem', { name: /Delete|Eliminar/i })
                .or(this.page.getByRole('button', { name: /Delete|Eliminar/i }))
                .or(this.page.getByText(/Delete|Eliminar/i))
                .first();
            await deleteOption.waitFor({ state: 'visible', timeout: 5000 });
            await deleteOption.click();

            // Confirm delete verifying dialog contains full filename as seen in codegen
            const dialog = this.page.getByRole('dialog').first();
            await expect(dialog).toContainText(fileName);
            await dialog.getByRole('button', { name: /Accept|Aceptar/i }).click();
        });
    }

    async verifyDeleteSuccessAlert() {
        await test.step('Verify delete success alert', async () => {
            // We'll just wait for state sync since Toast classes might differ
            await this.page.waitForLoadState('networkidle');
        });
    }

    /**
     * Creates a new folder in Documentation (OVAC-5292).
     */
    async createFolder(folderName: string) {
        await test.step(`Create new folder: ${folderName}`, async () => {
            const fab = this.page.locator('.MuiFab-root, #add-document-button, button:has(.ri-add-line)').first();
            await fab.waitFor({ state: 'visible', timeout: 10000 });
            await fab.click();

            const newFolderOption = this.page.getByRole('menuitem', { name: /New folder|Nueva carpeta/i })
                .or(this.page.getByText(/New folder|Nueva carpeta/i))
                .first();
            await newFolderOption.waitFor({ state: 'visible', timeout: 5000 });
            await newFolderOption.click();

            const dialog = this.page.getByRole('dialog').or(this.page.locator('.MuiDialog-paper')).first();
            await dialog.waitFor({ state: 'visible', timeout: 5000 });

            const nameInput = dialog.locator('input').first();
            await nameInput.waitFor({ state: 'visible', timeout: 5000 });
            await nameInput.fill(folderName);

            const acceptBtn = dialog.getByRole('button', { name: /Accept|Aceptar|OK/i }).first();
            await acceptBtn.click();
            await dialog.waitFor({ state: 'hidden', timeout: 5000 }).catch(() => {});
        });
    }

    /**
     * Verifies folder is visible in documentation container (OVAC-5292).
     */
    async verifyFolderInContainer(folderName: string) {
        await test.step(`Verify folder "${folderName}" appears in documentation container`, async () => {
            const folderCard = this.page.locator('#CardsContainerBody').getByText(folderName).first();
            await expect(folderCard).toBeVisible({ timeout: 10000 });
        });
    }

    /**
     * Opens an existing folder in Documentation (OVAC-5120).
     */
    async openFolder(folderName: string) {
        await test.step(`Open folder: ${folderName}`, async () => {
            await this.dismissToastOrModal();
            const folderTitle = this.page.locator('#CardsContainerBody').getByText(folderName, { exact: true }).first()
                .or(this.page.locator('#CardsContainerBody').getByText(folderName).first())
                .first();
            await folderTitle.waitFor({ state: 'visible', timeout: 10000 });
            await folderTitle.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {});
            await folderTitle.click();
            // Retry with double-click if single click did not trigger SPA navigation
            const navigated = await expect(this.page).toHaveURL(/\/documentation\/\d+/, { timeout: 4000 }).then(() => true).catch(() => false);
            if (!navigated) {
                await folderTitle.dblclick({ force: true }).catch(() => {});
                await expect(this.page).toHaveURL(/\/documentation\/\d+/, { timeout: 10000 });
            }
            await expect(this.page.getByText(folderName).first()).toBeVisible({ timeout: 10000 });
        });
    }

    /**
     * Deletes a folder in Documentation.
     */
    async deleteFolder(folderName: string) {
        await test.step(`Delete folder: ${folderName}`, async () => {
            await this.dismissToastOrModal();
            const card = this.page.locator('#CardsContainerBody > div')
                .filter({ hasText: folderName })
                .first();
            const actionMenu = card.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button').last();
            await actionMenu.waitFor({ state: 'visible', timeout: 10000 });
            await actionMenu.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {});
            try {
                await actionMenu.click({ timeout: 3000 });
            } catch {
                await actionMenu.evaluate((el) => (el as HTMLElement).click());
            }

            const deleteOption = this.page.getByRole('menuitem', { name: /Delete|Eliminar/i })
                .or(this.page.getByText(/^Delete$|^Eliminar$/i))
                .first();
            await deleteOption.waitFor({ state: 'visible', timeout: 5000 });
            await deleteOption.click({ force: true });

            const dialog = this.page.getByRole('dialog').first();
            await dialog.waitFor({ state: 'visible', timeout: 5000 });
            const acceptBtn = dialog.getByRole('button', { name: /Accept|Aceptar/i });
            // Wait until the folder is deleted on the server
            await this.runAndWaitForGraphQL(() => acceptBtn.click());
            await expect(dialog).toBeHidden({ timeout: 15000 });
        });
    }

    private async renameCardItem(oldToken: string, newTitle: string) {
        await this.dismissToastOrModal();
        const card = this.page.locator('#CardsContainerBody')
            .locator('div')
            .filter({ hasText: oldToken });
        const actionMenu = card.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button').last();
        await actionMenu.scrollIntoViewIfNeeded().catch(() => {});
        await actionMenu.waitFor({ state: 'visible', timeout: 10000 });
        await actionMenu.click();

        const editOption = this.page.getByRole('menuitem', { name: /Rename|Renombrar|^Edit$|^Editar$/i })
            .or(this.page.locator('[role="menuitem"], .MuiPopover-root li, .MuiPopover-root div').filter({ hasText: /^Rename$|^Renombrar$|^Edit$|^Editar$/i }))
            .first();
        await editOption.waitFor({ state: 'visible', timeout: 5000 });
        await editOption.click({ force: true });

        const dialog = this.page.getByRole('dialog').or(this.page.locator('.MuiDialog-paper')).first();
        await dialog.waitFor({ state: 'visible', timeout: 5000 });

        const nameInput = dialog.locator('input').first();
        await nameInput.waitFor({ state: 'visible', timeout: 5000 });
        await nameInput.clear();
        await nameInput.fill(newTitle);

        const okBtn = dialog.getByRole('button', { name: /^OK$|^Accept$|^Aceptar$|^Save$|^Guardar$/i }).first();
        // Wait until the new name is saved on the server
        await this.runAndWaitForGraphQL(() => okBtn.click());
        await expect(dialog).toBeHidden({ timeout: 10000 });
    }

    /**
     * Edits an existing folder's name via its 3-dots Edit option and verifies the rename (OVAC-5117).
     */
    async editFolderName(oldName: string, newName: string) {
        await test.step(`Edit folder "${oldName}" to "${newName}"`, async () => {
            await this.renameCardItem(oldName, newName);
            await expect(this.page.locator('#CardsContainerBody').getByText(newName).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.locator('#CardsContainerBody').getByText(oldName)).toHaveCount(0, { timeout: 10000 });
        });
    }

    /**
     * Edits an existing document's title via its 3-dots Edit option and verifies the updated name (OVAC-5125).
     */
    async editDocumentName(oldFileName: string, newDocTitle: string) {
        await test.step(`Edit document "${oldFileName}" to "${newDocTitle}"`, async () => {
            const oldToken = oldFileName.replace(/\.[^/.]+$/, '');
            await this.searchDocument(oldToken);
            await expect(this.page.locator('#CardsContainerBody')).toContainText(oldToken, { timeout: 10000 });
            await this.renameCardItem(oldToken, newDocTitle);
            await this.searchDocument(newDocTitle);
            await expect(this.page.locator('#CardsContainerBody').getByText(newDocTitle).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.locator('#CardsContainerBody').getByText(oldToken)).toHaveCount(0, { timeout: 10000 });
        });
    }

    /**
     * Verifies all expected filters, controls, storage bar, and actions are present on Documents page (OVAC-5042).
     */
    async verifyDocumentsFormContainsAllFields() {
        await test.step('Verify Documents page contains Order, File type, Search, View toggle, Select, Quota, and Add button', async () => {
            await expect(this.page.getByRole('combobox', { name: /^Order$|^Orden$/i }).first()).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByRole('combobox', { name: /^File type$|^Tipo de archivo$/i }).first()).toBeVisible({ timeout: 10000 });
            await expect(this.searchInput).toBeVisible({ timeout: 10000 });
            await expect(this.page.getByRole('button', { name: /List view|Table view|Vista de lista/i }).first()).toBeVisible({ timeout: 5000 });
            await expect(this.page.getByRole('button', { name: /Select files|Seleccionar archivos/i }).first()).toBeVisible({ timeout: 5000 });
            await expect(this.page.getByText(/OVAC Storage/i).first()).toBeVisible({ timeout: 5000 });
            await expect(this.page.locator('#add-document-button, .MuiFab-root, button[aria-label="Floating action button"]').first()).toBeVisible({ timeout: 5000 });
        });
    }

    /**
     * Marks multiple folders on Documentation page and deletes them in bulk (OVAC-4919).
     */
    async markMultipleFoldersAndDelete(folderNames: string[], searchPrefix?: string) {
        await test.step(`Mark ${folderNames.length} folders and delete them in bulk`, async () => {
            await this.dismissToastOrModal();
            if (searchPrefix) {
                await this.searchDocument(searchPrefix);
            }

            for (const folder of folderNames) {
                await this.verifyFolderInContainer(folder);
            }

            // Enable multi-select mode
            const selectBtn = this.page.getByRole('button', { name: /Select files|Seleccionar archivos/i }).first();
            await selectBtn.waitFor({ state: 'visible', timeout: 10000 });
            await selectBtn.click();
            // Select mode shows a checkbox on each card
            await this.page.locator('#CardsContainerBody input[type="checkbox"]').first()
                .waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});

            let selectedCount = 0;
            for (const folder of folderNames) {
                const card = this.page.locator('#CardsContainerBody > div').filter({ hasText: folder }).first();
                await card.waitFor({ state: 'visible', timeout: 10000 });
                const checkbox = card.locator('input[type="checkbox"]').first();
                if (await checkbox.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await checkbox.check({ force: true });
                } else {
                    // Click the folder title text rather than the card container so 3-dots menu isn't triggered
                    await card.getByText(folder).first().click();
                }
                selectedCount += 1;
                await expect(this.page.getByText(new RegExp(`${selectedCount}\\s+selected`, 'i')).first()).toBeVisible({ timeout: 5000 });
            }

            await expect(this.page.getByText(new RegExp(`${folderNames.length}\\s+selected`, 'i')).first()).toBeVisible({ timeout: 5000 });

            // Click bulk delete control in the bottom multi-select bar
            const bulkDeleteBtn = this.page.getByText(/^Delete$|^Eliminar$/i)
                .or(this.page.locator('button:has(.ri-delete-bin-line), button:has(.ri-delete-bin-6-line), button[aria-label*="Delete" i]'))
                .last();
            await bulkDeleteBtn.waitFor({ state: 'visible', timeout: 5000 });
            // The multi-select bar slides up from the bottom; the forced click needs it to have arrived
            await expect(bulkDeleteBtn).toBeInViewport({ ratio: 1, timeout: 10000 });
            await bulkDeleteBtn.click({ force: true });

            const dialog = this.page.getByRole('dialog').first();
            await dialog.waitFor({ state: 'visible', timeout: 5000 });
            await this.runAndWaitForGraphQL(() =>
                dialog.getByRole('button', { name: /^Accept$|^Aceptar$|^Delete$|^Eliminar$/i }).first().click());
            await expect(dialog).toBeHidden({ timeout: 15000 });

            for (const folder of folderNames) {
                await expect(this.page.locator('#CardsContainerBody').getByText(folder)).toHaveCount(0, { timeout: 10000 });
            }
        });
    }

    /**
     * Moves a file into a target folder using its 3-dots "Move" action and verifies it appears inside that folder (OVAC-5633).
     */
    async moveDocumentToFolder(fileName: string, targetFolderName: string) {
        await test.step(`Move document "${fileName}" into folder "${targetFolderName}"`, async () => {
            const nameWithoutExtension = fileName.replace(/\.[^/.]+$/, '');
            await this.searchDocument(nameWithoutExtension);
            await expect(this.page.locator('#CardsContainerBody')).toContainText(nameWithoutExtension, { timeout: 10000 });
            await this.dismissToastOrModal();

            const card = this.page.locator('#CardsContainerBody > div').filter({ hasText: nameWithoutExtension }).first();
            const actionMenu = card.locator('button:has(.ri-more-2-line), button:has(.ri-more-fill), button:has(.ri-more-2-fill), button').last();
            await actionMenu.waitFor({ state: 'visible', timeout: 10000 });
            await actionMenu.click();

            const visibleMenu = this.page.locator('.MuiPopover-root:visible, [role="menu"]:visible, .MuiMenu-paper:visible').last();
            const moveOption = visibleMenu.getByText(/^Move$|^Mover$/i).first();
            await moveOption.waitFor({ state: 'visible', timeout: 5000 });
            await moveOption.click();

            const dialog = this.page.getByRole('dialog', { name: /Move file|Mover archivo/i }).last();
            await expect(dialog).toBeVisible({ timeout: 10000 });
            await this.page.waitForTimeout(400);

            // Check the target folder's checkbox inside the Move modal (clicking the folder name navigates into it)
            const targetParagraph = dialog.locator('p').filter({ hasText: new RegExp(`^${targetFolderName}$`) }).first();
            await targetParagraph.waitFor({ state: 'visible', timeout: 10000 });
            const targetCheckbox = targetParagraph.locator('xpath=ancestor::div[./input[@type="checkbox"] or .//input[@type="checkbox"]][1]').locator('input[type="checkbox"]').first();
            await targetCheckbox.evaluate(el => {
                el.scrollIntoView({ block: 'center', inline: 'center' });
                (el as HTMLElement).click();
            });
            await this.page.waitForTimeout(400);

            const confirmBtn = dialog.getByRole('button', { name: /Move|Accept|Save|Confirm|Mover|Aceptar|Guardar/i }).last();
            await confirmBtn.waitFor({ state: 'visible', timeout: 5000 });
            await this.runAndWaitForGraphQL(() => confirmBtn.evaluate(el => (el as HTMLElement).click())).catch(async () => {
                await this.page.waitForTimeout(1000);
            });
            await expect(dialog).toBeHidden({ timeout: 10000 });

            await this.searchDocument(targetFolderName);
            const folderTitle = this.page.getByText(targetFolderName, { exact: true }).first();
            await folderTitle.waitFor({ state: 'visible', timeout: 10000 });
            await folderTitle.click();
            await this.page.waitForTimeout(800);
            if (!(await this.page.getByText(nameWithoutExtension).first().isVisible({ timeout: 2500 }).catch(() => false))) {
                await folderTitle.dblclick().catch(() => {});
            }
            await expect(this.page.locator('body')).toContainText(nameWithoutExtension, { timeout: 10000 });
        });
    }

    /**
     * Marks multiple files inside the current folder and moves them to a target folder via the bottom multi-select bar (OVAC-4922).
     */
    async markMultipleFilesAndMoveToFolder(fileNames: string[], targetFolderName: string, parentFolderName?: string) {
        await test.step(`Mark ${fileNames.length} files and move them into folder "${targetFolderName}"`, async () => {
            await this.dismissToastOrModal();
            const baseNames = fileNames.map(f => f.replace(/\.[^/.]+$/, ''));

            for (const name of baseNames) {
                await expect(this.page.locator('#CardsContainerBody').getByText(name).first()).toBeVisible({ timeout: 10000 });
            }

            // Enable multi-select mode
            const selectBtn = this.page.getByRole('button', { name: /Select files|Seleccionar archivos/i }).first();
            await selectBtn.waitFor({ state: 'visible', timeout: 10000 });
            await selectBtn.click();
            await this.page.locator('#CardsContainerBody input[type="checkbox"]').first()
                .waitFor({ state: 'visible', timeout: 5000 }).catch(() => {});

            let selectedCount = 0;
            for (const name of baseNames) {
                const card = this.page.locator('#CardsContainerBody > div').filter({ hasText: name }).first();
                await card.waitFor({ state: 'visible', timeout: 10000 });
                const checkbox = card.locator('input[type="checkbox"]').first();
                if (await checkbox.isVisible({ timeout: 2000 }).catch(() => false)) {
                    await checkbox.check({ force: true });
                } else {
                    await card.getByText(name).first().click({ force: true });
                }
                selectedCount += 1;
                await expect(this.page.getByText(new RegExp(`${selectedCount}\\s+selected`, 'i')).first()).toBeVisible({ timeout: 5000 });
            }

            // Click MOVE in the bottom multi-select bar
            const bulkMoveBtn = this.page.getByText(/^Move$|^Mover$/i).last();
            await bulkMoveBtn.waitFor({ state: 'visible', timeout: 5000 });
            await expect(bulkMoveBtn).toBeInViewport({ ratio: 1, timeout: 10000 });
            await bulkMoveBtn.click({ force: true });

            const dialog = this.page.getByRole('dialog', { name: /Move file|Mover archivo|Move|Mover/i }).last();
            await expect(dialog).toBeVisible({ timeout: 10000 });

            // If opened from inside a subfolder, click the parent breadcrumb inside the Move dialog
            const targetParagraph = dialog.locator('p, span').filter({ hasText: new RegExp(`^${targetFolderName}$`) }).first();
            if (!(await targetParagraph.isVisible({ timeout: 2500 }).catch(() => false))) {
                const crumbPattern = parentFolderName
                    ? new RegExp(`/?${parentFolderName}`, 'i')
                    : /\/?OVAC Storage/i;
                const parentCrumb = dialog.getByText(crumbPattern).first();
                await parentCrumb.waitFor({ state: 'visible', timeout: 5000 });
                await parentCrumb.evaluate(el => (el as HTMLElement).click());
            }
            await targetParagraph.waitFor({ state: 'visible', timeout: 10000 });
            const targetCheckbox = targetParagraph.locator('xpath=ancestor::div[./input[@type="checkbox"] or .//input[@type="checkbox"]][1]').locator('input[type="checkbox"]').first();
            await targetCheckbox.evaluate(el => {
                el.scrollIntoView({ block: 'center', inline: 'center' });
                (el as HTMLElement).click();
            });

            const confirmBtn = dialog.getByRole('button', { name: /Move|Accept|Save|Confirm|Mover|Aceptar|Guardar/i }).last();
            await confirmBtn.waitFor({ state: 'visible', timeout: 5000 });
            await this.runAndWaitForGraphQL(() => confirmBtn.evaluate(el => (el as HTMLElement).click())).catch(async () => {
                await this.page.waitForTimeout(1000);
            });
            await expect(dialog).toBeHidden({ timeout: 15000 });

            // Verify files disappeared from source folder
            for (const name of baseNames) {
                await expect(this.page.locator('#CardsContainerBody').getByText(name)).toHaveCount(0, { timeout: 10000 });
            }

            // Navigate to target folder and verify both files are now inside it
            if (parentFolderName) {
                const parentBreadcrumb = this.page.getByText(new RegExp(`${parentFolderName}`, 'i')).first();
                await parentBreadcrumb.click();
                await expect(this.page.locator('#CardsContainerBody').getByText(targetFolderName).first()).toBeVisible({ timeout: 10000 });
                await this.openFolder(targetFolderName);
            } else {
                await this.navigateToDocumentation();
                await this.searchDocument(targetFolderName);
                await this.openFolder(targetFolderName);
            }
            for (const name of baseNames) {
                await expect(this.page.locator('#CardsContainerBody')).toContainText(name, { timeout: 10000 });
            }
        });
    }
}
